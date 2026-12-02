const ROOM_ADMIN_CODE = "894567";
const ids = ["polcasan","nongnooong","mrsaturnworld","permpoon","yuzumumu","jaidee","tomafox","avocean","jummo","babii","lookkhunnoo","samruay","kingman","muvmuv","lykyou","paody","lunar","domaii","neona","smyle","wesley","metaa","any","guinzly","momo","ceri","nilknhake","rexxa","vimmy","jewel","ponpon","flarey","renjin"];
const ROOM_MEMBERS = {
 team1:["lykyou","paody","rexxa","momo"],team2:["avocean","ponpon","any","smyle"],
 team3:["tomafox","neona","muvmuv","babii"],team4:["polcasan","samruay","renjin","nongnooong"],
 team5:["kingman","lunar","flarey","wesley"],team6:["jummo","jewel","ceri","metaa"],
 team7:["domaii","guinzly","vimmy","mrsaturnworld"],team8:["permpoon","jaidee","nilknhake","yuzumumu"]
};
const reply=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
function getPeriods(now=Date.now()){const d=new Date(now+7*3600000),m=new Date(d);m.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return{week:m.toISOString().slice(0,10),month:`${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}`};}
function getBangkokDateKey(now=Date.now()){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(now));}
const validSecret=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
const validRoomScore=(room,mascot,score)=>!!ROOM_MEMBERS[room]&&(mascot==="lookkhunnoo"||ROOM_MEMBERS[room].includes(mascot))&&Number.isSafeInteger(score)&&score>0&&score<=100000000;
const validSolo=r=>r&&ids.includes(r.mascotId)&&Number.isSafeInteger(r.score)&&r.score>0&&r.score<=100000000&&r.score%4===0;

export async function onRequest({request,env}){
 try{
  const db=env.DB,now=Date.now(),periods=getPeriods(now);
  if(request.method==="GET"){
   const u=new URL(request.url);
   if(u.searchParams.get("scope")==="rooms"){
    const room=u.searchParams.get("roomId");
    if(room&&!ROOM_MEMBERS[room])return reply({error:"invalid_room"},400);
    const [mascots,players,legacy,missions]=await Promise.all([
     db.prepare(`SELECT room_id,mascot_id,score FROM room_mascot_scores ${room?"WHERE room_id = ?":""}`).bind(...(room?[room]:[])).all(),
     db.prepare(`SELECT room_id,player_id,player_name,best_score,mascot_id,avatar_mascot,updated_at FROM room_player_mascot_scores ${room?"WHERE room_id = ?":""} ORDER BY best_score DESC,updated_at ASC`).bind(...(room?[room]:[])).all(),
     db.prepare(`SELECT room_id,player_id,player_name,best_score,mascot_id,avatar_mascot,updated_at FROM room_player_scores ${room?"WHERE room_id = ?":""}`).bind(...(room?[room]:[])).all(),
     db.prepare(`SELECT room_id,date_key,mascot_id,player_id,mission_name,score,highest,completed_at FROM room_joker_missions WHERE date_key = ? ${room?"AND room_id = ?":""}`).bind(...(room?[getBangkokDateKey(now),room]:[getBangkokDateKey(now)])).all()
    ]);
    const teamMascotScores={},teamScores={},mvp={},jokerMissions={};
    for(const r of mascots.results||[]){if(!ROOM_MEMBERS[r.room_id]||(r.mascot_id!=="lookkhunnoo"&&!ROOM_MEMBERS[r.room_id].includes(r.mascot_id)))continue;teamMascotScores[r.room_id]||={};teamMascotScores[r.room_id][r.mascot_id]=Math.max(Number(teamMascotScores[r.room_id][r.mascot_id])||0,Number(r.score)||0);}
    // Legacy player rows remain visible, but new rows are keyed by account + mascot.
    const allPlayerRows=[...(legacy.results||[]).map(r=>({...r,legacy:true})),...(players.results||[])];
    for(const r of allPlayerRows){if(!ROOM_MEMBERS[r.room_id])continue;const key=`${r.player_id}::${r.mascot_id}`;mvp[r.room_id]||={};const prior=mvp[r.room_id][key];if(!prior||Number(r.best_score)>Number(prior.best))mvp[r.room_id][key]={playerId:r.player_id,name:r.player_name,best:Number(r.best_score)||0,mascotId:r.mascot_id,avatarMascot:r.avatar_mascot,updatedAt:Number(r.updated_at)||0};}
    for(const [roomId,scores] of Object.entries(teamMascotScores)){teamScores[roomId]=[...ROOM_MEMBERS[roomId],"lookkhunnoo"].reduce((s,id)=>s+(Number(scores[id])||0),0);}
    for(const r of missions.results||[]){jokerMissions[r.room_id]||={date:getBangkokDateKey(now),completed:{},unlocked:false};jokerMissions[r.room_id].completed[r.mascot_id]={name:r.mission_name,playerId:r.player_id,score:Number(r.score)||0,highest:Number(r.highest)||0,completedAt:Number(r.completed_at)||now};}
    for(const [rid,d] of Object.entries(jokerMissions))d.unlocked=ROOM_MEMBERS[rid].every(id=>!!d.completed[id]);
    return reply({teamMascotScores,teamScores,mvp,jokerMissions,updatedAt:now});
   }
   const period=u.searchParams.get("period")||"all";
   if(!["all","week","month"].includes(period))return reply({error:"invalid"},400);
   if(period==="all"){const {results}=await db.prepare(`SELECT s.*,p.playerName,p.playerTitle,p.avatarMascot FROM scores s JOIN players p ON p.id=s.playerId ORDER BY score DESC,date ASC`).all();return reply({records:results,period,periods});}
   const {results}=await db.prepare(`SELECT s.playerId,s.mascotId,s.score,s.date,p.playerName,p.playerTitle,p.avatarMascot FROM period_scores s JOIN players p ON p.id=s.playerId WHERE s.period_type=? AND s.period_key=? ORDER BY s.score DESC,s.date ASC`).bind(period,periods[period]).all();
   return reply({records:results,period,periodKey:periods[period],periods});
  }
  if(request.method!=="POST")return reply({error:"method"},405);
  const raw=await request.text();if(raw.length>50000)return reply({error:"too_large"},413);
  let b;try{b=JSON.parse(raw);}catch{return reply({error:"invalid_json"},400);}
  if(b.action==="adminVerify")return String(b.code||"")===ROOM_ADMIN_CODE?reply({ok:true,role:"room_admin"}):reply({error:"wrong_code"},403);
  if(typeof b.id!=="string"||!b.id||b.id.length>100||!validSecret(b.secret))return reply({error:"invalid"},400);
  const hash=[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(b.secret)))].map(x=>x.toString(16).padStart(2,"0")).join("");
  const p=await db.prepare("SELECT * FROM players WHERE id=?").bind(b.id).first();
  if(p){
   const session=await db.prepare("SELECT secret_hash FROM player_sessions WHERE player_id=? AND secret_hash=?").bind(b.id,hash).first();
   if(session)await db.prepare("UPDATE player_sessions SET last_seen=? WHERE player_id=? AND secret_hash=?").bind(now,b.id,hash).run();
   else if(p.secret_hash===hash)await db.prepare("INSERT OR IGNORE INTO player_sessions(secret_hash,player_id,created_at,last_seen) VALUES(?,?,?,?)").bind(hash,b.id,now,now).run();
   else return reply({error:"auth"},403);
  }
  if(b.action==="profile"){
   const name=String(b.name||"").trim(),title=String(b.title||"").trim(),key=(title+name).normalize("NFKC").toLowerCase().replace(/[\s\p{Cf}]/gu,"");
   if(!name||!title||name.length>60||title.length>30||!ids.includes(b.avatar))return reply({error:"invalid"},400);
   try{if(p)await db.prepare("UPDATE players SET name_key=?,playerName=?,playerTitle=?,avatarMascot=? WHERE id=?").bind(key,name,title,b.avatar,b.id).run();else await db.prepare("INSERT INTO players VALUES (?,?,?,?,?,?)").bind(b.id,hash,key,name,title,b.avatar).run();}
   catch(e){if(String(e).includes("UNIQUE"))return reply({error:"duplicate"},409);throw e;}
   return reply({ok:true});
  }
  if(!p)return reply({error:"auth"},403);
  if(b.action==="roomSync"){
   const mascots=Array.isArray(b.mascotScores)?b.mascotScores:[],players=Array.isArray(b.playerScores)?b.playerScores:[],missions=Array.isArray(b.missionCompletions)?b.missionCompletions:[];
   if(mascots.length>40||players.length>40||missions.length>32)return reply({error:"too_many_records"},400);
   const statements=[],seenM=new Set(),seenP=new Set(),seenJ=new Set();
   const playerName=String(b.playerName||[p.playerTitle,p.playerName].filter(Boolean).join("")).trim().slice(0,100)||"ผู้เล่น";
   const avatar=ids.includes(p.avatarMascot)?p.avatarMascot:"polcasan";
   for(const r of mascots){const room=r?.roomId,mascot=r?.mascotId,score=Number(r?.score);if(!validRoomScore(room,mascot,score))return reply({error:"invalid_room_score"},400);const k=`${room}|${mascot}`;if(seenM.has(k))continue;seenM.add(k);statements.push(db.prepare(`INSERT INTO room_mascot_scores(room_id,mascot_id,score,player_id,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(room_id,mascot_id) DO UPDATE SET score=excluded.score,player_id=excluded.player_id,updated_at=excluded.updated_at WHERE excluded.score>room_mascot_scores.score`).bind(room,mascot,score,b.id,now));}
   for(const r of players){const room=r?.roomId,mascot=r?.mascotId,score=Number(r?.score);if(!validRoomScore(room,mascot,score))return reply({error:"invalid_player_score"},400);const k=`${room}|${b.id}|${mascot}`;if(seenP.has(k))continue;seenP.add(k);statements.push(db.prepare(`INSERT INTO room_player_mascot_scores(room_id,player_id,mascot_id,player_name,best_score,avatar_mascot,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(room_id,player_id,mascot_id) DO UPDATE SET player_name=excluded.player_name,avatar_mascot=excluded.avatar_mascot,best_score=MAX(room_player_mascot_scores.best_score,excluded.best_score),updated_at=MAX(room_player_mascot_scores.updated_at,excluded.updated_at)`).bind(room,b.id,mascot,playerName,score,avatar,now));}
   const today=getBangkokDateKey(now);
   for(const r of missions){const room=r?.roomId,mascot=r?.mascotId,score=Number(r?.score)||0,highest=Number(r?.highest)||0,name=String(r?.missionName||"ภารกิจประจำวัน").trim();if(!ROOM_MEMBERS[room]?.includes(mascot)||!Number.isSafeInteger(score)||score<0||score>1e8||!Number.isSafeInteger(highest)||highest<0||highest>1e8||!name||name.length>100)return reply({error:"invalid_mission"},400);const k=`${room}|${mascot}`;if(seenJ.has(k))continue;seenJ.add(k);statements.push(db.prepare(`INSERT INTO room_joker_missions(room_id,date_key,mascot_id,player_id,mission_name,score,highest,completed_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(room_id,date_key,mascot_id) DO NOTHING`).bind(room,today,mascot,b.id,name,score,highest,now));}
   if(statements.length)await db.batch(statements);
   return reply({ok:true,updated:statements.length,updatedAt:now});
  }
  if(b.action==="score"&&Array.isArray(b.records)){const st=b.records.slice(0,ids.length).filter(validSolo).map(r=>db.prepare(`INSERT INTO scores VALUES(?,?,?,?) ON CONFLICT(playerId,mascotId) DO UPDATE SET score=excluded.score,date=excluded.date WHERE excluded.score>scores.score`).bind(b.id,r.mascotId,r.score,now));if(st.length)await db.batch(st);return reply({ok:true});}
  if(b.action==="gameScore"){const row={mascotId:b.mascotId,score:b.score};if(!validSolo(row))return reply({error:"invalid"},400);const st=[db.prepare(`INSERT INTO scores VALUES(?,?,?,?) ON CONFLICT(playerId,mascotId) DO UPDATE SET score=excluded.score,date=excluded.date WHERE excluded.score>scores.score`).bind(b.id,row.mascotId,row.score,now)];for(const type of ["week","month"])st.push(db.prepare(`INSERT INTO period_scores(period_type,period_key,playerId,mascotId,score,date) VALUES(?,?,?,?,?,?) ON CONFLICT(period_type,period_key,playerId,mascotId) DO UPDATE SET score=excluded.score,date=excluded.date WHERE excluded.score>period_scores.score`).bind(type,periods[type],b.id,row.mascotId,row.score,now));await db.batch(st);return reply({ok:true,periods});}
  return reply({error:"invalid"},400);
 }catch(e){console.error("LEADERBOARD ERROR:",e?.stack||e);return reply({error:"server",detail:String(e?.message||e).slice(0,300)},503);}
}
