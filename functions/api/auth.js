<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#edf5ff">
<title>My Little Grandkid 2048</title>

<style>

/* ========================================
   01. FONT
======================================== */

@font-face {
  font-family: "Srinakharinwirot";
  src: url("./images/polcasan/Srinakharinwirot-Regular.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

/* ========================================
   02. GLOBAL
======================================== */

:root {
  --bg: #edf5ff;
  --text: #354b65;
  --muted: #91a2b7;
  --blue: #82b1e4;
  --theme: #a8d4f5;
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html {
  touch-action: manipulation;
  overscroll-behavior: none;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: "Srinakharinwirot", Arial, sans-serif;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

button, input, select, textarea {
  font-family: inherit;
}

button {
  border: 0;
  color: inherit;
  cursor: pointer;
  touch-action: manipulation;
}

button:disabled {
  cursor: default;
}

input {
  font-size: 16px;
  outline: none;
  user-select: text;
  -webkit-user-select: text;
}

img {
  display: block;
  object-fit: cover;
  pointer-events: none;
  -webkit-user-drag: none;
}

svg {
  display: block;
  pointer-events: none;
}

h1,h2,h3,p {
  margin: 0;
}

.hidden {
  display: none !important;
}

#app {
  max-width: 520px;
  min-height: 100dvh;
  margin: auto;
  padding: 16px 14px 105px;
}

.page {
  display: none;
}

.page.active {
  display: block;
  animation: pageIn 150ms ease;
}

@keyframes pageIn {
  from { opacity: .6; }
  to { opacity: 1; }
}

.section-title {
  font-size: 19px;
  font-weight: 700;
  margin: 24px 0 12px;
}

.muted {
  color: var(--muted);
}

/* ========================================
   03. HEADER
======================================== */

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 8px 0 22px;
}

.brand-small {
  font-size: 10px;
  letter-spacing: 1.4px;
  font-weight: 700;
  color: #8aafd5;
}

.brand-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -.8px;
  color: #4c78a8;
  white-space: nowrap;
}

.brand-subtitle {
  font-size: 12px;
  color: #91a5bd;
  margin-top: 3px;
}

.header-tools {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}

.avatar-button {
  width: 45px;
  height: 45px;
  padding: 3px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 3px 12px #648dbb22;
  flex-shrink: 0;
}

.avatar-button .photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.back-button {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  background: white;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.back-button svg {
  width: 21px;
  height: 21px;
}

/* ========================================
   04. LANGUAGE SWITCH
======================================== */

.language-switch {
  display: flex;
  align-items: center;
  background: #dceafa;
  border: 2px solid white;
  border-radius: 12px;
  padding: 3px;
}

.language-button {
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 8px;
  background: transparent;
  color: #91a8c0;
  font-size: 12px;
  transition: background 150ms,color 150ms;
}

.language-button.active {
  background: white;
  color: #527eac;
  box-shadow: 0 2px 5px #7697bb22;
}

/* ========================================
   05. PHOTO
======================================== */

.photo {
  position: relative;
  overflow: hidden;
  background: var(--photo-color,#dceafb);
  display: grid;
  place-items: center;
}

.photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.photo-fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: white;
  font-weight: 700;
}

.photo-fallback svg {
  width: 55%;
  height: 55%;
}

/* ========================================
   06. <span data-i18n="topGrandkid"></span>
======================================== */

.world-card {
  position: relative;
  overflow: hidden;
  border: 2px solid white;
  border-radius: 25px;
  padding: 17px;
  background: linear-gradient(135deg,#fff8dd,#ffedbd);
  box-shadow: 0 5px 0 #e8d6a5;
}

.world-card::after {
  content: "";
  position: absolute;
  width: 170px;
  height: 170px;
  right: -60px;
  top: -70px;
  border: 25px solid #ffffff45;
  border-radius: 50%;
  pointer-events: none;
}

.world-label {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #b3944b;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.world-label svg {
  width: 22px;
  height: 22px;
}

.world-content {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 15px;
}

.world-avatar .photo {
  width: 65px;
  height: 65px;
  border: 3px solid white;
  border-radius: 50%;
}

.world-details {
  flex: 1;
  min-width: 0;
}

.world-name {
  font-size: 20px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.world-mascot {
  font-size: 13px;
  color: #9c874e;
  margin-top: 4px;
}

.world-score {
  font-size: 32px;
  font-weight: 700;
  color: #a47b2d;
  margin-top: 4px;
  font-variant-numeric: tabular-nums;
}

.world-mascot-photo .photo {
  width: 60px;
  height: 70px;
  border: 3px solid white;
  border-radius: 16px;
}

.world-caption {
  margin-top: 12px;
  font-size: 11px;
  color: #a48e59;
}

/* ========================================
   07. SEARCH
======================================== */

.search-box {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 12px;
  border-radius: 15px;
  background: white;
  margin-bottom: 14px;
}

.search-box svg {
  width: 18px;
  height: 18px;
  color: #9ab3ce;
  flex-shrink: 0;
}

.search-box input {
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--text);
}

.search-box input::placeholder {
  color: #b1bfce;
}

/* ========================================
   08. MASCOT GRID
======================================== */

.mascot-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 9px;
}

.mascot-card {
  position: relative;
  min-width: 0;
  padding: 5px;
  border-radius: 15px;
  background: white;
  text-align: center;
  box-shadow: 0 3px 0 #dce7f3;
  transition: transform 100ms;
}

.mascot-card:active {
  transform: scale(.96);
}

.mascot-card .photo {
  aspect-ratio: 1;
  border-radius: 11px;
}

.mascot-position {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #ffffffeb;
  color: #5b80a6;
  border-radius: 7px;
  min-width: 20px;
  padding: 3px;
  font-size: 11px;
  font-weight: 700;
}

.mascot-position.first {
  background: #ffedb2;
  color: #a17b30;
}

.mascot-name {
  font-size: 14px;
  font-weight: 700;
  margin-top: 7px;
  overflow-wrap: anywhere;
}

.mascot-en {
  font-size: 9px;
  color: #a0aec0;
  margin-top: 2px;
  overflow-wrap: anywhere;
}

.record {
  border-top: 1px dashed #e0e8f1;
  padding: 7px 0 4px;
  margin-top: 8px;
}

.record-label {
  font-size: 10px;
  color: #a4b2c2;
}

.record-name {
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 4px;
}

.record-score {
  font-size: 16px;
  font-weight: 700;
  color: #719bc9;
  margin-top: 4px;
}

/* ========================================
   09. DESIGNER CREDIT
======================================== */

.designer-credit {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  margin-top: 30px;
  padding: 20px 0 15px;
  text-align: center;
}

.credit-decoration {
  width: 85px;
  height: 24px;
}

.credit-name {
  font-size: 14px;
  color: #7798bc;
}


.credit-contact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 20px;
  color: #42678e;
  font-size: 13px;
  text-decoration: none;
  border: 1px solid currentColor;
}
.credit-contact:active { transform: scale(.96); }
.credit-contact:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
html[data-mode="dark"] .credit-contact { color: #b9d5f2; }

.credit-copyright {
  font-size: 11px;
  color: #a0b4ca;
}

/* ========================================
   10. STUDENT CARD
======================================== */

.student-card {
  overflow: hidden;
  border-radius: 19px;
  background: white;
  border: 2px solid white;
  box-shadow: 0 4px 0 #cddff1;
  margin-bottom: 17px;
}

.school-header {
  display: flex;
  align-items: center;
  gap: 9px;
  background: #91bce9;
  padding: 12px 14px;
  color: white;
}

.school-logo {
  width: 36px;
  height: 40px;
  flex-shrink: 0;
}

.school-name {
  font-size: 18px;
  font-weight: 700;
}

.school-en {
  font-size: 10px;
  letter-spacing: 1.3px;
  margin-top: 3px;
}

.student-body {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: linear-gradient(125deg,#fff,#edf6ff);
}

.student-picture .photo {
  width: 91px;
  height: 110px;
  border: 3px solid white;
  border-radius: 12px;
  box-shadow: 0 2px 8px #6989b329;
}

.student-details {
  flex: 1;
  min-width: 0;
}

.student-label {
  font-size: 11px;
  color: #8da9c5;
  letter-spacing: 1px;
}

.student-name {
  font-size: 24px;
  font-weight: 700;
  color: #537eae;
  margin: 4px 0 2px;
}

.student-en {
  font-size: 11px;
  letter-spacing: 1px;
  color: #94a9be;
  margin-bottom: 9px;
}

.student-surname {
  font-size: 17px;
  font-weight: 700;
  color: #537eae;
  line-height: 1.3;
  overflow-wrap: anywhere;
  margin-bottom: 8px;
}

.parent-row {
  font-size: 14px;
  line-height: 1.7;
}

.student-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 15px;
  background: #e1effe;
  font-size: 11px;
  color: #7795b6;
}

.barcode {
  width: 88px;
  height: 18px;
  background: repeating-linear-gradient(
    90deg,
    #6685a8 0px,
    #6685a8 2px,
    transparent 2px,
    transparent 4px,
    #6685a8 4px,
    #6685a8 5px,
    transparent 5px,
    transparent 8px
  );
}

/* ========================================
   11. GAME HEADER
======================================== */

.game-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 8px 0 17px;
}

.game-header-text {
  flex: 1;
  min-width: 0;
}

.game-title {
  font-size: 22px;
  font-weight: 700;
  color: #557eab;
}

.game-player {
  font-size: 13px;
  color: #92a7bf;
  margin-top: 4px;
}

/* ========================================
   12. SCORE
======================================== */

.score-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 8px;
  margin-bottom: 13px;
}

.score-card {
  position: relative;
  padding: 11px 5px;
  background: white;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 3px 0 #dce8f5;
}

.score-card.current {
  background: var(--theme);
}

.score-label {
  font-size: 12px;
  color: #7893af;
}

.score-value {
  font-size: 26px;
  font-weight: 700;
  margin-top: 4px;
  font-variant-numeric: tabular-nums;
}

.score-champion-name {
  font-size: 10px;
  margin-top: 3px;
  color: #8fa4bb;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.score-value.bump {
  animation: scoreBump 180ms ease;
}

@keyframes scoreBump {
  50% { transform: scale(1.12); }
}

.score-floating {
  position: absolute;
  right: 8px;
  top: 8px;
  z-index: 10;
  color: #477cae;
  font-size: 20px;
  font-weight: 700;
  pointer-events: none;
  animation: scoreFloat 650ms ease-out forwards;
}

@keyframes scoreFloat {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-38px);
    opacity: 0;
  }
}

/* ========================================
   13. GAME BOARD
======================================== */

.board {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--theme);
  border: 3px solid white;
  border-radius: 23px;
  box-shadow: 0 5px 0 #a7c4df;
  overflow: hidden;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  contain: layout paint;
}

.board-inner {
  position: absolute;
  inset: 9px;
}

.board-grid {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(4,1fr);
  grid-template-rows: repeat(4,1fr);
  gap: 7px;
}

.board-cell {
  border-radius: 13px;
  background: #ffffff47;
}

.tile-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.tile {
  position: absolute;
  width: calc((100% - 21px) / 4);
  height: calc((100% - 21px) / 4);
  top: 0;
  left: 0;
  transition: transform 110ms cubic-bezier(.2,.65,.3,1);
  will-change: transform;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.tile-face {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #ffffffb8;
  background: var(--tile-color);
  box-shadow: 0 2px 3px #567da51a;
}

.tile-face .photo {
  width: 100%;
  height: 100%;
}

.tile-number {
  position: absolute;
  bottom: 3px;
  right: 3px;
  border-radius: 7px;
  padding: 3px 6px;
  background: #ffffffdf;
  color: #415b78;
  font-size: 14px;
  font-weight: 700;
}

.tile-face.spawn {
  animation: none;
}

.tile-face.merge {
  animation: none;
}

@keyframes tileSpawn {
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes tileMerge {
  0% { transform: scale(1); }
  45% { transform: scale(1.035); }
  100% { transform: scale(1); }
}

.board.no-transition .tile {
  transition: none !important;
}

.game-message {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  background: #edf6ffe6;
  backdrop-filter: blur(3px);
}

.game-message-box {
  text-align: center;
  padding: 20px;
}

.game-message-title {
  font-size: 28px;
  font-weight: 700;
  color: #567fae;
}

.game-message-text {
  font-size: 15px;
  margin: 10px 0 18px;
}

/* ========================================
   14. MASCOT BUTTONS
======================================== */

.game-actions {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 12px;
  padding-top: 57px;
  padding-bottom: 8px;
  margin: 22px 0 12px;
  overflow: visible;
}

.cute-btn {
  position: relative;
  height: 73px;
  padding: 18px 4px 7px;
  border: 2px solid white;
  border-radius: 20px;
  background: var(--button-bg);
  color: var(--button-text);
  box-shadow: 0 5px 0 var(--button-shadow);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  overflow: visible;
  transition: transform 90ms,box-shadow 90ms;
}

.cute-undo {
  --button-bg: #c5dff8;
  --button-text: #527eac;
  --button-shadow: #90b8df;
}

.cute-restart {
  --button-bg: #dceeff;
  --button-text: #527eac;
  --button-shadow: #94bddd;
}

.cute-ranking {
  --button-bg: #fff0c9;
  --button-text: #a17d38;
  --button-shadow: #dbbc76;
}

.cute-btn .action-icon {
  width: 23px;
  height: 23px;
}

.cute-btn span {
  font-size: 14px;
  font-weight: 700;
  pointer-events: none;
}

.cute-btn:active:not(:disabled) {
  transform: translateY(4px);
  box-shadow: 0 1px 0 var(--button-shadow);
}

.cute-btn:disabled .action-icon,
.cute-btn:disabled span {
  opacity: 1;
}

.mascot-decoration {
  position: absolute;
  top: -59px;
  left: 0;
  width: 100%;
  height: 76px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
  overflow: visible;
  z-index: 5;
}

.mascot-decoration svg {
  width: 96px;
  max-width: 100%;
  height: 76px;
  overflow: visible;
}

.pet-head,
.pet-body,
.pet-tail,
.pet-fin {
  transform-box: fill-box;
  transform-origin: center bottom;
}

.character-play .pet-head {
  animation: bearWiggle 440ms ease;
}

.character-play .pet-body {
  animation: whaleBounce 440ms ease;
}

.character-play .pet-tail,
.character-play .pet-fin {
  animation: tailWave 440ms ease;
}

.character-play .pet-bubbles {
  animation: bubbleFloat 440ms ease;
}

.character-play .pet-stars {
  animation: starTwinkle 440ms ease;
}

@keyframes bearWiggle {
  0%,100% { transform: rotate(0); }
  30% { transform: rotate(-9deg); }
  65% { transform: rotate(7deg); }
}

@keyframes whaleBounce {
  0%,100% { transform: translateY(0); }
  40% { transform: translateY(-8px) rotate(-5deg); }
  75% { transform: translateY(2px); }
}

@keyframes tailWave {
  0%,100% { transform: rotate(0); }
  30% { transform: rotate(-12deg); }
  65% { transform: rotate(12deg); }
}

@keyframes bubbleFloat {
  from { opacity: .5; }
  to {
    opacity: 0;
    transform: translateY(-15px);
  }
}

@keyframes starTwinkle {
  0%,100% { opacity: 1; }
  50% { opacity: .2; }
}

.game-actions.no-decoration {
  padding-top: 0;
}

.game-actions.no-decoration .mascot-decoration {
  display: none;
}

.game-actions.no-decoration .cute-btn {
  padding-top: 7px;
}

.instructions {
  font-size: 13px;
  text-align: center;
  color: #92a6bb;
  line-height: 1.8;
  padding: 6px 0;
}

/* ========================================
   15. RANKING
======================================== */

.filter-row {
  display: flex;
  gap: 7px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 3px 0 13px;
}

.filter-chip {
  white-space: nowrap;
  padding: 9px 14px;
  border-radius: 20px;
  background: white;
  font-size: 14px;
}

.filter-chip.active {
  background: #91bce9;
  color: white;
}

.ranking-list {
  display: grid;
  gap: 10px;
}

.ranking-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 17px;
  background: white;
}

.ranking-row.top {
  background: #fff5d7;
}

.rank-number {
  width: 25px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  color: #89a7c7;
}

.ranking-row.top .rank-number {
  color: #c59a3e;
}

.rank-avatar .photo {
  width: 43px;
  height: 43px;
  border-radius: 50%;
}

.rank-info {
  flex: 1;
  min-width: 0;
}

.rank-name {
  font-size: 15px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.rank-mascot {
  font-size: 12px;
  color: #95a7ba;
  margin-top: 5px;
}

.rank-score {
  font-size: 20px;
  font-weight: 700;
  color: #608ab7;
}

.empty-state {
  padding: 30px 15px;
  text-align: center;
  color: #99adc1;
  font-size: 15px;
  background: white;
  border-radius: 20px;
}

/* ========================================
   16. PROFILE
======================================== */

.profile-card {
  background: white;
  border-radius: 25px;
  padding: 23px 17px;
  text-align: center;
  box-shadow: 0 4px 0 #dce8f5;
}

.profile-avatar {
  margin: 0 auto 13px;
  width: 100px;
  height: 100px;
}

.profile-avatar .photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4px solid #e5f1ff;
}

.profile-name {
  font-size: 25px;
  font-weight: 700;
}

.profile-label {
  font-size: 13px;
  color: #9aacc0;
  margin-top: 6px;
}

.profile-edit {
  margin-top: 16px;
  padding: 11px 20px;
  border-radius: 14px;
  background: #dcecff;
  color: #638ab4;
  font-size: 15px;
}

.profile-stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-radius: 15px;
  padding: 12px;
  margin-bottom: 8px;
}

.profile-stat-left {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.profile-stat .photo {
  width: 42px;
  height: 42px;
  border-radius: 10px;
}

.profile-stat-score {
  font-size: 19px;
  font-weight: 700;
  color: #7098c4;
}

.settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 14px;
  border-radius: 15px;
  margin-top: 15px;
}

/* ========================================
   17. COLLECTION
======================================== */

.collection-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 9px;
}

.collection-item {
  padding: 5px;
  background: white;
  border-radius: 13px;
  text-align: center;
}

.collection-item .photo {
  aspect-ratio: 1;
  border-radius: 9px;
}

.collection-item.locked .photo {
  opacity: .5;
}

.collection-number {
  font-size: 15px;
  font-weight: 700;
  margin: 7px 0 3px;
}

.collection-progress {
  height: 8px;
  background: #dce7f3;
  border-radius: 20px;
  overflow: hidden;
  margin: 12px 0;
}

.collection-progress div {
  height: 100%;
  border-radius: 20px;
  background: #8db8e7;
}

/* ========================================
   18. BOTTOM NAVIGATION
======================================== */

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 520px;
  z-index: 50;
  display: grid;
  grid-template-columns: repeat(4,1fr);
  padding: 10px 7px calc(12px + env(safe-area-inset-bottom));
  background: #fffffff5;
  border-top: 1px solid #e1eaf5;
  backdrop-filter: blur(15px);
}

.nav-button {
  background: transparent;
  color: #a2b2c5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.nav-button svg {
  width: 23px;
  height: 23px;
}

.nav-button.active {
  color: #6797ca;
}

/* ========================================
   19. MODALS
======================================== */

.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #314d6b55;
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.modal-card {
  width: 100%;
  max-width: 365px;
  max-height: 85dvh;
  overflow-y: auto;
  background: #f5faff;
  border: 3px solid white;
  border-radius: 27px;
  padding: 23px 17px;
  box-shadow: 0 12px 40px #27486930;
  animation: modalIn 180ms ease;
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-title {
  text-align: center;
  font-size: 23px;
  font-weight: 700;
  color: #6088b6;
}

.modal-text {
  text-align: center;
  font-size: 14px;
  line-height: 1.8;
  color: #8a9fb6;
  margin: 12px 0 17px;
}

.modal-decoration {
  display: flex;
  justify-content: center;
  height: 95px;
  margin-bottom: 8px;
}

.modal-decoration svg {
  width: 105px;
  height: 95px;
}

.name-input {
  width: 100%;
  padding: 13px;
  border: 2px solid #dceafb;
  border-radius: 13px;
  color: #456583;
  background: white;
  margin-bottom: 14px;
}

.avatar-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 9px;
  margin-bottom: 20px;
}

.avatar-option {
  background: white;
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 4px;
  min-width: 0;
}

.avatar-option.selected {
  border-color: #83b4e8;
  background: #dcecff;
}

.avatar-option .photo {
  aspect-ratio: 1;
  border-radius: 8px;
}

.avatar-option-name {
  font-size: 11px;
  margin-top: 5px;
  overflow-wrap: anywhere;
}

.modal-actions {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 10px;
}

.primary-btn,
.secondary-btn {
  border-radius: 15px;
  padding: 13px 10px;
  font-size: 15px;
  font-weight: 700;
}

.primary-btn {
  background: #91bce9;
  color: white;
  box-shadow: 0 3px 0 #729dcb;
}

.secondary-btn {
  background: #e3edf9;
  color: #7795b5;
}

/* ========================================
   20. RESPONSIVE
======================================== */

@media(max-width:380px) {
  #app {
    padding-left: 10px;
    padding-right: 10px;
  }

  .brand-title {
    font-size: 23px;
  }

  .header-tools {
    gap: 4px;
  }

  .language-button {
    width: 24px;
    height: 26px;
  }

  .avatar-button {
    width: 39px;
    height: 39px;
  }

  .mascot-grid {
    gap: 6px;
  }

  .mascot-name {
    font-size: 12px;
  }

  .record-score {
    font-size: 14px;
  }

  .game-actions {
    gap: 8px;
  }

  .cute-btn span {
    font-size: 13px;
  }

  .student-picture .photo {
    width: 76px;
    height: 94px;
  }
}

html[lang="en"] .record-label {
  font-size: 10px;
}

html[lang="en"] .mascot-name {
  font-size: 12px;
}

html[lang="en"] .score-label {
  font-size: 11px;
}

@media(prefers-reduced-motion:reduce) {
  .mascot-decoration *,
  .page,
  .modal-card,
  .tile-face {
    animation: none !important;
  }

  .tile {
    transition-duration: 0ms;
  }
}


.game-actions { padding-top:0; margin:14px 0 12px; }
.game-actions .cute-btn { height:104px; padding:5px 4px 8px; gap:2px; overflow:hidden; background:color-mix(in srgb,var(--theme) 52%,white); box-shadow:0 5px 0 color-mix(in srgb,var(--theme) 78%,#70859b); color:#425b75; }
.game-actions .mascot-decoration { position:static; height:65px; width:100%; flex:0 0 65px; align-items:center; }
.game-actions .mascot-decoration svg { height:65px; width:100%; max-width:96px; }
.game-actions .cute-btn span { line-height:1.2; white-space:nowrap; }
.game-actions .cute-btn:disabled .mascot-decoration { opacity:1; }
#undoBtn.character-play .mascot-decoration svg { animation: schoolHat .44s ease; }
#restartBtn.character-play .mascot-decoration svg { animation: schoolBus .44s ease; }
#rankingBtn.character-play .mascot-decoration svg { animation: schoolCup .44s ease; }
@keyframes schoolHat { 25%{transform:rotate(-9deg)} 65%{transform:rotate(8deg)} }
@keyframes schoolBus { 30%{transform:translateX(-5px)} 70%{transform:translateX(5px)} }
@keyframes schoolCup { 45%{transform:translateY(-4px) scale(1.04)} }
@media(prefers-reduced-motion:reduce){.game-actions .mascot-decoration svg{animation:none!important}}
#profileModal label { display:block; text-align:left; font-size:14px; margin:8px 0 4px; color:#527ca8; }

body.nongnooong-theme { --bg:#fff6e9; }
.nongnooong-theme .board { box-shadow:0 5px 0 #e7ab76; }
.nongnooong-theme .score-card { box-shadow:0 3px 0 #f0dcc5; }
.nongnooong-theme .game-actions .cute-btn { background:#ffdfbd; box-shadow:0 5px 0 #e7ab76; color:#925b32; }
.nongnooong-theme .game-message { background:#fff6e9e6; }
body.mrsaturnworld-theme { --bg:#F9EFF9; }
.mrsaturnworld-theme .board { box-shadow:0 5px 0 #8CBFD5; }
.mrsaturnworld-theme .score-card { box-shadow:0 3px 0 #DFC9E5; }
.mrsaturnworld-theme .game-actions .cute-btn { background:#E7C9E9; box-shadow:0 5px 0 #C6A4CD; color:#716080; }
.mrsaturnworld-theme .game-actions .cute-btn:nth-child(2) { background:#C3E5F2; box-shadow:0 5px 0 #9BC7DA; }
.mrsaturnworld-theme .game-actions .cute-btn:nth-child(3) { background:#F9E6A5; box-shadow:0 5px 0 #D8C27C; }
.mrsaturnworld-theme .game-message { background:#F9EFF9e6; }


/* Mascot-specific game palettes; student card retains school blue. */
body.polcasan-theme { --bg:#f2f8fc; --number-bg:#253746; --number-ink:#fff; --score-ink:#263746; }
body.nongnooong-theme { --bg:#fff8ed; --number-bg:#a94c19; --number-ink:#fff9ef; --score-ink:#8b3e16; }
body.mrsaturnworld-theme { --number-bg:#79518a; --number-ink:#fff; --score-ink:#694379; }
.polcasan-theme .board { background:#a9d5f4; box-shadow:0 5px 0 #719bbd; }
.polcasan-theme .board-cell { background:#f8fcff; }
.polcasan-theme .game-actions .cute-btn { background:#fff; color:#263746; box-shadow:0 5px 0 #9bbbd4; }
.polcasan-theme .game-actions .cute-btn:nth-child(2) { background:#303e4b; color:#fff; box-shadow:0 5px 0 #18232e; }
.polcasan-theme .game-actions .cute-btn:nth-child(3) { background:#b9def7; color:#263746; }
.polcasan-theme .score-card.current { background:#b9def7; }
.nongnooong-theme .board { background:#efa96d; box-shadow:0 5px 0 #c77a43; }
.nongnooong-theme .board-cell { background:#fff1dc; }
.nongnooong-theme .score-card.current { background:#ffd0a0; }
.nongnooong-theme .game-actions .cute-btn { background:#fff0d9; color:#8b3e16; box-shadow:0 5px 0 #d69a60; }
.nongnooong-theme .game-actions .cute-btn:nth-child(2) { background:#f6ad72; box-shadow:0 5px 0 #c77a43; }
.nongnooong-theme .game-actions .cute-btn:nth-child(3) { background:#ffe0b5; }
#gamePage .tile-number { background:var(--number-bg,#ffffffdf); color:var(--number-ink,#415b78); }
#gamePage .score-value, #gamePage .score-floating { color:var(--score-ink,#415b78); }

 .student-card{border-color:var(--card-edge);box-shadow:0 4px 0 var(--card-edge)} .student-card .school-header{background:var(--card-head)} .student-card .student-body{background:var(--card-body);color:var(--card-ink)} .student-card .student-name,.student-card .student-surname,.student-card .student-label,.student-card .student-footer{color:var(--card-ink)} .student-card .student-footer{background:var(--card-edge)} .student-card .barcode{background:repeating-linear-gradient(90deg,var(--card-ink) 0 2px,transparent 2px 4px,var(--card-ink) 4px 5px,transparent 5px 8px)} body.permpoon-theme { --bg:#FFF9EF; --number-bg:#A85420; --number-ink:#fff; --score-ink:#286F78; }
.permpoon-theme .board { background:#83D5D3; box-shadow:0 5px 0 #459B98; }
.permpoon-theme .board-cell { background:#E0F4F1; }
.permpoon-theme .score-card.current { background:#FBE2AA; }
.permpoon-theme .game-actions .cute-btn { background:#BFE8E5; color:#286F78; box-shadow:0 5px 0 #75BDB8; }
.permpoon-theme .game-actions .cute-btn:nth-child(2) { background:#FFD0A3; color:#85461E; box-shadow:0 5px 0 #DB985D; }
.permpoon-theme .game-actions .cute-btn:nth-child(3) { background:#FBE28E; color:#79572C; box-shadow:0 5px 0 #D5B34C; }
.permpoon-theme .game-message { background:#FFF9EFE6; }

body.tomafox-theme { --bg:#FFF1E8; --number-bg:#B3342D; --number-ink:#FFFFFF; --score-ink:#B3342D; }
.tomafox-theme .board { background:#E97869; box-shadow:0 5px 0 #B3342D; }
.tomafox-theme .board-cell { background:#FFE1D8; }
.tomafox-theme .score-card.current { background:#FFD1C9; }
.tomafox-theme .game-actions .cute-btn { background:#DCE9C8; color:#45652E; box-shadow:0 5px 0 #749B50; }
.tomafox-theme .game-actions .cute-btn:nth-child(2) { background:#FFD0C6; color:#B3342D; box-shadow:0 5px 0 #E97869; }
.tomafox-theme .game-actions .cute-btn:nth-child(3) { background:#FFDBAD; color:#8C432B; box-shadow:0 5px 0 #E9A064; }
.tomafox-theme .game-message { background:#FFF1E8E6; }
body.jaidee-theme { --bg:#FFF8DC; --number-bg:#855B37; --number-ink:#FFF6DB; --score-ink:#855B37; }
.jaidee-theme .board { background:#EBC654; box-shadow:0 5px 0 #B58D2B; }
.jaidee-theme .board-cell { background:#FFF3C3; }
.jaidee-theme .score-card.current { background:#F9E19A; }
.jaidee-theme .game-actions .cute-btn { background:#DCEBC5; color:#526C32; box-shadow:0 5px 0 #91B76D; }
.jaidee-theme .game-actions .cute-btn:nth-child(2) { background:#FFE18A; color:#80601F; box-shadow:0 5px 0 #D6AB40; }
.jaidee-theme .game-actions .cute-btn:nth-child(3) { background:#F5DAA4; color:#80601F; box-shadow:0 5px 0 #C9A36B; }
.jaidee-theme .game-message { background:#FFF8DCE6; }
body.yuzumumu-theme { --bg:#FFF3E5; --number-bg:#302C29; --number-ink:#fff; --score-ink:#A85422; }
.yuzumumu-theme .board { background:#F49A43; box-shadow:0 5px 0 #A85422; }
.yuzumumu-theme .board-cell { background:#FFF0DF; }
.yuzumumu-theme .score-card.current { background:#FFD1A0; }
.yuzumumu-theme .game-actions .cute-btn { background:#FFF9F2; color:#302C29; box-shadow:0 5px 0 #D6B89D; }
.yuzumumu-theme .game-actions .cute-btn:nth-child(2) { background:#302C29; color:#fff; box-shadow:0 5px 0 #171513; }
.yuzumumu-theme .game-actions .cute-btn:nth-child(3) { background:#F49A43; color:#302C29; box-shadow:0 5px 0 #B96527; }
.yuzumumu-theme .game-message { background:#FFF3E5E6; }
body.avocean-theme { --bg:#EDF5E5; --number-bg:#436D59; --number-ink:#FFFFFF; --score-ink:#436D59; }
.avocean-theme .board { background:#A5C68E; box-shadow:0 5px 0 #789E65; }
.avocean-theme .board-cell { background:#E3D9F1; }
.avocean-theme .score-card.current { background:#D9E9C1; }
.avocean-theme .score-card:not(.current) { background:#E3D8F4; box-shadow:0 3px 0 #C5B3E0; }
.avocean-theme .game-actions .cute-btn { background:#DAD0F0; color:#436D59; box-shadow:0 5px 0 #BBA8DE; }
.avocean-theme .game-actions .cute-btn:nth-child(2) { background:#D0EBF4; color:#436D59; box-shadow:0 5px 0 #8ABAA9; }
.avocean-theme .game-actions .cute-btn:nth-child(3) { background:#DCECCB; color:#436D59; box-shadow:0 5px 0 #A8CD8B; }
.avocean-theme .game-message { background:#EDF5E5E6; }

.dark-toggle { width:34px;height:34px;border-radius:12px;background:#fff;color:#557eab;display:grid;place-items:center;flex-shrink:0; }
.dark-toggle svg {width:19px;height:19px;}
html[data-mode="dark"] {color-scheme:dark;}
html[data-mode="dark"] body {--bg:#20252d!important;--text:#eef1f6;--muted:#b4bfce;background:color-mix(in srgb,var(--theme) 9%,#191c23)!important;color:var(--text);}
html[data-mode="dark"] :is(.mascot-card,.search-box,.language-switch,.avatar-button,.back-button,.ranking-row,.profile-card,.profile-stat,.settings-row,.collection-item,.bottom-nav,.modal-card,.name-input,.avatar-option,.filter-chip,.instructions,.empty-state,.game-message,.game-message-box,.secondary-btn,.dark-toggle) {background:#303641!important;color:#edf1f7!important;border-color:#46505d!important;box-shadow:none!important;}
html[data-mode="dark"] :is(.world-card,.score-card,.game-actions .cute-btn,.board) {background:color-mix(in srgb,var(--theme) 32%,#242832)!important;color:#f6f7fa!important;border-color:#49515d!important;box-shadow:none!important;}
html[data-mode="dark"] .board-cell {background:color-mix(in srgb,var(--theme) 13%,#252832)!important;}
html[data-mode="dark"] :is(.brand-title,.brand-small,.brand-subtitle,.section-title,.mascot-name,.mascot-en,.record-label,.record-name,.record-score,.game-title,.game-player,.score-label,.score-value,.score-champion-name,.rank-name,.rank-mascot,.rank-score,.profile-name,.profile-label,.profile-stat-score,.modal-title,.modal-text,.avatar-option-name,.credit-name,.credit-copyright,.nav-button,.collection-number,.game-message-title,.game-message-text,.world-name,.world-score,.world-mascot,.world-caption,.search-box input,.language-button,.rank-number,#profileModal label) {color:#e4eaf3!important;}
html[data-mode="dark"] :is(.language-button.active,.filter-chip.active,.nav-button.active,.primary-btn,.profile-edit) {background:#52677f!important;color:white!important;}
html[data-mode="dark"] .search-box input {background:transparent;}

body.babii-theme { --bg:#EDF6DF; --number-bg:#527B39; --number-ink:#FFFFFF; --score-ink:#527B39; }
.babii-theme .board { background:#91CB65; box-shadow:0 5px 0 #78AD51; }
.babii-theme .board-cell { background:#F8DCE7; }
.babii-theme .score-card.current { background:#D2E8B8; }
.babii-theme .score-card:not(.current) { background:#F6C4D8; box-shadow:0 3px 0 #D99AB5; }
.babii-theme .game-actions .cute-btn { background:#F6C4D8; color:#527B39; box-shadow:0 5px 0 #D99AB5; }
.babii-theme .game-actions .cute-btn:nth-child(2) { background:#D2E8B8; box-shadow:0 5px 0 #91CB65; }
.babii-theme .game-actions .cute-btn:nth-child(3) { background:#F8DC85; box-shadow:0 5px 0 #D8B85F; }
.babii-theme .game-message { background:#EDF6DFE6; }
.babii-theme .mascot-decoration { --theme:#F2A8C4; }
html[data-mode="dark"] body.babii-theme {background:#202820!important;}
html[data-mode="dark"] .babii-theme .board {background:#405B36!important;}
html[data-mode="dark"] .babii-theme .board-cell {background:#44343F!important;}
html[data-mode="dark"] .babii-theme .score-card:not(.current),html[data-mode="dark"] .babii-theme .game-actions .cute-btn:first-child {background:#654352!important;}
html[data-mode="dark"] .babii-theme .score-card.current,html[data-mode="dark"] .babii-theme .game-actions .cute-btn:nth-child(2) {background:#354A30!important;}
html[data-mode="dark"] .babii-theme .game-actions .cute-btn:nth-child(3) {background:#625331!important;}


body.lookkhunnoo-theme { --bg:#F2EEF0; --number-bg:#514B56; --number-ink:#FFFFFF; --score-ink:#514B56; }
.lookkhunnoo-theme .board { background:#A5A4AE; box-shadow:0 5px 0 #777580; }
.lookkhunnoo-theme .board-cell { background:#EEDBE5; }
.lookkhunnoo-theme .score-card.current { background:#DCD9E3; }
.lookkhunnoo-theme .score-card:not(.current) { background:#F4CADD; box-shadow:0 3px 0 #D59CB7; }
.lookkhunnoo-theme .game-actions .cute-btn { background:#F4CADD; color:#514B56; box-shadow:0 5px 0 #D59CB7; }
.lookkhunnoo-theme .game-actions .cute-btn:nth-child(2) { background:#DCD9E3; box-shadow:0 5px 0 #A5A4AE; }
.lookkhunnoo-theme .game-actions .cute-btn:nth-child(3) { background:#F3DFB9; box-shadow:0 5px 0 #C5A46D; }
.lookkhunnoo-theme .game-message { background:#F2EEF0E6; }
.lookkhunnoo-theme .mascot-decoration { --theme:#E8A6C5; }
html[data-mode="dark"] body.lookkhunnoo-theme {background:#29272F!important;}
html[data-mode="dark"] .lookkhunnoo-theme .board {background:#57535F!important;}
html[data-mode="dark"] .lookkhunnoo-theme .board-cell {background:#403640!important;}
html[data-mode="dark"] .lookkhunnoo-theme .score-card:not(.current),html[data-mode="dark"] .lookkhunnoo-theme .game-actions .cute-btn:first-child {background:#694858!important;}
html[data-mode="dark"] .lookkhunnoo-theme .score-card.current,html[data-mode="dark"] .lookkhunnoo-theme .game-actions .cute-btn:nth-child(2) {background:#484550!important;}
html[data-mode="dark"] .lookkhunnoo-theme .game-actions .cute-btn:nth-child(3) {background:#64543D!important;}
body.samruay-theme { --bg:#F5E8D3; --number-bg:#514237; --number-ink:#FFFFFF; --score-ink:#514237; }
.samruay-theme .board { background:#383431; box-shadow:0 5px 0 #292521; }
.samruay-theme .board-cell { background:#D9C5AD; }
.samruay-theme .score-card.current { background:#E7D4BB; }
.samruay-theme .score-card:not(.current) { background:#F3D587; box-shadow:0 3px 0 #B89A53; }
.samruay-theme .game-actions .cute-btn { background:#F3D587; color:#514237; box-shadow:0 5px 0 #B89A53; }
.samruay-theme .game-actions .cute-btn:nth-child(2) { background:#E7D4BB; box-shadow:0 5px 0 #383431; }
.samruay-theme .game-actions .cute-btn:nth-child(3) { background:#E7D4BB; box-shadow:0 5px 0 #B79A80; }
.samruay-theme .game-message { background:#F5E8D3E6; }
.samruay-theme .mascot-decoration { --theme:#383431; }
html[data-mode="dark"] body.samruay-theme {background:#24211F!important;}
html[data-mode="dark"] .samruay-theme .board {background:#383431!important;}
html[data-mode="dark"] .samruay-theme .board-cell {background:#50473E!important;}
html[data-mode="dark"] .samruay-theme .score-card:not(.current),html[data-mode="dark"] .samruay-theme .game-actions .cute-btn:first-child {background:#63512D!important;}
html[data-mode="dark"] .samruay-theme .score-card.current,html[data-mode="dark"] .samruay-theme .game-actions .cute-btn:nth-child(2) {background:#49423B!important;}
html[data-mode="dark"] .samruay-theme .game-actions .cute-btn:nth-child(3) {background:#49423B!important;}
body.kingman-theme { --bg:#F5EBD9; --number-bg:#765332; --number-ink:#FFFFFF; --score-ink:#59482E; }
.kingman-theme .board { background:#B58A59; box-shadow:0 5px 0 #987146; }
.kingman-theme .board-cell { background:#DCE8BF; }
.kingman-theme .score-card.current { background:#DCE8BF; }
.kingman-theme .score-card:not(.current) { background:#E4C9A7; box-shadow:0 3px 0 #B58A59; }
.kingman-theme .score-card:last-child { background:#F7E3A2; }
.kingman-theme .game-actions .cute-btn { background:#DCE8BF; color:#59482E; box-shadow:0 5px 0 #A3BD77; }
.kingman-theme .game-actions .cute-btn:nth-child(2) { background:#E4C9A7; box-shadow:0 5px 0 #B58A59; }
.kingman-theme .game-actions .cute-btn:nth-child(3) { background:#F7E3A2; box-shadow:0 5px 0 #D6AC39; }
.kingman-theme .game-message { background:#F5EBD9E6; }
.kingman-theme .mascot-decoration { --theme:#A3BD77; }
html[data-mode="dark"] body.kingman-theme {background:#292C23!important;}
html[data-mode="dark"] .kingman-theme .board {background:#665039!important;}
html[data-mode="dark"] .kingman-theme .board-cell {background:#414C34!important;}
html[data-mode="dark"] .kingman-theme .score-card.current,html[data-mode="dark"] .kingman-theme .game-actions .cute-btn:first-child {background:#465637!important;}
html[data-mode="dark"] .kingman-theme .score-card:not(.current),html[data-mode="dark"] .kingman-theme .game-actions .cute-btn:nth-child(2) {background:#64503A!important;}
html[data-mode="dark"] .kingman-theme .score-card:last-child,html[data-mode="dark"] .kingman-theme .game-actions .cute-btn:nth-child(3) {background:#665831!important;}
body.muvmuv-theme { --bg:#FFF9F0; --number-bg:#965834; --number-ink:#FFFFFF; --score-ink:#965834; }
.muvmuv-theme .board { background:#F5A05B; box-shadow:0 5px 0 #E58B45; }
.muvmuv-theme .board-cell { background:#F8D6E2; }
.muvmuv-theme .score-card.current { background:#F9D8B8; }
.muvmuv-theme .score-card:not(.current) { background:#F3B4CB; box-shadow:0 3px 0 #F5A05B; }
.muvmuv-theme .score-card:last-child { background:#F9D8B8; }
.muvmuv-theme .game-actions .cute-btn { background:#F9D8B8; color:#965834; box-shadow:0 5px 0 #F3B4CB; }
.muvmuv-theme .game-actions .cute-btn:nth-child(2) { background:#F3B4CB; box-shadow:0 5px 0 #F5A05B; }
.muvmuv-theme .game-actions .cute-btn:nth-child(3) { background:#F9D8B8; box-shadow:0 5px 0 #E58B45; }
.muvmuv-theme .game-message { background:#FFF9F0E6; }
.muvmuv-theme .mascot-decoration { --theme:#F3B4CB; }
html[data-mode="dark"] body.muvmuv-theme {background:#302523!important;}
html[data-mode="dark"] .muvmuv-theme .board {background:#875535!important;}
html[data-mode="dark"] .muvmuv-theme .board-cell {background:#67434D!important;}
html[data-mode="dark"] .muvmuv-theme .score-card.current,html[data-mode="dark"] .muvmuv-theme .game-actions .cute-btn:first-child {background:#684532!important;}
html[data-mode="dark"] .muvmuv-theme .score-card:not(.current),html[data-mode="dark"] .muvmuv-theme .game-actions .cute-btn:nth-child(2) {background:#66404F!important;}
html[data-mode="dark"] .muvmuv-theme .score-card:last-child,html[data-mode="dark"] .muvmuv-theme .game-actions .cute-btn:nth-child(3) {background:#684532!important;}
body.lykyou-theme { --bg:#EDF0F4; --number-bg:#383B45; --number-ink:#FFFFFF; --score-ink:#383B45; }
.lykyou-theme .board { background:#A6A9B2; box-shadow:0 5px 0 #777C88; }
.lykyou-theme .board-cell { background:#D8DDE5; }
.lykyou-theme .score-card.current { background:#D5D9E2; }
.lykyou-theme .score-card:not(.current) { background:#BDE2F4; box-shadow:0 3px 0 #A6A9B2; }
.lykyou-theme .score-card:last-child { background:#D5D9E2; }
.lykyou-theme .game-actions .cute-btn { background:#D5D9E2; color:#383B45; box-shadow:0 5px 0 #BDE2F4; }
.lykyou-theme .game-actions .cute-btn:nth-child(2) { background:#BDE2F4; box-shadow:0 5px 0 #A6A9B2; }
.lykyou-theme .game-actions .cute-btn:nth-child(3) { background:#D5D9E2; box-shadow:0 5px 0 #777C88; }
.lykyou-theme .game-message { background:#EDF0F4E6; }
.lykyou-theme .mascot-decoration { --theme:#BDE2F4; }
html[data-mode="dark"] body.lykyou-theme {background:#22252D!important;}
html[data-mode="dark"] .lykyou-theme .board {background:#505563!important;}
html[data-mode="dark"] .lykyou-theme .board-cell {background:#353944!important;}
html[data-mode="dark"] .lykyou-theme .score-card.current,html[data-mode="dark"] .lykyou-theme .game-actions .cute-btn:first-child {background:#39404D!important;}
html[data-mode="dark"] .lykyou-theme .score-card:not(.current),html[data-mode="dark"] .lykyou-theme .game-actions .cute-btn:nth-child(2) {background:#355366!important;}
html[data-mode="dark"] .lykyou-theme .score-card:last-child,html[data-mode="dark"] .lykyou-theme .game-actions .cute-btn:nth-child(3) {background:#39404D!important;}
.lykyou-theme .score-card:last-child,.lykyou-theme .game-actions .cute-btn:nth-child(3){background:#F8E6A5;}
html[data-mode="dark"] .lykyou-theme .score-card:last-child,html[data-mode="dark"] .lykyou-theme .game-actions .cute-btn:nth-child(3){background:#625533!important;}
.lykyou-card .student-surname{font-size:11px;line-height:1.25;margin-bottom:4px;overflow-wrap:anywhere;}
.lykyou-card .parent-row{font-size:11px;line-height:1.35;}
.lykyou-card .student-footer{background:linear-gradient(90deg,#94CEE8 50%,#F4D775 50%);}
.lykyou-theme .mascot-decoration path[d^="M81 56"]{fill:url(#lykBow);}

body.paody-theme { --bg:#FFF5E5; --number-bg:#994047; --number-ink:#FFFFFF; --score-ink:#994047; }
.paody-theme .board { background:#E85B60; box-shadow:0 5px 0 #D94D53; }
.paody-theme .board-cell { background:#F6C6C9; }
.paody-theme .score-card.current { background:#F6C6C9; }
.paody-theme .score-card:not(.current) { background:#D4E8BF; box-shadow:0 3px 0 #E85B60; }
.paody-theme .score-card:last-child { background:#F6C6C9; }
.paody-theme .game-actions .cute-btn { background:#F6C6C9; color:#994047; box-shadow:0 5px 0 #D4E8BF; }
.paody-theme .game-actions .cute-btn:nth-child(2) { background:#D4E8BF; box-shadow:0 5px 0 #E85B60; }
.paody-theme .game-actions .cute-btn:nth-child(3) { background:#F6C6C9; box-shadow:0 5px 0 #D94D53; }
.paody-theme .game-message { background:#FFF5E5E6; }
.paody-theme .mascot-decoration { --theme:#D4E8BF; }
html[data-mode="dark"] body.paody-theme {background:#302426!important;}
html[data-mode="dark"] .paody-theme .board {background:#813F43!important;}
html[data-mode="dark"] .paody-theme .board-cell {background:#58383B!important;}
html[data-mode="dark"] .paody-theme .score-card.current,html[data-mode="dark"] .paody-theme .game-actions .cute-btn:first-child {background:#65383C!important;}
html[data-mode="dark"] .paody-theme .score-card:not(.current),html[data-mode="dark"] .paody-theme .game-actions .cute-btn:nth-child(2) {background:#3D5634!important;}
html[data-mode="dark"] .paody-theme .score-card:last-child,html[data-mode="dark"] .paody-theme .game-actions .cute-btn:nth-child(3) {background:#65383C!important;}

.paody-theme .mascot-decoration { --theme:#83B76A; }


body.lunar-theme { --bg:#FFFDF5; --number-bg:#292929; --number-ink:#FFFFFF; --score-ink:#292929; }
.lunar-theme .board {background:#292929;box-shadow:0 5px 0 #555;}
.lunar-theme .board-cell {background:#E9E8E3;}
.lunar-theme .score-card.current {background:#E8E8E8;}
.lunar-theme .score-card:not(.current) {background:#FAE6A1;box-shadow:0 3px 0 #A6C9EF;}
.lunar-theme .score-card:last-child {background:#D5E7FA;}
.lunar-theme .game-actions .cute-btn {background:#D5E7FA;color:#292929;box-shadow:0 5px 0 #A6C9EF;}
.lunar-theme .game-actions .cute-btn:nth-child(2) {background:#E8E8E8;box-shadow:0 5px 0 #BDBDBD;}
.lunar-theme .game-actions .cute-btn:nth-child(3) {background:#FAE6A1;box-shadow:0 5px 0 #F6D66B;}
.lunar-theme .game-message {background:#FFFDF5E6;}
.lunar-theme .mascot-decoration {--theme:#A6C9EF;}
html[data-mode="dark"] body.lunar-theme {background:#202124!important;}
html[data-mode="dark"] .lunar-theme .board {background:#292929!important;}
html[data-mode="dark"] .lunar-theme .board-cell {background:#464646!important;}
html[data-mode="dark"] .lunar-theme .score-card.current,html[data-mode="dark"] .lunar-theme .game-actions .cute-btn:nth-child(2) {background:#393939!important;}
html[data-mode="dark"] .lunar-theme .score-card:not(.current),html[data-mode="dark"] .lunar-theme .game-actions .cute-btn:nth-child(3) {background:#60512E!important;}
html[data-mode="dark"] .lunar-theme .score-card:last-child,html[data-mode="dark"] .lunar-theme .game-actions .cute-btn:first-child {background:#354B64!important;}

body.domaii-theme { --bg:#FFF3F3; --number-bg:#29282D; --number-ink:#FFFFFF; --score-ink:#29282D; }
.domaii-theme .board {background:#29282D;box-shadow:0 5px 0 #B92F39;}
.domaii-theme .board-cell {background:#E9C7CA;}
.domaii-theme .score-card.current {background:#E1DDE2;}
.domaii-theme .score-card:not(.current) {background:#F5BEC2;box-shadow:0 3px 0 #D93640;}
.domaii-theme .score-card:last-child {background:#FFD8B5;}
.domaii-theme .game-actions .cute-btn {background:#FFD8B5;color:#29282D;box-shadow:0 5px 0 #D93640;}
.domaii-theme .game-actions .cute-btn:nth-child(2) {background:#E1DDE2;box-shadow:0 5px 0 #A69DA8;}
.domaii-theme .game-actions .cute-btn:nth-child(3) {background:#F5BEC2;box-shadow:0 5px 0 #F59A50;}
.domaii-theme .game-message {background:#FFF3F3E6;}
.domaii-theme .mascot-decoration {--theme:#D93640;}
html[data-mode="dark"] body.domaii-theme {background:#211E22!important;}
html[data-mode="dark"] .domaii-theme .board {background:#29282D!important;}
html[data-mode="dark"] .domaii-theme .board-cell {background:#49363C!important;}
html[data-mode="dark"] .domaii-theme .score-card.current,html[data-mode="dark"] .domaii-theme .game-actions .cute-btn:nth-child(2) {background:#39363D!important;}
html[data-mode="dark"] .domaii-theme .score-card:not(.current),html[data-mode="dark"] .domaii-theme .game-actions .cute-btn:nth-child(3) {background:#633239!important;}
html[data-mode="dark"] .domaii-theme .score-card:last-child,html[data-mode="dark"] .domaii-theme .game-actions .cute-btn:first-child {background:#65452E!important;}
body.neona-theme { --bg:#FCE5EF; --number-bg:#29282D; --number-ink:#FFFFFF; --score-ink:#29282D; }
.neona-theme .board {background:#29282D;box-shadow:0 5px 0 #D7689C;}
.neona-theme .board-cell {background:#E9B9D0;}
.neona-theme .score-card.current {background:#E4E1E7;}
.neona-theme .score-card:not(.current) {background:#F5B6D2;box-shadow:0 3px 0 #F18EB8;}
.neona-theme .score-card:last-child {background:#D4D4DA;}
.neona-theme .game-actions .cute-btn {background:#D4D4DA;color:#29282D;box-shadow:0 5px 0 #F18EB8;}
.neona-theme .game-actions .cute-btn:nth-child(2) {background:#E4E1E7;box-shadow:0 5px 0 #A6A3AD;}
.neona-theme .game-actions .cute-btn:nth-child(3) {background:#F5B6D2;box-shadow:0 5px 0 #C5C7CE;}
.neona-theme .game-message {background:#FCE5EFE6;}
.neona-theme .mascot-decoration {--theme:#F18EB8;}
html[data-mode="dark"] body.neona-theme {background:#211E25!important;}
html[data-mode="dark"] .neona-theme .board {background:#29282D!important;}
html[data-mode="dark"] .neona-theme .board-cell {background:#51404D!important;}
html[data-mode="dark"] .neona-theme .score-card.current,html[data-mode="dark"] .neona-theme .game-actions .cute-btn:nth-child(2) {background:#403D46!important;}
html[data-mode="dark"] .neona-theme .score-card:not(.current),html[data-mode="dark"] .neona-theme .game-actions .cute-btn:nth-child(3) {background:#63364F!important;}
html[data-mode="dark"] .neona-theme .score-card:last-child,html[data-mode="dark"] .neona-theme .game-actions .cute-btn:first-child {background:#555059!important;}

body.smyle-theme{--bg:#EAF6FF;--number-bg:#92C9EF;--number-ink:#fff;--score-ink:#526E91;}
.smyle-theme .board{background:#92C9EF;box-shadow:0 5px 0 #FFD34E;}
.smyle-theme .board-cell{background:#EAF6FF;}
.smyle-theme .score-card.current{background:#EAF6FF;}
.smyle-theme .score-card:not(.current){background:#C5AFE8;color:#526E91;}
.smyle-theme .score-card:last-child{background:#F49AA7;}
.smyle-theme .game-actions .cute-btn{background:#EAF6FF;color:#526E91;box-shadow:0 5px 0 #FFD34E;}
.smyle-theme .game-actions .cute-btn:nth-child(2){background:#C5AFE8;}
.smyle-theme .game-actions .cute-btn:nth-child(3){background:#F49AA7;}
.smyle-theme .mascot-decoration{--theme:#FFD34E;}
html[data-mode="dark"] body.smyle-theme{background:color-mix(in srgb,#92C9EF 30%,#191c23)!important;}

body.wesley-theme{--bg:#FFFDF8;--number-bg:#648EC1;--number-ink:#fff;--score-ink:#493A32;}
.wesley-theme .board{background:#648EC1;box-shadow:0 5px 0 #DDB78D;}
.wesley-theme .board-cell{background:#FFFDF8;}
.wesley-theme .score-card.current{background:#FFFDF8;}
.wesley-theme .score-card:not(.current){background:#A9C8E9;color:#493A32;}
.wesley-theme .score-card:last-child{background:#F3B6C2;}
.wesley-theme .game-actions .cute-btn{background:#FFFDF8;color:#493A32;box-shadow:0 5px 0 #DDB78D;}
.wesley-theme .game-actions .cute-btn:nth-child(2){background:#A9C8E9;}
.wesley-theme .game-actions .cute-btn:nth-child(3){background:#F3B6C2;}
.wesley-theme .mascot-decoration{--theme:#DDB78D;}
html[data-mode="dark"] body.wesley-theme{background:color-mix(in srgb,#648EC1 30%,#191c23)!important;}

body.metaa-theme{--bg:#E4F7F0;--number-bg:#98DFCB;--number-ink:#fff;--score-ink:#4B4D53;}
.metaa-theme .board{background:#98DFCB;box-shadow:0 5px 0 #98DFCB;}
.metaa-theme .board-cell{background:#E4F7F0;}
.metaa-theme .score-card.current{background:#E4F7F0;}
.metaa-theme .score-card:not(.current){background:#BCEBDD;color:#4B4D53;}
.metaa-theme .score-card:last-child{background:#777A80;}
.metaa-theme .game-actions .cute-btn{background:#E4F7F0;color:#4B4D53;box-shadow:0 5px 0 #98DFCB;}
.metaa-theme .game-actions .cute-btn:nth-child(2){background:#BCEBDD;}
.metaa-theme .game-actions .cute-btn:nth-child(3){background:#777A80;}
.metaa-theme .mascot-decoration{--theme:#98DFCB;}
html[data-mode="dark"] body.metaa-theme{background:color-mix(in srgb,#98DFCB 30%,#191c23)!important;}

body.any-theme{--bg:#FFE4CD;--number-bg:#F6AD72;--number-ink:#fff;--score-ink:#594438;}
.any-theme .board{background:#F6AD72;box-shadow:0 5px 0 #C9B5E5;}
.any-theme .board-cell{background:#FFE4CD;}
.any-theme .score-card.current{background:#FFE4CD;}
.any-theme .score-card:not(.current){background:#F5B5CB;color:#594438;}
.any-theme .score-card:last-child{background:#A8D8EF;}
.any-theme .game-actions .cute-btn{background:#FFE4CD;color:#594438;box-shadow:0 5px 0 #C9B5E5;}
.any-theme .game-actions .cute-btn:nth-child(2){background:#F5B5CB;}
.any-theme .game-actions .cute-btn:nth-child(3){background:#A8D8EF;}
.any-theme .mascot-decoration{--theme:#C9B5E5;}
html[data-mode="dark"] body.any-theme{background:color-mix(in srgb,#F6AD72 30%,#191c23)!important;}

body.jummo-theme{--bg:#FFF0B2;--number-bg:#294A91;--number-ink:#fff;--score-ink:#294A91;}
.jummo-theme .board{background:#294A91;box-shadow:0 5px 0 #E85B60;}
.jummo-theme .board-cell{background:#FFF0B2;}
.jummo-theme .score-card.current{background:#FFF0B2;}
.jummo-theme .score-card:not(.current){background:#F8D34E;color:#294A91;}
.jummo-theme .score-card:last-child{background:#789ED8;}
.jummo-theme .game-actions .cute-btn{background:#FFF0B2;color:#294A91;box-shadow:0 5px 0 #E85B60;}
.jummo-theme .game-actions .cute-btn:nth-child(2){background:#F8D34E;}
.jummo-theme .game-actions .cute-btn:nth-child(3){background:#789ED8;}
.jummo-theme .mascot-decoration{--theme:#E85B60;}
html[data-mode="dark"] body.jummo-theme{background:color-mix(in srgb,#294A91 30%,#191c23)!important;}

body.guinzly-theme{--bg:#F3E5D5;--number-bg:#A67C58;--number-ink:#fff;--score-ink:#795537;}
.guinzly-theme .board{background:#A67C58;box-shadow:0 5px 0 #9475C5;}
.guinzly-theme .board-cell{background:#F3E5D5;}
.guinzly-theme .score-card.current{background:#F3E5D5;}
.guinzly-theme .score-card:not(.current){background:#E65B60;color:#795537;}
.guinzly-theme .score-card:last-child{background:#F6D65B;}
.guinzly-theme .game-actions .cute-btn{background:#F3E5D5;color:#795537;box-shadow:0 5px 0 #9475C5;}
.guinzly-theme .game-actions .cute-btn:nth-child(2){background:#E65B60;}
.guinzly-theme .game-actions .cute-btn:nth-child(3){background:#F6D65B;}
.guinzly-theme .mascot-decoration{--theme:#9475C5;}
html[data-mode="dark"] body.guinzly-theme{background:color-mix(in srgb,#A67C58 30%,#191c23)!important;}

body.momo-theme{--bg:#F5F7F5;--number-bg:#443C87;--number-ink:#fff;--score-ink:#443C87;}
.momo-theme .board{background:#443C87;box-shadow:0 5px 0 #91B744;}
.momo-theme .board-cell{background:#F5F7F5;}
.momo-theme .score-card.current{background:#F5F7F5;}
.momo-theme .score-card:not(.current){background:#BC1238;color:#443C87;}
.momo-theme .score-card:last-child{background:#F5E581;}
.momo-theme .game-actions .cute-btn{background:#F5F7F5;color:#443C87;box-shadow:0 5px 0 #91B744;}
.momo-theme .game-actions .cute-btn:nth-child(2){background:#BC1238;}
.momo-theme .game-actions .cute-btn:nth-child(3){background:#F5E581;}
.momo-theme .mascot-decoration{--theme:#91B744;}
html[data-mode="dark"] body.momo-theme{background:color-mix(in srgb,#443C87 30%,#191c23)!important;}

body.ceri-theme{--bg:#FFF8D5;--number-bg:#9251A0;--number-ink:#fff;--score-ink:#55376D;}
.ceri-theme .board{background:#9251A0;box-shadow:0 5px 0 #F5D65D;}
.ceri-theme .board-cell{background:#E9D5F0;}
.ceri-theme .score-card.current{background:#FFF8D5;}
.ceri-theme .score-card:not(.current){background:#E9D5F0;}
.ceri-theme .score-card:last-child{background:#F5D65D;}
.ceri-theme .game-actions .cute-btn{background:#FFF8D5;color:#55376D;box-shadow:0 5px 0 #F5D65D;}
.ceri-theme .game-actions .cute-btn:nth-child(2){background:#E9D5F0;}
.ceri-theme .game-actions .cute-btn:nth-child(3){background:#F5D65D;}
.ceri-theme .mascot-decoration{--theme:#F5D65D;}
html[data-mode="dark"] body.ceri-theme{background:color-mix(in srgb,#9251A0 30%,#191c23)!important;}

body.nilknhake-theme{--bg:#FFF8F1;--number-bg:#24294F;--number-ink:#fff;--score-ink:#24294F;}
.nilknhake-theme .board{background:#24294F;box-shadow:0 5px 0 #B52C38;}
.nilknhake-theme .board-cell{background:#DCD7F0;}
.nilknhake-theme .score-card.current{background:#FFF8F1;}
.nilknhake-theme .score-card:not(.current){background:#DCD7F0;}
.nilknhake-theme .score-card:last-child{background:#B52C38;}
.nilknhake-theme .game-actions .cute-btn{background:#FFF8F1;color:#24294F;box-shadow:0 5px 0 #B52C38;}
.nilknhake-theme .game-actions .cute-btn:nth-child(2){background:#DCD7F0;}
.nilknhake-theme .game-actions .cute-btn:nth-child(3){background:#B52C38;}
.nilknhake-theme .mascot-decoration{--theme:#B52C38;}
html[data-mode="dark"] body.nilknhake-theme{background:color-mix(in srgb,#24294F 30%,#191c23)!important;}

body.rexxa-theme{--bg:#DDF4F7;--number-bg:#69432E;--number-ink:#fff;--score-ink:#69432E;}
.rexxa-theme .board{background:#69432E;box-shadow:0 5px 0 #70C5D8;}
.rexxa-theme .board-cell{background:#BCE7EF;}
.rexxa-theme .score-card.current{background:#DDF4F7;}
.rexxa-theme .score-card:not(.current){background:#BCE7EF;}
.rexxa-theme .score-card:last-child{background:#70C5D8;}
.rexxa-theme .game-actions .cute-btn{background:#DDF4F7;color:#69432E;box-shadow:0 5px 0 #70C5D8;}
.rexxa-theme .game-actions .cute-btn:nth-child(2){background:#BCE7EF;}
.rexxa-theme .game-actions .cute-btn:nth-child(3){background:#70C5D8;}
.rexxa-theme .mascot-decoration{--theme:#70C5D8;}
html[data-mode="dark"] body.rexxa-theme{background:color-mix(in srgb,#69432E 30%,#191c23)!important;}

body.vimmy-theme{--bg:#FFF8E5;--number-bg:#896B55;--number-ink:#fff;--score-ink:#79503B;}
.vimmy-theme .board{background:#896B55;box-shadow:0 5px 0 #F1E59A;}
.vimmy-theme .board-cell{background:#EBD8C0;}
.vimmy-theme .score-card.current{background:#FFF8E5;}
.vimmy-theme .score-card:not(.current){background:#EBD8C0;}
.vimmy-theme .score-card:last-child{background:#F1E59A;}
.vimmy-theme .game-actions .cute-btn{background:#FFF8E5;color:#79503B;box-shadow:0 5px 0 #F1E59A;}
.vimmy-theme .game-actions .cute-btn:nth-child(2){background:#EBD8C0;}
.vimmy-theme .game-actions .cute-btn:nth-child(3){background:#F1E59A;}
.vimmy-theme .mascot-decoration{--theme:#F1E59A;}
html[data-mode="dark"] body.vimmy-theme{background:color-mix(in srgb,#896B55 30%,#191c23)!important;}

body.jewel-theme{--bg:#F5F0E5;--number-bg:#D71930;--number-ink:#fff;--score-ink:#85483E;}
.jewel-theme .board{background:#D71930;box-shadow:0 5px 0 #EAB5A6;}
.jewel-theme .board-cell{background:#F2D9D3;}
.jewel-theme .score-card.current{background:#F5F0E5;}
.jewel-theme .score-card:not(.current){background:#F2D9D3;}
.jewel-theme .score-card:last-child{background:#EAB5A6;}
.jewel-theme .game-actions .cute-btn{background:#F5F0E5;color:#85483E;box-shadow:0 5px 0 #EAB5A6;}
.jewel-theme .game-actions .cute-btn:nth-child(2){background:#F2D9D3;}
.jewel-theme .game-actions .cute-btn:nth-child(3){background:#EAB5A6;}
.jewel-theme .mascot-decoration{--theme:#EAB5A6;}
html[data-mode="dark"] body.jewel-theme{background:color-mix(in srgb,#D71930 30%,#191c23)!important;}

body.ponpon-theme{--bg:#FAF7F4;--number-bg:#A65D2C;--number-ink:#fff;--score-ink:#754624;}
.ponpon-theme .board{background:#A65D2C;box-shadow:0 5px 0 #C58A50;}
.ponpon-theme .board-cell{background:#E2BD98;}
.ponpon-theme .score-card.current{background:#FAF7F4;}
.ponpon-theme .score-card:not(.current){background:#E2BD98;}
.ponpon-theme .score-card:last-child{background:#C58A50;}
.ponpon-theme .game-actions .cute-btn{background:#FAF7F4;color:#754624;box-shadow:0 5px 0 #C58A50;}
.ponpon-theme .game-actions .cute-btn:nth-child(2){background:#E2BD98;}
.ponpon-theme .game-actions .cute-btn:nth-child(3){background:#C58A50;}
.ponpon-theme .mascot-decoration{--theme:#C58A50;}
html[data-mode="dark"] body.ponpon-theme{background:color-mix(in srgb,#A65D2C 30%,#191c23)!important;}

body.flarey-theme{--bg:#FAF8F4;--number-bg:#24232E;--number-ink:#fff;--score-ink:#24232E;}
.flarey-theme .board{background:#24232E;box-shadow:0 5px 0 #CE1735;}
.flarey-theme .board-cell{background:#DAD9DE;}
.flarey-theme .score-card.current{background:#FAF8F4;}
.flarey-theme .score-card:not(.current){background:#DAD9DE;}
.flarey-theme .score-card:last-child{background:#CE1735;}
.flarey-theme .game-actions .cute-btn{background:#FAF8F4;color:#24232E;box-shadow:0 5px 0 #CE1735;}
.flarey-theme .game-actions .cute-btn:nth-child(2){background:#DAD9DE;}
.flarey-theme .game-actions .cute-btn:nth-child(3){background:#CE1735;}
.flarey-theme .mascot-decoration{--theme:#CE1735;}
html[data-mode="dark"] body.flarey-theme{background:color-mix(in srgb,#24232E 30%,#191c23)!important;}

body.renjin-theme{--bg:#F4E9DC;--number-bg:#303D78;--number-ink:#fff;--score-ink:#171619;}
.renjin-theme .board{background:#303D78;box-shadow:0 5px 0 #EAB064;}
.renjin-theme .board-cell{background:#A9AEC8;}
.renjin-theme .score-card.current{background:#F4E9DC;}
.renjin-theme .score-card:not(.current){background:#A9AEC8;}
.renjin-theme .score-card:last-child{background:#EAB064;}
.renjin-theme .game-actions .cute-btn{background:#F4E9DC;color:#171619;box-shadow:0 5px 0 #EAB064;}
.renjin-theme .game-actions .cute-btn:nth-child(2){background:#A9AEC8;}
.renjin-theme .game-actions .cute-btn:nth-child(3){background:#EAB064;}
.renjin-theme .mascot-decoration{--theme:#EAB064;}
html[data-mode="dark"] body.renjin-theme{background:color-mix(in srgb,#303D78 30%,#191c23)!important;}

.avatar-option{position:relative;transition:transform .15s,border-color .15s,box-shadow .15s;touch-action:manipulation;}
.avatar-option:active{transform:scale(.94);}
.avatar-option.selected,html[data-mode="dark"] .avatar-option.selected{border:2px solid #2879c9!important;background:#dcecff!important;box-shadow:0 0 0 2px #2879c9!important;}
.avatar-option.selected .avatar-option-name{color:#174c83!important;font-weight:bold;}
.avatar-option.selected::after{content:"✓";position:absolute;top:5px;right:5px;width:22px;height:22px;border-radius:50%;background:#2879c9;color:white;display:grid;place-items:center;font-weight:bold;box-shadow:0 1px 4px #0004;pointer-events:none;}
@media(prefers-reduced-motion:reduce){.avatar-option{transition:none;}.avatar-option:active{transform:none;}}


#gamePage .score-card {border:1px solid rgba(0,0,0,.23); box-shadow:0 3px 0 rgba(0,0,0,.16);}
#gamePage .score-card :is(.score-label,.score-value,.score-champion-name){color:var(--card-contrast,#171619)!important;}
#gamePage .score-label{font-weight:600;}
html[data-mode="dark"] #gamePage .score-card{border:1px solid #69717e!important;}

.period-home { margin-top:14px; }
.third-home { background:linear-gradient(135deg,#fff0e4,#efd5bd);box-shadow:0 5px 0 #d5ad8b; }
.second-home { background:linear-gradient(135deg,#f5f7fa,#dfe5ed);box-shadow:0 5px 0 #c3ccd8; }
.third-home :is(.world-label,.world-score,.world-mascot,.world-caption){color:#99643e;}
.second-home :is(.world-label,.world-score,.world-mascot,.world-caption){color:#59697d;}
html[data-mode="dark"] .period-home .world-label{color:#e4eaf3;}

.champion-podium{position:relative;background:white;border:2px solid #dce9f7;border-radius:22px;padding:12px;overflow:hidden;box-shadow:0 4px 0 #dce7f3}
.podium-title{text-align:center;font-size:17px;font-weight:700;color:#527eac;margin-bottom:20px;position:relative;z-index:1}
.podium-decor{position:absolute;top:34px;left:4px;width:calc(100% - 8px);height:45%;pointer-events:none}
.podium-grid{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.champion-podium .world-card{grid-column:span 2;aspect-ratio:1;min-width:0;margin:0;padding:5px;border-radius:14px;box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;container-type:inline-size}
.champion-podium .all-home{grid-column:2 / span 2;overflow:visible}
.champion-podium .all-home::before{content:'';position:absolute;top:-13px;left:calc(50% - 18px);width:36px;height:17px;background:#eac66d;clip-path:polygon(0 15%,25% 48%,50% 0,75% 48%,100% 15%,88% 100%,12% 100%)}
.champion-podium .world-card::after{display:none}
.champion-podium .world-label{font-size:clamp(10px,9cqw,15px);letter-spacing:0;gap:3px;white-space:nowrap}
.champion-podium .world-label svg{width:13px;height:13px}
.champion-podium .world-content{position:relative;display:flex;flex-direction:column;gap:2px;margin:0;width:100%}
.champion-podium .world-mascot-photo{order:-1;width:39%;aspect-ratio:1;background:#ffffff80;border-radius:10px}
.champion-podium .world-mascot-photo .photo{width:100%;height:100%;border:2px solid white;border-radius:10px}
.champion-podium .world-avatar{position:absolute;top:0;left:59%;width:22%;aspect-ratio:1;z-index:1;transform:translateY(85%)}
.champion-podium .world-avatar .photo{width:100%;height:100%;border:2px solid white}
.champion-podium .world-details{width:100%;text-align:center}
.champion-podium .world-name,.champion-podium .world-mascot{font-size:clamp(9px,8cqw,13px);margin:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.champion-podium .world-score{font-size:clamp(16px,16cqw,27px);line-height:1.1;margin:1px 0}
.champion-podium .world-caption{font-size:clamp(7px,6cqw,10px);margin:0;text-align:center;line-height:1.1;max-width:100%;overflow-wrap:anywhere}
html[data-mode="dark"] .champion-podium{background:#303641;border-color:#46505d;box-shadow:none}html[data-mode="dark"] .podium-title{color:#e4eaf3}html[data-mode="dark"] .champion-podium .all-home{background:#55482d!important}html[data-mode="dark"] .champion-podium .second-home{background:#414b59!important}html[data-mode="dark"] .champion-podium .third-home{background:#654936!important}
.podium-star{animation:podiumTwinkle 3s ease-in-out infinite alternate}.podium-star:nth-child(even){animation-delay:1s}@keyframes podiumTwinkle{to{opacity:.35}}@media(prefers-reduced-motion:reduce){.podium-star{animation:none}}

#homePage { animation:none; overflow-anchor:none; }
#mascotGrid { overflow-anchor:none; }

/* Keep background stationary while a dialog is open. */
html.modal-locked { overflow:hidden; overscroll-behavior:none; }
body.modal-locked { position:fixed; width:100%; overflow:hidden; }
.modal { overscroll-behavior:none; }
.modal-card { overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; }

/* Prevent double-tap zoom on navigation and ranking tabs. */
.bottom-nav, .bottom-nav *, .filter-chip, .filter-chip * {
  touch-action: manipulation;
}


#messageModal { isolation:isolate; }
#messageModal .modal-card { position:relative; z-index:2; text-align:center; border-color:var(--theme); }
#messageDecoration { width:min(100%,280px); height:auto; margin:0 auto 14px; position:relative; }
#messageDecoration .win-photo { display:block; width:100%; aspect-ratio:1; object-fit:contain; border-radius:22px; background:color-mix(in srgb,var(--theme) 25%,white); animation:winPhotoIn .55s cubic-bezier(.2,.8,.3,1.2) both; }
#messageDecoration .win-number { position:absolute; bottom:8px; right:8px; padding:5px 14px; border-radius:12px; background:#243447; color:white; font-size:24px; font-weight:bold; }
.win-heart-rain { position:absolute; inset:0; overflow:hidden; pointer-events:none; z-index:3; }
.win-heart-rain svg { position:absolute; top:-40px; animation:winHeartFall var(--fall) linear var(--delay) both; filter:drop-shadow(0 1px 2px #0002); }
@keyframes winHeartFall { 0%{transform:translate3d(0,-30px,0) rotate(-20deg);opacity:0} 10%{opacity:.95} 85%{opacity:.9} 100%{transform:translate3d(var(--drift),110dvh,0) rotate(65deg);opacity:0} }
@keyframes winPhotoIn { from{transform:scale(.65);opacity:0} to{transform:scale(1);opacity:1} }
@media(prefers-reduced-motion:reduce){.win-heart-rain{display:none} #messageDecoration .win-photo{animation:none}}


#messageModal:not(.hidden){padding:0;align-items:stretch;justify-content:center;background:color-mix(in srgb,var(--theme) 35%,white);}
#messageModal .modal-card{width:100%;max-width:none;height:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;padding: max(12px,env(safe-area-inset-top)) 2.5vw max(16px,env(safe-area-inset-bottom));gap:8px;overflow:auto;}
#messageDecoration{width:min(95vw,65dvh);margin:0 auto;height:auto;flex-shrink:0;}
#messageDecoration .win-photo{width:100%;max-height:65dvh;object-fit:contain;background:transparent;border-radius:12px;}
#messageModal .primary-btn{max-width:420px;flex-shrink:0} #messageModal .modal-title{font-size:clamp(24px,6vw,36px)}
html[data-mode="dark"] #messageModal:not(.record-mode){background:color-mix(in srgb,var(--theme) 25%,#20252d)}
#personalModal:not(.hidden){display:flex;align-items:center;justify-content:center;padding:14px;background:#17203299;isolation:isolate;overflow:auto}
#personalModal .record-card{position:relative;z-index:1;width:min(100%,440px);max-height:100%;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px;border-radius:22px;background:#fff9ed;color:#806638;text-align:center;box-shadow:0 15px 55px #0003;--record-gold:#a67b32;--record-muted:#91816e}
html[data-mode="dark"] #personalModal .record-card{background:#30303a;color:#f1e5cf;--record-gold:#f2d38e;--record-muted:#c7bdaf}
#personalModal .record-eyebrow{width:100%;color:var(--record-gold);font-weight:800;letter-spacing:3px;font-size:15px}
#personalModal .record-eyebrow svg{display:block;width:100%;height:76px;margin-bottom:8px}
#personalModal .record-title{font-size:clamp(25px,7vw,36px);font-weight:800;color:var(--record-gold);margin:8px 0 0}
#personalModal .record-text{font-size:15px;line-height:1.6;overflow-wrap:anywhere}
#personalModal .record-photo{display:block;width:min(48vw,180px,24dvh);aspect-ratio:1;object-fit:cover;border-radius:18px}
#personalModal .record-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:100%;gap:12px;text-align:center}
#personalModal .record-caption{font-size:13px;color:var(--record-muted)}
#personalModal .record-count{font-size:clamp(22px,6vw,34px);font-weight:800;color:var(--record-gold);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#personalModal .record-old{color:var(--record-muted)}
#personalModal .record-gain{font-weight:700;color:var(--record-gold)}
#personalModal .record-button{border:0;border-radius:30px;padding:11px 36px;background:#b58a39;color:white;font:inherit;font-weight:700;margin-top:5px;cursor:pointer}
#personalModal .record-eyebrow svg g{transform-box:fill-box;transform-origin:center;animation:personalBurst 1.2s ease-out both;animation-iteration-count:4}
@keyframes personalBurst{0%{transform:scale(.15);opacity:0}35%{transform:scale(1);opacity:1}80%{opacity:.85}100%{transform:scale(1.18);opacity:0}}
@media(prefers-reduced-motion:reduce){#personalModal .record-eyebrow svg g{animation:none}}


/* =====================================================
   ROOM BATTLE — isolated styles; does not alter solo game
===================================================== */
.tb-home-card{display:block;width:100%;margin:18px 0 10px;padding:15px 16px;border:2px solid #fff;border-radius:21px;background:linear-gradient(115deg,#e4f1ff,#f7eaf5,#fff1d7);box-shadow:0 4px 0 #dce7f3;text-align:left;color:#527eac}
.tb-home-card .tb-home-row{display:flex;align-items:center;gap:12px}
.tb-home-card .tb-home-icon{width:48px;height:48px;display:grid;place-items:center;flex:0 0 48px;border-radius:15px;background:#ffffffc9;color:#648bb5}
.tb-home-card .tb-home-title{font-size:18px;font-weight:900;letter-spacing:.5px}
.tb-home-card .tb-home-sub{font-size:11px;color:#7188a4;margin-top:3px}
.tb-home-card .tb-home-arrow{margin-left:auto;font-size:24px;color:#91a9c5}
.tb-home-how{background:#fff;border:1px solid #e5edf6;border-radius:16px;padding:12px 14px;margin:0 0 18px;color:#71839a;font-size:12px;line-height:1.8}
.tb-home-how b{color:#527eac}
.tb-gate{position:fixed;inset:0;z-index:100050;background:#23384fb8;display:none;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(5px)}
.tb-gate.open{display:flex}
.tb-gate-card{width:min(100%,360px);background:#fff;border:3px solid #fff;border-radius:24px;padding:22px;box-shadow:0 12px 35px #20364c55;text-align:center;color:#425c78}
.tb-gate-mark{width:62px;height:62px;border-radius:20px;margin:0 auto 12px;background:linear-gradient(135deg,#dceeff,#f7e6f0);display:grid;place-items:center;color:#648bb5}
.tb-gate-title{font-size:20px;font-weight:900;color:#527eac}
.tb-gate-copy{font-size:12px;color:#91a2b7;margin:6px 0 16px}
.tb-gate-input{width:100%;height:48px;border:2px solid #dce8f5;border-radius:13px;text-align:center;letter-spacing:9px;font-size:22px;font-weight:800;color:#527eac;background:#f8fbff;outline:none}
.tb-gate-input:focus{border-color:#91bce9}
.tb-gate-error{min-height:20px;color:#c66b79;font-size:11px;margin:7px 0}
.tb-gate-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.tb-gate-actions button{border-radius:12px;padding:12px;font-weight:800}
.tb-gate-cancel{background:#eef3f8;color:#71839a}
.tb-gate-submit{background:#82b1e4;color:white;box-shadow:0 3px 0 #719dcb}
#teamPage{padding-top:5px}
.tb-shell{max-width:560px;margin:0 auto;color:#354b65}
.tb-screen{display:none;animation:tbIn .16s ease}
.tb-screen.active{display:block}
@keyframes tbIn{from{opacity:.65;transform:translateY(3px)}to{opacity:1;transform:none}}
.tb-top{display:flex;align-items:center;gap:11px;margin:5px 0 17px}
.tb-grow{flex:1;min-width:0}
.tb-eyebrow{font-size:10px;letter-spacing:1.4px;color:#91afd0;font-weight:800}
.tb-title{font-size:25px;line-height:1.2;font-weight:900;color:#527eac;overflow-wrap:anywhere}
.tb-subtitle{font-size:11px;color:#91a2b7;margin-top:3px}
.tb-back{width:40px;height:40px;flex:0 0 40px;border-radius:13px;background:#fff;color:#527eac;font-size:25px;box-shadow:0 3px 0 #dce7f3}
.tb-primary{width:100%;padding:13px 15px;border-radius:14px;background:#82b1e4;color:#fff;font-weight:850;box-shadow:0 4px 0 #719dcb}
.tb-muted{color:#91a2b7}
.tb-small{font-size:11px}
.tb-section{font-size:18px;font-weight:850;margin:20px 0 11px;color:#527eac}
.tb-countdown{padding:16px;background:linear-gradient(140deg,#fff8e5,#ffe9bb);border:3px solid #fff;border-radius:21px;text-align:center;box-shadow:0 5px 0 #e6d7af;margin-bottom:20px}
.tb-clock{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:12px 0}
.tb-clock>div{background:#ffffffc9;border-radius:12px;padding:8px 2px}
.tb-clock strong{display:block;font-size:24px;color:#987a43;font-variant-numeric:tabular-nums}
.tb-clock small{font-size:10px;color:#aa9468}
.tb-team-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tb-team-card{background:#fff;border:2px solid #fff;border-radius:18px;padding:7px;text-align:left;box-shadow:0 4px 0 #dce7f3;min-width:0}
.tb-team-card img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}
.tb-team-card b{display:block;padding:9px 4px 2px;color:#527eac}
.tb-team-card small{display:block;padding:0 4px 6px;color:#91a2b7;font-size:11px}
.tb-mvp{display:flex;align-items:center;gap:13px;padding:15px;border:3px solid #fff;border-radius:21px;background:linear-gradient(125deg,#fff0cf,#f7e6ef,#e1efff);box-shadow:0 5px 0 #dce7f3;min-height:112px;margin-bottom:13px}
.tb-crown{width:61px;height:61px;flex:0 0 61px;border-radius:19px;background:#ffffffc9;display:grid;place-items:center;color:#b38b42}
.tb-mvp-name{font-size:19px;font-weight:900;color:#527eac;overflow-wrap:anywhere}
.tb-mvp-score{font-size:24px;font-weight:900;color:#a17d38}
.tb-total{padding:13px 15px;border-radius:16px;background:#fff4d8;color:#987a43;margin:0 0 13px}
.tb-total strong{font-size:27px;display:block;font-variant-numeric:tabular-nums}
.tb-members{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.tb-member{background:#fff;border:2px solid #fff;border-radius:14px;padding:5px;text-align:center;box-shadow:0 3px 0 #dce7f3;min-width:0}
.tb-member:active{transform:translateY(2px)}
.tb-member img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}
.tb-member b{display:block;font-size:11px;margin-top:6px;overflow-wrap:anywhere;color:#527eac}
.tb-mission{background:#fff0f6;border:1px solid #f4dfeb;padding:14px;border-radius:17px;margin-top:19px}
.tb-mission-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:12px 0}
.tb-mission-item{padding:8px 2px;text-align:center;background:#fff;border-radius:10px;font-size:10px;color:#8a9ab0}
.tb-mission-item.done{background:#e6f2e4;color:#668b65}
.tb-progress{height:8px;background:#ead6e1;border-radius:20px;overflow:hidden}
.tb-progress>div{height:100%;background:#d98db6;transition:width .2s}
.tb-joker{display:flex;align-items:center;gap:11px;background:#fff;padding:9px;border-radius:13px;margin-top:12px}
.tb-joker img{width:65px;height:65px;object-fit:cover;border-radius:11px}
.tb-joker-button{margin-top:11px;background:#d98db6;box-shadow:0 4px 0 #bd83a4}
.tb-game-head{display:flex;align-items:center;gap:10px;padding:10px;margin:3px 0 14px;background:linear-gradient(120deg,#ffffffdf,#ffffffb8);border:2px solid #fff;border-radius:20px;box-shadow:0 4px 0 #dce7f3}
.tb-game-cover{width:124px;height:82px;flex:0 0 124px;object-fit:cover;border:3px solid #fff;border-radius:14px}
.tb-game-name{font-size:18px;font-weight:900;line-height:1.25;color:#405773;overflow-wrap:anywhere}
.tb-charm{width:61px;flex:0 0 61px}
.tb-charm svg{width:100%;height:auto;overflow:visible}
.tb-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:13px}
.tb-stat{padding:11px 3px;border-radius:13px;text-align:center;min-width:0}
.tb-stat:nth-child(1){background:color-mix(in srgb,var(--tb-c1) 25%,white);color:#405773}
.tb-stat:nth-child(2){background:color-mix(in srgb,var(--tb-c2) 26%,white);color:#66543d}
.tb-stat:nth-child(3){background:linear-gradient(120deg,color-mix(in srgb,var(--tb-c3) 27%,white),color-mix(in srgb,var(--tb-c4) 27%,white));color:#5b5570}
.tb-stat small{display:block;font-size:10px;font-weight:750;line-height:1.4}
.tb-stat strong{display:block;font-size:21px;font-weight:900;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.tb-board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;padding:9px;margin-top:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--tb-c1) 66%,white),color-mix(in srgb,var(--tb-c2) 66%,white),color-mix(in srgb,var(--tb-c3) 66%,white),color-mix(in srgb,var(--tb-c4) 66%,white));border:3px solid #fff;border-radius:20px;touch-action:none;user-select:none}
.tb-tile{aspect-ratio:1;position:relative;background:#ffffff60;border-radius:10px;overflow:hidden}
.tb-tile.filled{background:#fff;border:2px solid #ffffffd9}
.tb-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tb-tile span{position:absolute;right:3px;bottom:3px;background:#ffffffed;padding:2px 5px;border-radius:5px;font-size:10px;font-weight:900;color:#52677e}
.tb-actions{padding-top:57px;padding-bottom:8px;margin:20px 0 10px}
.tb-actions .cute-btn{min-width:0}
.tb-instructions{margin:8px 0 16px;padding:12px 14px;background:#ffffffc9;border:1px solid #e2ebf5;border-radius:15px;text-align:center;color:#8396ad;font-size:12px;line-height:1.8}
.tb-gameover{display:none;margin-top:13px;padding:15px;background:#fff;border:2px solid #fff;border-radius:16px;text-align:center;box-shadow:0 3px 0 #dce7f3}
.tb-ranking{display:flex;align-items:center;gap:11px;padding:11px;background:#fff;border-radius:15px;margin-bottom:10px;box-shadow:0 3px 0 #dce7f3}
.tb-ranking.first{background:#fff6df}
.tb-ranking img{width:58px;height:58px;border-radius:11px;object-fit:cover}
.tb-ranking .info{flex:1;min-width:0}
.tb-ranking .score{font-size:18px;font-weight:900;color:#527eac;font-variant-numeric:tabular-nums}
.tb-bar{height:7px;background:#e8eff7;border-radius:20px;margin-top:6px;overflow:hidden}
.tb-bar>div{height:100%;background:#91bce9}
.tb-player-note{display:flex;align-items:center;gap:12px;padding:14px;margin:8px 0 15px;background:linear-gradient(120deg,#fff7e7,#f5eaf6,#e9f3ff);border:2px solid white;border-radius:18px;color:#6d6380}
.tb-player-note svg{width:42px;height:42px;flex:0 0 42px}
.tb-player-row{display:flex;align-items:center;gap:11px;padding:11px;margin-bottom:9px;border-radius:16px;background:#fff;border:2px solid #fff;box-shadow:0 3px 0 #dce7f3}
.tb-player-row.first{background:linear-gradient(110deg,#fff7df,#fff,#f8edf6);border-color:#fff1c9}
.tb-player-rank{width:27px;text-align:center;font-size:18px;font-weight:900;color:#91a2b7}
.tb-player-avatar{width:49px;height:49px;border-radius:13px;object-fit:cover;background:#edf3f9}
.tb-player-info{flex:1;min-width:0}
.tb-player-info b{display:block;font-size:13px;color:#526b86;overflow-wrap:anywhere}
.tb-player-info small{display:block;font-size:10px;color:#9aabc0;margin-top:3px}
.tb-mvp-tag{display:inline-block;margin-top:4px;padding:3px 7px;border-radius:99px;background:#fff0c9;color:#9a7a39;font-size:9px;font-weight:900}
.tb-player-score{font-size:18px;font-weight:900;color:#648bb5;font-variant-numeric:tabular-nums}
.tb-empty{padding:25px 12px;background:#fff;border-radius:16px;text-align:center;color:#91a2b7;font-size:12px;line-height:1.8}
.tb-toast{position:fixed;z-index:100060;left:50%;bottom:85px;transform:translateX(-50%);max-width:90%;padding:11px 15px;border-radius:12px;background:#354b65;color:#fff;font-size:12px;text-align:center;display:none;box-shadow:0 5px 18px #20364c33}
html[data-mode="dark"] #teamPage .tb-mvp,html[data-mode="dark"] #teamPage .tb-game-head,html[data-mode="dark"] #teamPage .tb-team-card,html[data-mode="dark"] #teamPage .tb-member,html[data-mode="dark"] #teamPage .tb-ranking,html[data-mode="dark"] #teamPage .tb-player-row,html[data-mode="dark"] #teamPage .tb-instructions,html[data-mode="dark"] #teamPage .tb-mvp-list{background:#303641;color:#e4eaf3;border-color:#46505d;box-shadow:none}
html[data-mode="dark"] #teamPage .tb-title,html[data-mode="dark"] #teamPage .tb-member b{color:#dce8f6}
@media(max-width:370px){.tb-members{gap:5px}.tb-member b{font-size:10px}.tb-stat strong{font-size:18px}.tb-game-cover{width:108px;height:74px;flex-basis:108px}.tb-charm{width:48px;flex-basis:48px}}

</style>
<style>
#finishedReportModal{padding:12px;z-index:110;background:#17283b88}#finishedReportModal .report-sheet{width:min(100%,480px);max-width:480px;max-height:94dvh;padding:12px;border:0;border-radius:18px;background:#f5f7fa;overscroll-behavior:contain}#reportPreview canvas{display:block;width:100%;height:auto;box-shadow:0 3px 14px #20334b20}#reportLoading{text-align:center;padding:25px 8px}#finishedReportModal .report-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#finishedReportModal button{font:inherit;font-weight:700;border:0;border-radius:12px;padding:12px 8px;background:#e5edf5;color:#344b69;touch-action:manipulation}#finishedReportModal #shareScoreBtn{grid-column:1/-1;background:var(--theme);color:#17283b}#finishedReportModal button:disabled{opacity:.5}html[data-mode="dark"] #finishedReportModal .report-sheet{background:#303641!important}
</style>
<style>
/* Mobile width correction */
html, body { width:100%; max-width:100%; overflow-x:clip; }
#app { width:100%; max-width:520px; min-width:0; margin:0 auto; box-sizing:border-box; }
.page { width:100%; min-width:0; }
#homePage .header { width:100%; min-width:0; gap:8px; }
#homePage .header > div:first-child { flex:1; min-width:0; }
#homePage .brand-title { font-size:clamp(18px,5vw,28px); line-height:1.2; white-space:normal; overflow-wrap:normal; letter-spacing:-.5px; }
#homePage .header-tools { flex-shrink:0; gap:5px; }
#homePage .language-button { width:25px; height:28px; }
#homePage .dark-toggle { width:32px; height:32px; }
#homePage .avatar-button { width:38px; height:38px; }
.champion-podium, .search-box, .mascot-grid { width:100%; min-width:0; max-width:100%; }
.search-box input { flex:1; min-width:0; }
.bottom-nav, .nav-button, .filter-chip { touch-action:manipulation; }
@media(max-width:380px) {
  #homePage .brand-title { font-size:18px; }
  #homePage .header-tools { gap:4px; }
  #homePage .language-button { width:23px; }
  #homePage .avatar-button { width:34px; height:34px; }
}
</style>

<style id="team-battle-v8-fixes">
/* V8: stable, aligned Room Battle controls */
#teamPage .tb-actions{
  display:grid!important;
  grid-template-columns:repeat(3,minmax(0,1fr))!important;
  align-items:stretch!important;
  gap:9px!important;
  padding:8px 0 8px!important;
  margin:10px 0 8px!important;
}
#teamPage .tb-actions .cute-btn{
  box-sizing:border-box!important;
  width:100%!important;
  min-width:0!important;
  height:94px!important;
  min-height:94px!important;
  padding:5px 4px 7px!important;
  display:grid!important;
  grid-template-rows:54px 22px 12px!important;
  justify-items:center!important;
  align-items:center!important;
  align-content:center!important;
  gap:0!important;
  overflow:hidden!important;
  border-radius:18px!important;
}
#teamPage .tb-actions .cute-btn .mascot-decoration{
  position:relative!important;
  inset:auto!important;
  width:100%!important;
  height:54px!important;
  min-height:54px!important;
  display:flex!important;
  align-items:center!important;
  justify-content:center!important;
  overflow:visible!important;
  margin:0!important;
}
#teamPage .tb-actions .cute-btn .mascot-decoration svg{
  display:block!important;
  width:auto!important;
  height:49px!important;
  max-width:90%!important;
  margin:0 auto!important;
  transform:none!important;
  animation:none!important;
}
#teamPage .tb-actions .cute-btn span{
  position:static!important;
  display:flex!important;
  width:100%!important;
  min-height:22px!important;
  align-items:center!important;
  justify-content:center!important;
  padding:0!important;
  margin:0!important;
  transform:none!important;
  line-height:1.1!important;
  font-size:clamp(10px,2.7vw,12px)!important;
  font-weight:850!important;
  text-align:center!important;
  white-space:normal!important;
  overflow-wrap:anywhere!important;
}
#teamPage .tb-actions .cute-btn .tb-undo-count{
  display:block!important;
  min-height:12px!important;
  font-size:8px!important;
  line-height:1!important;
  font-weight:700!important;
  opacity:.72!important;
  text-align:center!important;
}
#teamPage .tb-actions .cute-btn:not(#tbUndoBtn) .mascot-decoration{grid-row:1}
#teamPage .tb-actions .cute-btn:not(#tbUndoBtn) span{grid-row:2 / span 2}
#teamPage .tb-actions #tbUndoBtn .mascot-decoration{grid-row:1}
#teamPage .tb-actions #tbUndoBtn span{grid-row:2}
#teamPage .tb-actions #tbUndoBtn .tb-undo-count{grid-row:3}
#teamPage .tb-actions .cute-btn:active:not(:disabled){transform:none!important;box-shadow:inherit!important}

/* No blinking, flashing, pulsing, fading or popping when tiles spawn, move, merge or undo.
   The renderer updates existing cells in place, so unchanged photos do not reload. */
#teamPage .tb-piece,
#teamPage .tb-piece-slide,
#teamPage .tb-piece-spawn,
#teamPage .tb-piece-merge,
#teamPage .tb-piece img{
  animation:none!important;
  opacity:1!important;
  filter:none!important;
}
#teamPage .tb-piece{will-change:transform!important;backface-visibility:hidden!important}
#teamPage .tb-board,
#teamPage .tb-tile{will-change:auto!important}
#teamPage .tb-tile.filled{animation:none!important}
@media(max-width:370px){
  #teamPage .tb-actions{gap:7px!important}
  #teamPage .tb-actions .cute-btn{height:90px!important;min-height:90px!important;grid-template-rows:51px 21px 11px!important}
  #teamPage .tb-actions .cute-btn .mascot-decoration{height:51px!important;min-height:51px!important}
  #teamPage .tb-actions .cute-btn .mascot-decoration svg{height:46px!important}
  #teamPage .tb-actions .cute-btn span{font-size:10px!important}
}
</style>


<style id="team-battle-v10">
/* Compact competition countdown */
#teamPage .tb-countdown{
  padding:9px 11px!important;
  margin:7px 0 12px!important;
  border-width:2px!important;
  border-radius:16px!important;
  box-shadow:0 3px 0 #e6d7af!important;
}
#teamPage .tb-countdown>b{font-size:9px!important;letter-spacing:1px!important}
#teamPage .tb-clock{gap:5px!important;margin:6px 0 4px!important}
#teamPage .tb-clock>div{padding:4px 2px!important;border-radius:9px!important}
#teamPage .tb-clock strong{font-size:17px!important;line-height:1.1!important}
#teamPage .tb-clock small{font-size:8px!important}
#teamPage .tb-countdown .tb-small{font-size:9px!important}
#teamPage .tb-select-ranking{margin:10px 0 15px}
#teamPage .tb-select-ranking-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 8px;color:var(--tb-text,#527eac)}
#teamPage .tb-select-ranking-head b{font-size:14px;font-weight:900}
#teamPage .tb-select-ranking-head span{font-size:9px;opacity:.65}
#teamPage .tb-select-ranking-list{display:grid;gap:6px}
#teamPage .tb-select-rank-row{
  display:flex;align-items:center;gap:9px;min-width:0;
  padding:6px 9px;border:1px solid #ffffffb8;border-radius:13px;
  background:var(--tb-rank-card,#ffffffd9);box-shadow:0 2px 0 #dce7f3;
}
#teamPage .tb-select-rank-no{
  width:22px;flex:0 0 22px;text-align:center;font-size:12px;font-weight:950;color:#91a2b7;
}
#teamPage .tb-select-rank-no.first{color:#b58b43}
#teamPage .tb-select-rank-row img{
  width:43px;height:30px;flex:0 0 43px;object-fit:cover;border-radius:7px;border:1px solid #fff;
}
#teamPage .tb-select-rank-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:1px}
#teamPage .tb-select-rank-copy b{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--tb-rank-ink,#526b86)}
#teamPage .tb-select-rank-copy small{font-size:8px;color:#91a2b7}
#teamPage .tb-select-rank-row>strong{font-size:12px;font-weight:950;color:var(--tb-rank-ink,#527eac);font-variant-numeric:tabular-nums}
html[data-mode="dark"] #teamPage .tb-countdown{background:linear-gradient(140deg,#3a3c43,#4b4140)!important;border-color:#62636b!important;box-shadow:0 3px 0 #252831!important}
html[data-mode="dark"] #teamPage .tb-countdown b,
html[data-mode="dark"] #teamPage .tb-countdown .tb-small{color:#f0dfb4!important}
html[data-mode="dark"] #teamPage .tb-clock>div{background:#ffffff12!important}
html[data-mode="dark"] #teamPage .tb-clock strong{color:#f4dfad!important}
html[data-mode="dark"] #teamPage .tb-select-rank-row{background:#303641!important;border-color:#46505d!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-select-rank-copy b,
html[data-mode="dark"] #teamPage .tb-select-rank-row>strong{color:#e4eaf3!important}

/* Smooth 2048 movement: slide tiles only. No blink, flash, pop or fade. */
#teamPage #tbGameScreen #tbBoard{
  position:relative!important;
  display:grid!important;
  grid-template-columns:repeat(4,minmax(0,1fr))!important;
  gap:7px!important;
}
#teamPage #tbGameScreen #tbBoard>.tb-tile{
  display:block!important;
  width:auto!important;height:auto!important;
  aspect-ratio:1!important;
  position:relative!important;
  z-index:0!important;
  border:0!important;
  background:#ffffff60!important;
}
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer{
  position:absolute!important;inset:9px!important;
  z-index:2!important;pointer-events:none!important;
}
#teamPage #tbGameScreen #tbBoard .tb-piece{
  position:absolute!important;left:0!important;top:0!important;
  display:block!important;overflow:hidden!important;
  border:2px solid #ffffffed!important;border-radius:11px!important;
  background:#fff!important;
  transform-origin:top left!important;
  transition:transform 145ms cubic-bezier(.2,.75,.25,1)!important;
  animation:none!important;opacity:1!important;filter:none!important;
  will-change:transform!important;
}
#teamPage #tbGameScreen #tbBoard .tb-piece img{
  position:absolute!important;inset:0!important;
  width:100%!important;height:100%!important;object-fit:cover!important;
  transition:none!important;animation:none!important;opacity:1!important;
}
#teamPage #tbGameScreen #tbBoard .tb-piece span{
  position:absolute!important;right:3px!important;bottom:3px!important;
  z-index:2!important;background:#ffffffed!important;padding:2px 5px!important;
  border-radius:5px!important;font-size:10px!important;font-weight:900!important;color:#52677e!important;
  transition:none!important;animation:none!important;
}
#teamPage #tbGameScreen #tbBoard .tb-piece *{
  animation:none!important;transition:none!important;opacity:1!important;filter:none!important;
}
@media(prefers-reduced-motion:reduce){
  #teamPage #tbGameScreen #tbBoard .tb-piece{transition:none!important}
}
</style>


<style id="team-battle-v12">
/* TOP THREE above the countdown, compact like the solo score cards */
#teamPage .tb-select-ranking{margin:0 0 9px!important}
#teamPage .tb-select-ranking-head{margin:0 2px 6px!important}
#teamPage .tb-select-ranking-list{
  display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
  gap:7px!important;
}
#teamPage .tb-select-rank-card{
  min-width:0;padding:7px 6px 8px;border:2px solid #fff;border-radius:13px;
  background:linear-gradient(145deg,#edf5ff,#fff1e9);
  box-shadow:0 3px 0 #dce7f3;text-align:center;position:relative;
}
#teamPage .tb-select-rank-card.rank-1{background:linear-gradient(145deg,#fff1ca,#fff9e8);border-color:#fff8e8}
#teamPage .tb-select-rank-card.rank-2{background:linear-gradient(145deg,#e9f1fa,#f7f9fc)}
#teamPage .tb-select-rank-card.rank-3{background:linear-gradient(145deg,#f8e9e5,#fff5f0)}
#teamPage .tb-select-rank-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:5px}
#teamPage .tb-select-rank-top b{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;background:#fff;color:#8b9db2;font-size:11px}
#teamPage .tb-select-rank-card.rank-1 .tb-select-rank-top b{color:#a77a2e}
#teamPage .tb-select-rank-top span{font-size:7px;letter-spacing:.5px;font-weight:900;color:#8c9bb0}
#teamPage .tb-select-rank-card img{width:100%;height:auto;aspect-ratio:1.45;object-fit:cover;border-radius:8px;border:1px solid #ffffff;margin-bottom:5px}
#teamPage .tb-select-rank-card strong{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:10px;color:#526b86}
#teamPage .tb-select-rank-card small{display:block;font-size:9px;font-weight:850;color:#8b9bb0;font-variant-numeric:tabular-nums;margin-top:2px}
#teamPage .tb-countdown{margin-top:0!important;padding:8px 10px!important}
#teamPage .tb-clock{margin:5px 0!important}
#teamPage .tb-clock>div{padding:3px 2px!important}
#teamPage .tb-clock strong{font-size:16px!important}

/* The home Room Battle banner always shows the current leader's game-cover. */
.tb-home-card .tb-home-leader-cover{
  position:relative;overflow:hidden;border:2px solid #fff!important;
  box-shadow:0 2px 7px #536d8b26;
}
.tb-home-card .tb-home-leader-cover img{
  display:block;width:100%;height:100%;object-fit:cover;border-radius:12px;
}
.tb-home-card .tb-home-leader-cover>b{
  position:absolute;right:-3px;top:-3px;width:19px;height:19px;border-radius:50%;
  display:grid;place-items:center;background:#f4d27e;color:#755b2d;
  border:2px solid #fff;font-size:10px;font-weight:950;
}

/* Override legacy transform:none !important which froze every Room Battle tile. */
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece{
  transform:translate3d(var(--tb-tile-x,0px),var(--tb-tile-y,0px),0)!important;
  transition:transform 145ms cubic-bezier(.2,.75,.25,1)!important;
}
#teamPage #tbGameScreen #tbBoard{
  position:relative!important;touch-action:none!important;
  -webkit-user-select:none!important;user-select:none!important;
  overscroll-behavior:contain!important;
}
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer{
  position:absolute!important;inset:9px!important;display:block!important;
  pointer-events:none!important;
}
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece{
  left:0!important;top:0!important;will-change:transform!important;
}
@media(prefers-reduced-motion:reduce){
  #teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece{
    transition:none!important;
  }
}
html[data-mode="dark"] #teamPage .tb-select-rank-card{background:#303744!important;border-color:#46505d!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-select-rank-card strong{color:#e5ebf4!important}
html[data-mode="dark"] #teamPage .tb-select-rank-card small,
html[data-mode="dark"] #teamPage .tb-select-rank-top span{color:#aab7c8!important}
html[data-mode="dark"] #teamPage .tb-select-rank-top b{background:#4b5564!important;color:#f1d89d!important}
</style>


<style id="room-battle-v13-styles">
#teamPage .tb-select-ranking-list{display:block!important}
#teamPage .tb-podium{display:flex;flex-direction:column;gap:10px;width:100%}
#teamPage .tb-podium-first-wrap{display:flex;justify-content:center}
#teamPage .tb-podium-card{appearance:none;width:100%;min-width:0;border:2px solid #fff;border-radius:20px;background:linear-gradient(145deg,#fff9e8,#ffffff 58%,#edf5ff);box-shadow:0 5px 0 #e5eaf0;padding:12px 14px;display:flex;flex-direction:column;align-items:center;gap:5px;color:#526b86;font:inherit;text-align:center}
#teamPage .tb-podium-card.rank-1{max-width:100%;padding:13px 16px 15px;border:3px solid #f0d18a;background:linear-gradient(145deg,#fff0c2,#fffdf5 60%,#f7e9c9);box-shadow:0 6px 0 #e9d6ac,0 10px 25px #c8a45b22}
#teamPage .tb-podium-award{display:flex;align-items:center;justify-content:center;gap:8px;font-size:10px;letter-spacing:1.1px;font-weight:950;color:#9b793c}
#teamPage .tb-podium-award svg{width:28px;height:28px;flex:0 0 28px}
#teamPage .rank-1 .tb-podium-award svg{width:42px;height:42px;flex-basis:42px}
#teamPage .tb-podium-cover{width:100%;height:104px;object-fit:cover;border-radius:13px;border:2px solid #fff;box-shadow:0 3px 9px #50627c20}
#teamPage .rank-1 .tb-podium-cover{height:clamp(125px,31vw,175px);border-radius:15px}
#teamPage .tb-podium-room{font-size:16px;font-weight:950;color:#465f7b}
#teamPage .rank-1 .tb-podium-room{font-size:21px}
#teamPage .tb-podium-score{font-size:19px;font-weight:950;color:#9b793c;font-variant-numeric:tabular-nums}
#teamPage .rank-1 .tb-podium-score{font-size:27px}
#teamPage .tb-podium-reward{display:inline-flex;align-items:center;justify-content:center;padding:4px 11px;border-radius:99px;background:#fff0c8;color:#9b793c;font-size:10px;font-weight:900}
#teamPage .tb-podium-lower{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#teamPage .tb-podium-card.rank-2{background:linear-gradient(145deg,#e9f0f7,#fff);border-color:#dce5ee}
#teamPage .tb-podium-card.rank-3{background:linear-gradient(145deg,#f8e8df,#fff);border-color:#f0d8ca}
#teamPage .tb-podium-card.rank-2 .tb-podium-score{color:#778da4}
#teamPage .tb-podium-card.rank-3 .tb-podium-score{color:#b47a55}
#teamPage .tb-podium-card.rank-2 .tb-podium-reward{background:#e4edf5;color:#72869d}
#teamPage .tb-podium-card.rank-3 .tb-podium-reward{background:#f7e5d9;color:#a56d4b}
#teamPage .tb-podium-card:focus-visible{outline:3px solid #8cbbe4;outline-offset:3px}
html[data-mode="dark"] #teamPage .tb-podium-card{background:linear-gradient(145deg,#353b46,#2c333d)!important;border-color:#4a5665!important;box-shadow:none!important;color:#edf2f8}
html[data-mode="dark"] #teamPage .tb-podium-room{color:#edf2f8}
html[data-mode="dark"] #teamPage .tb-podium-score{color:#f2d58e}
html[data-mode="dark"] #teamPage .tb-podium-reward{background:#4b4435;color:#f1d48d}
#teamPage .tb-special-modal{display:none;position:fixed;inset:0;z-index:120000;background:#172334c9;align-items:center;justify-content:center;padding:16px;overflow:auto}
#teamPage .tb-special-modal.open{display:flex}
#teamPage #tbFireworksCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#teamPage .tb-special-card{position:relative;z-index:1;width:min(100%,390px);padding:25px 20px 20px;border-radius:26px;border:2px solid #fff;background:linear-gradient(145deg,#fff9e9,#ffffff 52%,#f1f5ff);box-shadow:0 18px 55px #0004;text-align:center;color:#526b86}
#teamPage .tb-special-award{width:86px;height:86px;margin:0 auto 8px}
#teamPage .tb-special-award svg{width:100%;height:100%;filter:drop-shadow(0 4px 3px #b58b4344)}
#teamPage .tb-special-kicker{font-size:11px;font-weight:950;letter-spacing:2px;color:#a17d38}
#teamPage .tb-special-card h2{margin:7px 0;font-size:25px;color:#425b77}
#teamPage .tb-special-card p{margin:5px 0 10px;font-size:14px}
#teamPage .tb-special-score{font-size:22px;font-weight:950;color:#a17d38;margin-bottom:16px}
#teamPage .tb-special-card .tb-primary{width:100%}
#teamPage .tb-special-secondary{display:block;width:100%;margin-top:9px;padding:11px;border:0;border-radius:13px;background:#edf2f7;color:#657990;font:inherit;font-weight:850}
#teamPage .tb-report-modal{z-index:120010}
#teamPage .tb-report-sheet{position:relative;z-index:1;width:min(100%,500px);max-height:94dvh;overflow:auto;padding:12px;border-radius:20px;background:#f5f7fa;box-shadow:0 18px 55px #0004}
#teamPage .tb-report-heading{display:flex;align-items:center;justify-content:space-between;padding:4px 4px 10px;color:#425b77;font-weight:900}
#teamPage .tb-report-heading button{width:34px;height:34px;border:0;border-radius:50%;background:#e7edf4;color:#5e7188;font-size:23px}
#teamPage #tbRoomReportLoading{text-align:center;padding:22px 8px;color:#7d8fa5}
#teamPage #tbRoomReportPreview canvas{display:block;width:100%;height:auto;border-radius:8px;box-shadow:0 3px 14px #20334b20}
#teamPage .tb-report-actions{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:10px}
#teamPage .tb-report-actions button{border:0;border-radius:12px;padding:12px 16px;background:#e5edf5;color:#344b69;font:inherit;font-weight:850}
#teamPage .tb-report-actions #tbShareRoomReportBtn{background:#526f91;color:#fff}
#teamPage .tb-report-actions button:disabled{opacity:.45}
#teamPage #tbRoomReportStatus{text-align:center;font-size:11px;color:#8392a5;margin-top:5px}
html[data-mode="dark"] #teamPage .tb-special-card,html[data-mode="dark"] #teamPage .tb-report-sheet{background:#303641!important;color:#e4eaf3!important}
html[data-mode="dark"] #teamPage .tb-special-card h2,html[data-mode="dark"] #teamPage .tb-report-heading{color:#edf2f8}
html[data-mode="dark"] #teamPage .tb-special-secondary,html[data-mode="dark"] #teamPage .tb-report-actions button{background:#414b5a;color:#edf2f8}
@media(max-width:370px){
  #teamPage .tb-podium-lower{gap:7px}
  #teamPage .tb-podium-card{padding:8px}
  #teamPage .tb-podium-cover{height:86px}
  #teamPage .tb-podium-room{font-size:13px}
  #teamPage .tb-podium-score{font-size:16px}
}
</style>


<style id="room-battle-v14-solo-parity">
/* Mirror the single-player game's actual movement values. */
#teamPage #tbGameScreen #tbBoard{touch-action:none!important;-webkit-user-select:none!important;user-select:none!important;overscroll-behavior:contain!important}
#teamPage #tbGameScreen #tbBoard .tb-piece{
  transition:transform 110ms cubic-bezier(.2,.65,.3,1)!important;
  will-change:transform!important;backface-visibility:hidden!important;-webkit-backface-visibility:hidden!important;
  animation:none!important;opacity:1!important;filter:none!important;
}
#teamPage #tbGameScreen #tbBoard.tb-no-motion .tb-piece,
#teamPage #tbGameScreen #tbBoard .tb-piece.tb-no-motion{transition:none!important}
#teamPage #tbGameScreen #tbBoard .tb-piece img,
#teamPage #tbGameScreen #tbBoard .tb-piece span{animation:none!important;transition:none!important;opacity:1!important;filter:none!important}
#teamPage #tbGameScreen #tbBoard .tb-piece{transform:translate3d(var(--tb-tile-x,0px),var(--tb-tile-y,0px),0)!important}
#teamPage #tbGameScreen #tbGameOver{display:none!important}
/* Compact awards: keep the podium hierarchy without making the ranking page oversized. */
#teamPage #tbRankingScreen .tb-top{margin:3px 0 9px!important}
#teamPage #tbRankingScreen .tb-title{font-size:21px!important}
#teamPage #tbRankingScreen .tb-podium{gap:7px!important}
#teamPage #tbRankingScreen .tb-podium-card{padding:7px 9px!important;border-radius:15px!important;gap:3px!important;box-shadow:0 3px 0 #e5eaf0!important}
#teamPage #tbRankingScreen .tb-podium-card.rank-1{max-width:82%!important;padding:8px 11px 9px!important}
#teamPage #tbRankingScreen .tb-podium-award{font-size:8px!important;gap:5px!important}
#teamPage #tbRankingScreen .tb-podium-award svg{width:21px!important;height:21px!important;flex-basis:21px!important}
#teamPage #tbRankingScreen .tb-podium-card.rank-1 .tb-podium-award svg{width:29px!important;height:29px!important;flex-basis:29px!important}
#teamPage #tbRankingScreen .tb-podium-cover{height:65px!important;border-radius:9px!important}
#teamPage #tbRankingScreen .tb-podium-card.rank-1 .tb-podium-cover{height:100px!important;border-radius:11px!important}
#teamPage #tbRankingScreen .tb-podium-room{font-size:13px!important}
#teamPage #tbRankingScreen .tb-podium-card.rank-1 .tb-podium-room{font-size:16px!important}
#teamPage #tbRankingScreen .tb-podium-score{font-size:15px!important}
#teamPage #tbRankingScreen .tb-podium-card.rank-1 .tb-podium-score{font-size:20px!important}
#teamPage #tbRankingScreen .tb-podium-reward{font-size:8px!important;padding:3px 8px!important}
#teamPage #tbRankingScreen .tb-ranking-heading{margin:8px 2px 6px!important;font-size:10px!important}
#teamPage .tb-report-modal{padding:10px!important}
#teamPage .tb-report-sheet{width:min(100%,440px)!important;max-height:92dvh!important;padding:10px!important;border-radius:17px!important}
#teamPage .tb-report-heading{padding:2px 3px 8px!important;font-size:14px!important}
#teamPage #tbRoomReportPreview canvas{max-height:65dvh;object-fit:contain}
#teamPage .tb-report-actions{grid-template-columns:1fr 1fr!important;gap:7px!important;margin-top:9px!important}
#teamPage .tb-report-actions #tbShareRoomReportBtn{grid-column:1/-1!important}
#teamPage .tb-report-actions button{padding:10px 9px!important;font-size:13px!important}
#teamPage #tbReportFireworksCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
#teamPage .tb-report-sheet{z-index:2;position:relative}
#teamPage .tb-report-congrats{margin:0 0 8px;padding:9px 11px;border-radius:12px;background:linear-gradient(100deg,#fff0c9,#f8e8f1,#e8f2ff);color:#92713c;text-align:center;font-size:12px;font-weight:900}
#teamPage .tb-report-congrats[hidden]{display:none!important}
html[data-mode="dark"] #teamPage .tb-report-congrats{background:#4a4132;color:#f4d891}
@media(prefers-reduced-motion:reduce){#teamPage #tbGameScreen #tbBoard .tb-piece{transition:none!important}}
</style>


<style id="room-album-extra-images">
.collection-item.collection-extra .collection-number{font-size:12px;letter-spacing:.35px;color:#6e86a0;font-weight:850}
.collection-item.collection-extra .photo{position:relative;overflow:hidden}
.collection-item.collection-extra .photo img{object-fit:cover}
.collection-item.collection-extra:not(.locked){background:linear-gradient(145deg,#f7fbff,#fff);outline:1px solid #dce8f3}
html[data-mode="dark"] .collection-item.collection-extra:not(.locked){background:#303a48;outline-color:#526276}
html[data-mode="dark"] .collection-item.collection-extra .collection-number{color:#d5e2f0}
</style>



<style id="room-ranking-solo-style">
/* Only the room tab inside the main ranking menu: reuse solo leaderboard rows. */
#rankingPage .room-ranking-row{
  width:100%;
  min-width:0;
  border:0;
  font:inherit;
  color:inherit;
  text-align:left;
  cursor:pointer;
  box-sizing:border-box;
}
#rankingPage .room-ranking-row:active{transform:translateY(1px)}
#rankingPage .room-rank-photo{
  width:43px;
  height:43px;
  border-radius:50%;
  overflow:hidden;
}
#rankingPage .room-rank-photo img{
  width:100%;
  height:100%;
  object-fit:cover;
}
#rankingPage .room-ranking-row .rank-score{
  white-space:nowrap;
  font-variant-numeric:tabular-nums;
}
html[data-mode="dark"] #rankingPage .room-ranking-row{
  background:var(--card,#303641);
  color:var(--text,#edf2f8);
}
html[data-mode="dark"] #rankingPage .room-ranking-row.top{
  background:#4b4435;
}
</style>

<style id="joker-daily-five-style">
.tb-joker-play-status{
  margin-top:6px;
  padding:6px 9px;
  border-radius:9px;
  background:#fff4fa;
  color:#986d91;
  font-size:10px;
  line-height:1.5;
  font-weight:800;
}
html[data-mode="dark"] .tb-joker-play-status{
  background:#403344;
  color:#f0c9e6;
}
</style>


<style id="tb-maintenance-gate-style">
.tb-maintenance-gate{
  position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;
  padding:20px;background:rgba(28,24,39,.62);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);
}
.tb-maintenance-gate[hidden]{display:none!important}
.tb-maintenance-card{
  position:relative;width:min(100%,420px);padding:30px 25px 24px;border-radius:26px;
  background:linear-gradient(155deg,#fff 0%,#fff8fc 58%,#f3f6ff 100%);
  color:#493e54;text-align:center;box-shadow:0 24px 80px rgba(20,15,35,.28);
  border:1px solid rgba(255,255,255,.85);
}
.tb-maintenance-close{
  position:absolute;right:13px;top:11px;width:36px;height:36px;border:0;border-radius:50%;
  background:#f0eaf4;color:#75677e;font-size:25px;line-height:1;cursor:pointer;
}
.tb-maintenance-icon{
  width:68px;height:68px;margin:0 auto 14px;border-radius:22px;display:grid;place-items:center;
  color:#c58b50;background:linear-gradient(145deg,#fff2e8,#fff8ed);
}
.tb-maintenance-eyebrow{font-size:10px;font-weight:900;letter-spacing:.16em;color:#a08bb0}
.tb-maintenance-card h2{font-size:21px;margin:13px 0 12px;color:#493e54}
.tb-maintenance-message{font-size:14px;line-height:1.9;color:#796d83;margin:0}
.tb-maintenance-primary{
  display:block;width:100%;min-height:46px;margin-top:20px;padding:11px 16px;border:0;border-radius:13px;
  background:linear-gradient(100deg,#a77dcc,#829bd0);color:white;font-size:14px;font-weight:800;cursor:pointer;
}
.tb-maintenance-foot{font-size:11px;color:#a398ad;line-height:1.6;margin:15px 0 0}
@media(prefers-color-scheme:dark){
  .tb-maintenance-card{background:linear-gradient(155deg,#242431,#30283a);color:#f4edf8;border-color:#51445c}
  .tb-maintenance-card h2{color:#f4edf8}
  .tb-maintenance-message{color:#c0b4c9}
  .tb-maintenance-close{background:#44394e;color:#f3eafa}
  .tb-maintenance-foot{color:#a99bb5}
}

.tb-admin-access{
  margin-top:20px;padding:16px;border:1px solid #e8ddec;border-radius:17px;
  background:rgba(246,240,250,.72);text-align:left;
}
.tb-admin-heading{
  font-size:12px;font-weight:900;color:#786287;margin-bottom:9px;text-align:center;
}
.tb-admin-access input{
  display:block;width:100%;height:46px;border:1px solid #ded2e8;border-radius:12px;
  padding:0 13px;background:#fff;color:#493e54;font-size:14px;outline:none;
}
.tb-admin-access input:focus{border-color:#a77dcc;box-shadow:0 0 0 3px #a77dcc22}
.tb-admin-error{min-height:17px;margin:5px 0 0;color:#c04f72;font-size:12px;text-align:left}
.tb-admin-access .tb-maintenance-primary{margin-top:5px}
.tb-maintenance-ack{
  display:block;width:100%;min-height:42px;margin-top:10px;padding:9px 14px;
  border:1px solid #e5dce9;border-radius:12px;background:transparent;
  color:#766a80;font-size:13px;font-weight:800;cursor:pointer;
}
@media(prefers-color-scheme:dark){
  .tb-admin-access{background:#292333;border-color:#51445c}
  .tb-admin-heading{color:#d9c5e8}
  .tb-admin-access input{background:#1d1c28;color:#fff;border-color:#574866}
  .tb-maintenance-ack{border-color:#574866;color:#d4c7df}
}
</style>

</head>

<body>

<div id="app">

<!-- HOME -->

<section id="homePage" class="page active">

  <header class="header">

    <div>
      <div class="brand-small">
        BLUE KINDERGARTEN
      </div>

      <h1 class="brand-title">
        My Little Grandkid 2048
      </h1>

      <div class="brand-subtitle"
        data-i18n="school">
      </div>
    </div>

    <div class="header-tools">

      <div class="language-switch">

        <button class="language-button"
          data-language="th"
          onclick="setLanguage('th')">
          TH
        </button>

        <button class="language-button"
          data-language="en"
          onclick="setLanguage('en')">
          EN
        </button>

      </div>

      <button type="button" class="dark-toggle" onclick="toggleDarkMode()" aria-label="Dark mode" aria-pressed="false"></button>
      <button id="homeAvatar"
        class="avatar-button"
        onclick="showPage('profile')">
      </button>

    </div>

  </header>

<section class="champion-podium"><div class="podium-title" data-i18n="topGrandkid"></div><svg class="podium-decor" viewBox="0 0 340 160" aria-hidden="true" preserveAspectRatio="none"><path d="M5 4 Q170 48 335 4" fill="none" stroke="#b5cce4"/><path d="M8 7 l18 3 -11 13Z" fill="#b6d6f5"/><path d="M35 13 l18 3 -11 13Z" fill="#f5d999"/><path d="M62 18 l18 3 -11 13Z" fill="#e0c9f1"/><path d="M89 22 l18 3 -11 13Z" fill="#f3c5d3"/><path d="M116 24 l18 3 -11 13Z" fill="#b6d6f5"/><path d="M143 26 l18 3 -11 13Z" fill="#f5d999"/><path d="M170 27 l18 3 -11 13Z" fill="#e0c9f1"/><path d="M197 26 l18 3 -11 13Z" fill="#f3c5d3"/><path d="M224 24 l18 3 -11 13Z" fill="#b6d6f5"/><path d="M251 22 l18 3 -11 13Z" fill="#f5d999"/><path d="M278 18 l18 3 -11 13Z" fill="#e0c9f1"/><path d="M305 13 l18 3 -11 13Z" fill="#f3c5d3"/><g transform="translate(15 55)"><path d="M15 0H49V23Q49 42 32 42Q15 42 15 23Z" fill="#eac66d"/><path d="M15 5H4V16Q4 29 19 29M49 5H60V16Q60 29 45 29M32 42V56M18 59H46" fill="none" stroke="#d9ad4e" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(288 75) rotate(12)"><path d="M-12 8L-19 43 0 34 18 43 12 8" fill="#a6c9ef"/><circle r="23" fill="#e8d4a0" stroke="#f7eacb" stroke-width="4"/><path d="M0 -13L4 -4 14 -3 6 4 9 14 0 8 -9 14 -6 4 -14 -3 -4 -4Z" fill="#c6a052"/></g><path class="podium-star" transform="translate(20 45)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(70 45)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(20 130)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(65 145)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(270 42)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(320 44)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(270 135)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/><path class="podium-star" transform="translate(320 145)" d="M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill="#eac66d"/></svg><div class="podium-grid">  <div class="world-card all-home">

    <div class="world-label">

      <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round">

        <path d="M7 3H17V10A5 5 0 0 1 7 10Z"/>
        <path d="M7 5H3V8Q3 13 8 13"/>
        <path d="M17 5H21V8Q21 13 16 13"/>
        <path d="M12 15V21M7 21H17"/>

      </svg>

      <span data-i18n="allPodium"></span>

    </div>

    <div class="world-content">

      <div id="worldAvatar"
        class="world-avatar">
      </div>

      <div class="world-details">

        <div id="worldName"
          class="world-name">
        </div>

        <div id="worldMascot"
          class="world-mascot">
        </div>

        <div id="worldScore"
          class="world-score">
          0
        </div>

      </div>

      <div id="worldMascotPhoto"
        class="world-mascot-photo">
      </div>

    </div>

    <div class="world-caption"
      data-i18n="allPodiumCaption">
    </div>

  </div>

  <div class="world-card period-home second-home">

    <div class="world-label">

      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3H11L15 11M17 3H13L9 11"/><circle cx="12" cy="15" r="6"/></svg>

      <span data-i18n="secondPodium"></span>

    </div>

    <div class="world-content">

      <div id="secondWorldAvatar"
        class="world-avatar">
      </div>

      <div class="world-details">

        <div id="secondWorldName"
          class="world-name">
        </div>

        <div id="secondWorldMascot"
          class="world-mascot">
        </div>

        <div id="secondWorldScore"
          class="world-score">
          0
        </div>

      </div>

      <div id="secondWorldMascotPhoto"
        class="world-mascot-photo">
      </div>

    </div>



  </div>

  <div class="world-card period-home third-home">

    <div class="world-label">

      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3H11L15 11M17 3H13L9 11"/><circle cx="12" cy="15" r="6"/></svg>

      <span data-i18n="thirdPodium"></span>

    </div>

    <div class="world-content">

      <div id="thirdWorldAvatar"
        class="world-avatar">
      </div>

      <div class="world-details">

        <div id="thirdWorldName"
          class="world-name">
        </div>

        <div id="thirdWorldMascot"
          class="world-mascot">
        </div>

        <div id="thirdWorldScore"
          class="world-score">
          0
        </div>

      </div>

      <div id="thirdWorldMascotPhoto"
        class="world-mascot-photo">
      </div>

    </div>



  </div>

</div></section>

  <button type="button" class="tb-home-card" onclick="TeamBattle.openGate()" aria-label="เปิด Room Battle">
    <span class="tb-home-row">
      <span class="tb-home-icon tb-home-leader-cover"><img id="tbHomeLeaderCover" src="images/Team/8D5CB043-6BD2-45D5-85EC-53CA172F09B3.jpeg" alt="รูปปกห้องอันดับ 1"><b aria-hidden="true">1</b></span>
      <span class="tb-grow"><span class="tb-home-kicker">ROOM BATTLE · อันดับ 1 ตอนนี้</span><span class="tb-home-title">พาห้องของหลานขึ้นเป็นที่ 1!</span><span id="tbHomeLeaderName" class="tb-home-sub">อันดับ 1 ตอนนี้ · ห้อง 1</span></span>
      <span class="tb-home-cta">ลงสนาม <b aria-hidden="true">›</b></span>
    </span>
  </button>

  <h2 class="section-title"
    data-i18n="chooseMascot">
  </h2>

  <div class="search-box">

    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2">

      <circle cx="10" cy="10" r="6"/>
      <path d="M15 15L21 21"/>

    </svg>

    <input id="mascotSearch"
      data-placeholder="searchMascot"
      autocomplete="off"
      oninput="renderHome()">

  </div>

  <div id="mascotGrid"
    class="mascot-grid">
  </div>

  <footer class="designer-credit">

    <svg class="credit-decoration"
      viewBox="0 0 100 26">

      <path d="M4 13H34M66 13H96"
        stroke="#b5cce4"/>

      <circle cx="30" cy="13"
        r="2" fill="#b5cce4"/>

      <circle cx="70" cy="13"
        r="2" fill="#b5cce4"/>

      <path d="M50 23
        C44 18 36 13 39 7
        Q44 0 50 8
        Q56 0 61 7
        C64 13 56 18 50 23Z"
        fill="#eabacb"/>

    </svg>

    <div class="credit-name"
      data-i18n="designer">
    </div>

    <a class="credit-contact" href="https://x.com/0408me_" target="_blank" rel="noopener noreferrer" aria-label="X @0408me_">
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2zM17.8 20h1.7L7.2 4H5.4z"/></svg>
      <span>@0408me_</span>
    </a>

    <div class="credit-copyright">
      © 2026 My Little Grandkid 2048
    </div>

  </footer>

</section>



<!-- ROOM BATTLE: gated mode integrated into the main app -->
<section id="teamPage" class="page">
  <div class="tb-shell">
    <div id="tbSelectScreen" class="tb-screen active">
      <div class="tb-top">
        <div class="tb-grow"><div class="tb-eyebrow">MY LITTLE GRANDKID 2048</div><div class="tb-title">ROOM BATTLE</div><div class="tb-subtitle">การแข่งขันสะสมคะแนนระหว่าง 8 ห้อง</div></div>
        <button type="button" class="tb-solo-exit" onclick="TeamBattle.close()">‹ กลับหน้าเดี่ยว</button>
      </div>
      <section class="tb-select-ranking" aria-label="สามอันดับคะแนนห้อง">
        <div class="tb-select-ranking-head"><b>TOP 3 · อันดับห้อง</b><span>อัปเดตทุก 5 นาที</span></div>
        <div id="tbSelectRankingList" class="tb-select-ranking-list"></div>
      </section>
      <div class="tb-countdown">
        <b style="color:#987a43">ROOM COMPETITION</b>
        <div class="tb-clock"><div><strong id="tbDays">00</strong><small>วัน</small></div><div><strong id="tbHours">00</strong><small>ชั่วโมง</small></div><div><strong id="tbMinutes">00</strong><small>นาที</small></div><div><strong id="tbSeconds">00</strong><small>วินาที</small></div></div>
        <div class="tb-small" style="color:#987a43">สิ้นสุดการแข่งขัน</div><div id="tbEndDate" class="tb-small" style="color:#aa9468;margin-top:4px"></div>
      </div>
      <div class="tb-section">เลือกห้องของคุณ</div>
      <div id="tbTeamGrid" class="tb-team-grid"></div>
      <button type="button" class="tb-primary" style="margin-top:16px" onclick="TeamBattle.openRanking()">ดูอันดับ 3 ห้องแรก</button>
    </div>

    <div id="tbDetailScreen" class="tb-screen">
      <div class="tb-top"><button class="tb-back" onclick="TeamBattle.show('select')" aria-label="ย้อนกลับ">‹</button><div class="tb-grow"><div class="tb-eyebrow">ROOM BATTLE</div><div class="tb-title" id="tbTeamTitle">ห้อง</div></div></div>
      <div id="tbMvpHero" class="tb-mvp"></div>
      <div class="tb-total"><div class="tb-small">คะแนนสะสมของห้อง</div><strong id="tbTeamTotal">0</strong></div>
      <div class="tb-section">เลือกหลานที่ต้องการเล่น</div>
      <div id="tbMemberGrid" class="tb-members"></div>
      <div class="tb-joker-panel">
        <div class="tb-joker">
          <img src="images/Team/IMG_8596.jpeg" alt="ลูกคุณหนู" onerror="this.style.opacity='.25'">
          <div class="tb-grow">
            <b class="tb-joker-title">ลูกคุณหนู · ตัวละครพิเศษ</b>
            <div id="tbJokerStatus" class="tb-small tb-muted">ต้องทำภารกิจประจำวันให้ครบทั้ง 4 หลาน</div>
            <div class="tb-joker-special">ความพิเศษ: 5 รอบแรกของแต่ละวันได้คะแนน ×1.5 · ตั้งแต่รอบที่ 6 เป็นต้นไปได้คะแนน ×1.0 และเล่นต่อได้ไม่จำกัด</div>
            <div id="tbJokerPlayStatus" class="tb-joker-play-status">วันนี้ยังไม่ได้ใช้สิทธิ์โบนัส · เหลือ 5/5 รอบ</div>
          </div>
          <span class="tb-joker-multiplier">×1.5</span>
        </div>
        <button id="tbJokerButton" class="tb-primary tb-joker-button" onclick="TeamBattle.start(true)" disabled>ล็อกอยู่ · ทำภารกิจให้ครบ</button>
      </div>
      <div class="tb-daily-card">
        <div class="tb-daily-head"><b>ภารกิจประจำวัน</b><span id="tbDailyReset">รีเซ็ตทุกวัน 00:00 น.</span></div>
        <div id="tbDailyMissionList"></div>
      </div>
    </div>

    <div id="tbGameScreen" class="tb-screen">
      <div class="tb-game-topline">
        <button class="tb-back" onclick="TeamBattle.backToTeam()" aria-label="กลับหน้าเลือกหลาน">‹</button>
      </div>
      <div class="tb-game-banner tb-team-cover-only" aria-label="รูปปกห้อง">
        <img id="tbGameCover" class="tb-game-cover" alt="รูปปกห้อง">
      </div>
      <div class="tb-stats">
        <div class="tb-stat"><small>คะแนนของคุณ</small><strong id="tbScore">0</strong></div>
        <div class="tb-stat"><small>คะแนนสูงสุดของคุณ</small><strong id="tbBest">0</strong></div>
        <div class="tb-stat"><small>คะแนนห้อง</small><strong id="tbTeamScore">0</strong></div>
      </div>
      <div id="tbBoard" class="tb-board" aria-label="กระดานเกม 2048"></div>
      <div class="game-actions tb-actions">
        <button id="tbUndoBtn" class="cute-btn cute-undo" onclick="TeamBattle.undoMove()" title="ย้อนกลับได้สูงสุด 5 ครั้ง">
          <div class="mascot-decoration" aria-hidden="true"><svg viewBox="0 12 120 76"><defs><linearGradient id="tbHatBow"><stop offset="50%" stop-color="#94CEE8"/><stop offset="50%" stop-color="#F4D775"/></linearGradient></defs><g transform="rotate(-8 60 50)"><path d="M30 59Q25 23 60 23Q95 23 90 59Z" fill="#f9df92" stroke="#d7b66f" stroke-width="1.5"/><path d="M60 24Q42 29 43 56M60 24Q78 29 77 56" stroke="#e7c87d" fill="none"/><ellipse cx="60" cy="60" rx="44" ry="12" fill="#fff0b8" stroke="#d7b66f"/><path d="M30 49Q60 58 90 49V57Q60 67 30 57Z" fill="var(--tb-c1)"/><path d="M81 56L95 48L94 64Z M81 56L69 49L69 65Z" fill="var(--tb-c1)" stroke="#8ba7bd"/><circle cx="81" cy="56" r="4" fill="#fff"/><circle cx="60" cy="23" r="3.5" fill="#e5bd70"/><path d="M36 38Q40 30 47 29" stroke="#fff6d6" stroke-width="4" stroke-linecap="round" fill="none"/></g></svg></div>
          <span>ย้อนกลับ</span>
          <small id="tbUndoCount" class="tb-undo-count">เหลือ 5 ครั้ง</small>
        </button>
        <button id="tbRestartBtn" class="cute-btn cute-restart" onclick="TeamBattle.restart()">
          <div class="mascot-decoration" aria-hidden="true"><svg viewBox="0 12 120 76"><rect x="19" y="29" width="82" height="43" rx="13" fill="#f8d88c" stroke="#d9b66b" stroke-width="1.5"/><rect x="25" y="34" width="70" height="20" rx="5" fill="#ffebae"/><rect x="28" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M31 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><rect x="45" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M48 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><rect x="62" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M65 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M79 36H85Q94 36 94 52H79Z" fill="#d9efff" stroke="#c8b58c"/><path d="M20 57H100" stroke="#e7b95e" stroke-width="3"/><g fill="#71869c"><circle cx="36" cy="72" r="9"/><circle cx="84" cy="72" r="9"/></g><g fill="#e5eff9"><circle cx="36" cy="72" r="4"/><circle cx="84" cy="72" r="4"/></g><text x="60" y="65" font-size="6" font-weight="bold" fill="#a4874e" text-anchor="middle">SCHOOL BUS</text></svg></div>
          <span>เริ่มใหม่</span>
        </button>
        <button id="tbRankingBtn" class="cute-btn cute-ranking" onclick="TeamBattle.openPlayerRanking()">
          <div class="mascot-decoration" aria-hidden="true"><svg viewBox="0 12 120 76"><path d="M36 32H24Q20 54 43 57M84 32H96Q100 54 77 57" fill="none" stroke="#dfba70" stroke-width="8" stroke-linecap="round"/><path d="M36 32H24Q20 54 43 57M84 32H96Q100 54 77 57" fill="none" stroke="#ffebad" stroke-width="4" stroke-linecap="round"/><rect x="55" y="61" width="10" height="17" rx="4" fill="#dfb76c"/><rect x="42" y="74" width="36" height="9" rx="4" fill="#eac77c"/><path d="M34 24Q60 20 86 24L82 46Q78 66 60 68Q42 66 38 46Z" fill="#ffe6a0" stroke="#dcb66b"/><path d="M42 30L45 43" stroke="#fff8da" stroke-width="4" stroke-linecap="round"/><path d="M60 31L65 41L76 42L68 50L70 61L60 56L50 61L52 50L44 42L55 41Z" fill="#fff9de" stroke="#e7c57a"/><circle cx="56" cy="46" r="1.5" fill="#aa8a55"/><circle cx="64" cy="46" r="1.5" fill="#aa8a55"/><path d="M57 50Q60 54 63 50" fill="none" stroke="#aa8a55" stroke-width="1.5"/><ellipse cx="48" cy="52" rx="4" ry="2.5" fill="#f0b6ac"/><ellipse cx="72" cy="52" rx="4" ry="2.5" fill="#f0b6ac"/><path d="M22 18V28M17 23H27M96 15V25M91 20H101" stroke="#91b8df" stroke-width="2.5" stroke-linecap="round"/></svg></div>
          <span>อันดับคะแนนในห้อง</span>
        </button>
      </div>
      <div id="tbGameOver" hidden aria-hidden="true"></div>
    </div>

    <div id="tbRankingScreen" class="tb-screen">
      <div class="tb-top"><button class="tb-back" onclick="TeamBattle.show('select')">‹</button><div class="tb-grow"><div class="tb-eyebrow">ROOM LEADERBOARD</div><div class="tb-title">อันดับการแข่งขันห้อง</div></div></div>
      <div id="tbTopTeam" class="tb-top-team"></div>
      <div class="tb-ranking-heading"><b>อันดับคะแนนสะสม · 3 ห้องแรก</b><span id="tbRankUpdated">อัปเดตทุก 5 นาที</span></div>
      <div id="tbRankingList"></div>
    </div>

    <div id="tbPlayerRankingScreen" class="tb-screen">
      <div class="tb-top"><button class="tb-back" onclick="TeamBattle.backToGame()">‹</button><div class="tb-grow"><div class="tb-eyebrow">ROOM PLAYER RANKING</div><div class="tb-title" id="tbPlayerRankingTitle">อันดับผู้เล่นในห้อง</div></div></div>
      <div id="tbPlayerRanking"></div>
      <button class="tb-primary" onclick="TeamBattle.backToGame()">กลับไปเล่นต่อ</button>
    </div>
  </div>

  <div id="tbMvpCelebrate" class="tb-special-modal" aria-hidden="true">
    <canvas id="tbFireworksCanvas"></canvas>
    <div class="tb-special-card">
      <div class="tb-special-award" aria-hidden="true">
        <svg viewBox="0 0 100 100"><path d="M24 13h52v25c0 22-12 34-26 34S24 60 24 38V13Z" fill="#f3cf75" stroke="#b88b3f" stroke-width="3"/><path d="M24 23H8v12c0 15 8 23 21 23M76 23h16v12c0 15-8 23-21 23" fill="none" stroke="#d5ad5c" stroke-width="7" stroke-linecap="round"/><path d="M43 72h14v12H43zM32 85h36v8H32z" fill="#d0a34d"/><path d="m50 22 6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2Z" fill="#fff7d8"/></svg>
      </div>
      <div class="tb-special-kicker">ROOM MVP</div>
      <h2 id="tbMvpCelebrateTitle">ยินดีด้วย!</h2>
      <p id="tbMvpCelebrateText">คุณคว้า MVP ประจำห้องแล้ว</p>
      <div id="tbMvpCelebrateScore" class="tb-special-score"></div>
      <button type="button" class="tb-primary" onclick="TeamBattle.openRoomReportFromMvp()">ดูใบเกรดและแชร์</button>
      <button type="button" class="tb-special-secondary" onclick="TeamBattle.closeMvpCelebration()">กลับหน้าห้อง</button>
    </div>
  </div>
  <div id="tbRoomReportModal" class="tb-special-modal tb-report-modal" aria-hidden="true">
    <canvas id="tbReportFireworksCanvas" aria-hidden="true"></canvas>
    <div class="tb-report-sheet">
      <div class="tb-report-heading"><b>สรุปผลการแข่งขันห้อง</b><button type="button" onclick="TeamBattle.backToRoomFromReport()" aria-label="ปิด">×</button></div>
      <div id="tbRoomReportCongrats" class="tb-report-congrats" hidden>ยินดีด้วย! คุณได้รับ MVP ประจำห้อง</div>
      <div id="tbRoomReportLoading">กำลังจัดทำใบเกรด…</div>
      <div id="tbRoomReportPreview"></div>
      <div class="tb-report-actions">
        <button type="button" id="tbShareRoomReportBtn" onclick="TeamBattle.shareRoomReport()" disabled>แชร์ใบเกรด</button>
        <button type="button" onclick="TeamBattle.playAgainFromReport()">เล่นใหม่</button>
        <button type="button" onclick="TeamBattle.backToRoomFromReport()">กลับหน้าห้อง</button>
      </div>
      <div id="tbRoomReportStatus" role="status"></div>
    </div>
  </div>
</section>


<!-- GAME -->

<section id="gamePage" class="page">

  <header class="game-header">

    <button class="back-button" aria-label="Back / ย้อนกลับ"
      onclick="showPage('home')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5L8 12L15 19"/></svg>

    </button>

    <div class="game-header-text">

      <div id="gameTitle"
        class="game-title">
      </div>

      <div id="gamePlayer"
        class="game-player">
      </div>

    </div>

    <button id="gameAvatar"
      class="avatar-button"
      onclick="openProfileModal()">
    </button>

  </header>

  <div id="studentCard"
    class="student-card">
  </div>

  <div class="score-grid">

    <div id="currentScoreCard"
      class="score-card current">

      <div class="score-label"
        data-i18n="score">
      </div>

      <div id="currentScore"
        class="score-value">
        0
      </div>

    </div>

    <div class="score-card">

      <div class="score-label"
        data-i18n="personalBest">
      </div>

      <div id="personalBest"
        class="score-value">
        0
      </div>

    </div>

    <div class="score-card">

      <div class="score-label"
        data-i18n="gameMascotChampion">
      </div>

      <div id="mascotBest"
        class="score-value">
        0
      </div>

      <div id="mascotChampionName"
        class="score-champion-name">
        -
      </div>

    </div>

  </div>

  <div id="board" class="board">

    <div class="board-inner">

      <div id="boardGrid"
        class="board-grid">
      </div>

      <div id="tileLayer"
        class="tile-layer">
      </div>

    </div>

    <div id="gameMessage"
      class="game-message hidden">

      <div class="game-message-box">

        <div id="gameMessageTitle"
          class="game-message-title">
        </div>

        <div id="gameMessageText"
          class="game-message-text">
        </div>

        <button class="primary-btn"
          onclick="newGame()"
          data-i18n="playAgain">
        </button>


      </div>

    </div>

  </div>

  <div id="mascotActions"
    class="game-actions">

    <button id="undoBtn"
      class="cute-btn cute-undo"
      onclick="undoMove()">

      <div id="undoDecoration"
        class="mascot-decoration"><svg viewBox="0 12 120 76" aria-hidden="true"><defs><linearGradient id="lykBow"><stop offset="50%" stop-color="#94CEE8"/><stop offset="50%" stop-color="#F4D775"/></linearGradient></defs><g transform="rotate(-8 60 50)"><path d="M30 59Q25 23 60 23Q95 23 90 59Z" fill="#f9df92" stroke="#d7b66f" stroke-width="1.5"/><path d="M60 24Q42 29 43 56M60 24Q78 29 77 56" stroke="#e7c87d" fill="none"/><ellipse cx="60" cy="60" rx="44" ry="12" fill="#fff0b8" stroke="#d7b66f"/><path d="M30 49Q60 58 90 49V57Q60 67 30 57Z" fill="var(--theme)"/><path d="M81 56L95 48L94 64Z M81 56L69 49L69 65Z" fill="var(--theme)" stroke="#8ba7bd"/><circle cx="81" cy="56" r="4" fill="#fff"/><circle cx="60" cy="23" r="3.5" fill="#e5bd70"/><path d="M36 38Q40 30 47 29" stroke="#fff6d6" stroke-width="4" stroke-linecap="round" fill="none"/></g></svg></div>

      <span data-i18n="undo"></span>
      <small id="undoCount" class="undo-count">เหลือ 5 ครั้ง</small>

    </button>

    <button id="restartBtn"
      class="cute-btn cute-restart"
      onclick="restartGame()">

      <div id="restartDecoration"
        class="mascot-decoration"><svg viewBox="0 12 120 76" aria-hidden="true"><rect x="19" y="29" width="82" height="43" rx="13" fill="#f8d88c" stroke="#d9b66b" stroke-width="1.5"/><rect x="25" y="34" width="70" height="20" rx="5" fill="#ffebae"/><rect x="28" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M31 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><rect x="45" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M48 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><rect x="62" y="36" width="13" height="16" rx="3" fill="#d9efff" stroke="#c8b58c"/><path d="M65 40l4 -2" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M79 36H85Q94 36 94 52H79Z" fill="#d9efff" stroke="#c8b58c"/><path d="M20 57H100" stroke="#e7b95e" stroke-width="3"/><g fill="#71869c"><circle cx="36" cy="72" r="9"/><circle cx="84" cy="72" r="9"/></g><g fill="#e5eff9"><circle cx="36" cy="72" r="4"/><circle cx="84" cy="72" r="4"/></g><text x="60" y="65" font-size="6" font-weight="bold" fill="#a4874e" text-anchor="middle">SCHOOL BUS</text></svg></div>

      <span data-i18n="restart"></span>

    </button>

    <button id="rankingBtn"
      class="cute-btn cute-ranking"
      onclick="openMascotRanking()">

      <div id="rankingDecoration"
        class="mascot-decoration"><svg viewBox="0 12 120 76" aria-hidden="true"><path d="M36 32H24Q20 54 43 57M84 32H96Q100 54 77 57" fill="none" stroke="#dfba70" stroke-width="8" stroke-linecap="round"/><path d="M36 32H24Q20 54 43 57M84 32H96Q100 54 77 57" fill="none" stroke="#ffebad" stroke-width="4" stroke-linecap="round"/><rect x="55" y="61" width="10" height="17" rx="4" fill="#dfb76c"/><rect x="42" y="74" width="36" height="9" rx="4" fill="#eac77c"/><path d="M34 24Q60 20 86 24L82 46Q78 66 60 68Q42 66 38 46Z" fill="#ffe6a0" stroke="#dcb66b"/><path d="M42 30L45 43" stroke="#fff8da" stroke-width="4" stroke-linecap="round"/><path d="M60 31L65 41L76 42L68 50L70 61L60 56L50 61L52 50L44 42L55 41Z" fill="#fff9de" stroke="#e7c57a"/><circle cx="56" cy="46" r="1.5" fill="#aa8a55"/><circle cx="64" cy="46" r="1.5" fill="#aa8a55"/><path d="M57 50Q60 54 63 50" fill="none" stroke="#aa8a55" stroke-width="1.5"/><ellipse cx="48" cy="52" rx="4" ry="2.5" fill="#f0b6ac"/><ellipse cx="72" cy="52" rx="4" ry="2.5" fill="#f0b6ac"/><path d="M22 18V28M17 23H27M96 15V25M91 20H101" stroke="#91b8df" stroke-width="2.5" stroke-linecap="round"/></svg></div>

      <span data-i18n="ranking"></span>

    </button>

  </div>

  <div class="instructions">

    <span data-i18n="instructions"></span>

    <br>

    <span data-i18n="undoLimit"></span>

  </div>

</section>


<!-- RANKING -->

<section id="rankingPage" class="page">

  <header class="header">

    <button class="back-button" aria-label="Back / ย้อนกลับ"
      onclick="returnFromRanking()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5L8 12L15 19"/></svg>

    </button>

    <div style="flex:1">

      <div class="brand-small">
        LEADERBOARD
      </div>

      <h2 data-i18n="grandmaRanking"></h2>

      <div class="brand-subtitle"
        data-i18n="localRanking">
      </div>

    </div>

  </header>

  <div id="rankingModeTabs" class="ranking-mode-tabs" role="tablist" aria-label="ประเภทอันดับ">
    <button type="button" class="active" data-ranking-mode="solo" onclick="setRankingMode('solo')">เดี่ยว</button>
    <button type="button" data-ranking-mode="team" onclick="setRankingMode('team')">ห้อง</button>
  </div>
  <div id="rankingSoloControls">
    <div class="search-box">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6"/><path d="M15 15L21 21"/></svg>
      <input id="rankingSearch" data-placeholder="searchMascot" autocomplete="off" aria-label="ค้นหาชื่อหลาน / Search grandkids" oninput="rankingFilter = 'all'; renderRanking()">
    </div>
    <div id="rankingFilters" class="filter-row"></div>
  </div>
  <div id="rankingList" class="ranking-list"></div>

</section>


<!-- COLLECTION -->

<section id="collectionPage" class="page">

  <header class="header">

    <div>

      <div class="brand-small">
        GRANDKID COLLECTION
      </div>

      <h2 data-i18n="mascotCollection"></h2>

      <div class="brand-subtitle"
        data-i18n="collectionHint">
      </div>

    </div>

  </header>

  <div class="search-box">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6"/><path d="M15 15L21 21"/></svg>
    <input id="collectionSearch" data-placeholder="searchMascot" autocomplete="off" aria-label="ค้นหาชื่อหลาน / Search grandkids" oninput="renderCollection()">
  </div>
  <div id="collectionFilters"
    class="filter-row">
  </div>

  <div id="collectionSummary"></div>

  <div id="collectionGrid"
    class="collection-grid">
  </div>

</section>


<!-- PROFILE -->

<section id="profilePage" class="page">

  <header class="header">

    <div>

      <div class="brand-small">
        MY PROFILE
      </div>

      <h2 data-i18n="grandma"></h2>

    </div>

  </header>

  <div class="profile-card">

    <div id="profileAvatar"
      class="profile-avatar">
    </div>

    <div id="profileName"
      class="profile-name">
    </div>

    <div class="profile-label"
      data-i18n="profileSubtitle">
    </div>

    <button class="profile-edit"
      onclick="openProfileModal()"
      data-i18n="editProfile">
    </button>

  </div>

  <div class="settings-row" style="display:block">
    <div id="accountStatus" style="margin-bottom:10px"></div>
    <div id="accountButtons" style="display:flex;flex-wrap:wrap;gap:8px"></div>
  </div>

  <div class="settings-row">

    <span data-i18n="language"></span><button type="button" class="dark-toggle" onclick="toggleDarkMode()" aria-label="Dark mode" aria-pressed="false"></button>

    <div class="language-switch">

      <button class="language-button"
        data-language="th"
        onclick="setLanguage('th')">
        TH
      </button>

      <button class="language-button"
        data-language="en"
        onclick="setLanguage('en')">
        EN
      </button>

    </div>

  </div>

  <h2 class="section-title"
    data-i18n="myRecords">
  </h2>

  <div id="profileStats"></div>

  <footer class="designer-credit">

    <div class="credit-name"
      data-i18n="designer">
    </div>

    <a class="credit-contact" href="https://x.com/0408me_" target="_blank" rel="noopener noreferrer" aria-label="X @0408me_">
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2zM17.8 20h1.7L7.2 4H5.4z"/></svg>
      <span>@0408me_</span>
    </a>

    <div class="credit-copyright">
      © 2026 My Little Grandkid 2048
    </div>

  </footer>

</section>

</div>


<!-- BOTTOM NAV -->

<nav id="bottomNav" class="bottom-nav">

  <button class="nav-button active"
    data-page="home"
    onclick="showPage('home')">

    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linejoin="round">

      <path d="M3 10L12 3L21 10V21H15V14H9V21H3Z"/>

    </svg>

    <span data-i18n="home"></span>

  </button>

  <button class="nav-button"
    data-page="ranking"
    onclick="openRanking('all')">

    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9">

      <path d="M7 3H17V10A5 5 0 0 1 7 10Z"/>
      <path d="M7 5H3V8Q3 13 8 13"/>
      <path d="M17 5H21V8Q21 13 16 13"/>
      <path d="M12 15V21M7 21H17"/>

    </svg>

    <span data-i18n="ranking"></span>

  </button>

  <button class="nav-button"
    data-page="collection"
    onclick="showPage('collection')">

    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9">

      <rect x="3" y="3"
        width="18" height="18" rx="4"/>

      <circle cx="8" cy="8" r="2"/>

      <path d="M3 17L9 12L13 16L17 11L21 15"/>

    </svg>

    <span data-i18n="collection"></span>

  </button>

  <button class="nav-button"
    data-page="profile"
    onclick="showPage('profile')">

    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9">

      <circle cx="12" cy="7" r="4"/>

      <path d="M4 21V19Q4 13 12 13Q20 13 20 19V21Z"/>

    </svg>

    <span data-i18n="profile"></span>

  </button>

</nav>


<!-- PROFILE MODAL -->

<div id="accountModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="accountHeading">
 <div class="modal-card">
  <h2 id="accountHeading" class="modal-title"></h2>
  <p id="accountHint" class="modal-text"></p>
  <form id="accountForm">
   <label for="accountUser" id="accountUserLabel"></label>
   <input id="accountUser" class="name-input" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="30">
   <label for="accountPass" id="accountPassLabel"></label>
   <input id="accountPass" class="name-input" type="password" required minlength="8" maxlength="128">
   <div id="accountRecoveryRow" class="hidden"><label for="accountRecovery" id="accountRecoveryLabel"></label><input id="accountRecovery" class="name-input" type="password" autocomplete="new-password" maxlength="128" minlength="8"></div>
   <p id="accountError" role="alert" style="color:#b34b4b;overflow-wrap:anywhere;margin-bottom:12px"></p>
   <div class="modal-actions"><button type="button" class="secondary-btn" id="accountCancel" onclick="if(!accountBusy)closeModal('accountModal')"></button><button type="submit" class="primary-btn" id="accountSubmit"></button></div>
  </form>
  <div id="accountCodeBox" class="hidden"><p id="accountCodeHint" class="modal-text"></p><input id="accountCode" class="name-input" readonly onclick="this.select()"><button class="primary-btn" style="width:100%" id="accountDone" onclick="closeModal('accountModal');renderProfile()"></button></div>
 </div>
</div>

<div id="profileModal"
  class="modal hidden">

  <div class="modal-card">

    <div class="modal-title"
      data-i18n="askName">
    </div>

    <div class="modal-text"
      data-i18n="profileHint">
    </div>

    <label for="playerTitleInput" data-i18n="playerTitleLabel"></label>
    <input id="playerTitleInput" class="name-input" maxlength="24" data-placeholder="playerTitle" autocomplete="off">
    <label for="playerNameInput" data-i18n="playerNameLabel"></label>
    <input id="playerNameInput"
      class="name-input"
      maxlength="24"
      data-placeholder="yourName"
      autocomplete="off">

    <div id="avatarOptions"
      class="avatar-grid">
    </div>

    <div class="modal-actions">

      <button class="secondary-btn"
        onclick="cancelProfile()"
        data-i18n="cancel">
      </button>

      <button class="primary-btn"
        onclick="saveProfile()"
        data-i18n="save">
      </button>

    </div>

  </div>

</div>


<!-- RESTART MODAL -->

<div id="restartModal"
  class="modal hidden">

  <div class="modal-card">

    <div id="restartModalDecoration"
      class="modal-decoration">
    </div>

    <div class="modal-title"
      data-i18n="restartTitle">
    </div>

    <div class="modal-text"
      data-i18n="restartHint">
    </div>

    <div class="modal-actions">

      <button class="secondary-btn"
        onclick="closeModal('restartModal')"
        data-i18n="keepPlaying">
      </button>

      <button class="primary-btn"
        onclick="confirmRestart()"
        data-i18n="newGame">
      </button>

    </div>

  </div>

</div>


<div id="finishedReportModal" class="modal hidden"><div class="modal-card report-sheet" role="dialog" aria-modal="true" aria-label="Student report card"><div id="reportLoading" role="status"></div><div id="reportPreview"></div><div class="report-actions"><button id="shareScoreBtn" type="button" onclick="shareFinishedScore()">แชร์ใบเกรด</button><button id="reportAgain" type="button" onclick="leaveFinishedReport(false)">เล่นอีกครั้ง</button><button id="reportHome" type="button" onclick="leaveFinishedReport(true)">กลับหน้าหลัก</button></div><div id="shareScoreStatus" role="status"></div></div></div>
<div id="personalModal" class="modal hidden"><div class="modal-card record-card" role="dialog" aria-modal="true"><div id="personalEyebrow" class="record-eyebrow"></div><div id="personalTitle" class="record-title"></div><div id="personalText" class="record-text"></div><div id="personalContent" style="display:contents"></div><button class="record-button" onclick="closeModal('personalModal')" data-i18n="continue"></button></div></div>
<!-- MESSAGE MODAL -->

<div id="messageModal"
  class="modal hidden">

  <div class="modal-card">

    <div id="messageDecoration"
      class="modal-decoration">
    </div>

    <div id="messageTitle"
      class="modal-title">
    </div>

    <div id="messageText"
      class="modal-text">
    </div>

    <button class="primary-btn"
      style="width:100%"
      onclick="closeModal('messageModal')"
      data-i18n="continue">
    </button>

  </div>

</div>


<script>

/* ========================================
   01. LANGUAGE DICTIONARY
======================================== */

const LANG = {

  th: {

    school: "โรงเรียนอนุบาลสีฟ้า",
    topGrandkid: "คะแนนสูงสุด",
    allPodiumCaption: "สถิติสูงสุด", allPodium: "อันดับ 1", thirdPodium: "อันดับ 3", secondPodium: "อันดับ 2",
    weekChampion: "คะแนนสูงสุดประจำสัปดาห์",
    monthChampion: "คะแนนสูงสุดประจำเดือน",

    worldCaption:
      "คะแนนสูงสุดจากหลานทุกตัว",

    chooseMascot: "เลือกหลานที่อยากเล่น",
    searchMascot: "ค้นหาชื่อหลาน",

    noChampion: "ยังไม่มีคะแนน",
    startPlaying: "มาเริ่มเล่นกันเลย",

    mascotChampion: "เลี้ยงโดย",
    gameMascotChampion: "สถิติสูงสุดของหลาน",

    playingWith: "เล่นกับ",
    grandma: "ผู้เล่น",

    score: "คะแนน",
    personalBest: "สถิติของเรา",

    undo: "ย้อนกลับ",
    restart: "เริ่มใหม่",
    ranking: "อันดับ",

    home: "หน้าหลัก",
    collection: "อัลบั้ม",
    profile: "โปรไฟล์",

    grandmaRanking: "อันดับหลาน",
    localRanking: "อันดับออนไลน์",

    all: "ทั้งหมด",
    noScores: "ยังไม่มีคะแนน",

    firstChampion:
      "มาสอนหลานทำคะแนนกันเถอะ",

    mascotCollection: "อัลบั้มหลาน",

    collectionHint:
      "สะสมภาพจากการรวมช่อง",

    collected: "สะสมแล้ว",
    photos: "ภาพ",

    profileSubtitle:
      "ครอบครัวโรงเรียนอนุบาลสีฟ้า",

    editProfile:
      "แก้ไขชื่อและรูปโปรไฟล์",

    myRecords: "สถิติของฉัน",

    language: "ภาษา",

    askName: "หลานจะเรียกคุณว่าอะไรดี?",

    profileHint:
      "ตั้งชื่อและเลือกภาพหลานที่ชอบ สำหรับแสดงบนตารางอันดับ",

    yourName: "ชื่อของคุณ",

    cancel: "ยกเลิก",
    save: "บันทึก",

    restartTitle:
      "เริ่มเล่นใหม่ไหมคะ?",

    restartHint:
      "คะแนนรอบนี้จะเริ่มใหม่ แต่สถิติสูงสุดและภาพสะสมของคุณจะยังอยู่เหมือนเดิม",

    keepPlaying: "เล่นต่อก่อน",
    newGame: "เริ่มใหม่เลย",
    playAgain: "เล่นอีกครั้ง",

    gameOver:
      "เก่งมากเลย!",

    finalScore: "คะแนนรอบนี้",

    instructions:
      "ปัดขึ้น ลง ซ้าย หรือขวา เพื่อรวมภาพที่เหมือนกัน",

    undoLimit:
      "ย้อนกลับได้สูงสุด 5 ครั้งต่อเกม",

    noParents:
      "ยังไม่ได้ระบุข้อมูลผู้ปกครอง",

    studentCard: "บัตรประจำตัวนักเรียน",

    studentNo: "เลขประจำตัวนักเรียน",
    birthday: "วันเกิด",
    surname: "นามสกุล",
    playerTitle: "พิมพ์คำเรียกของคุณ",
    playerTitleLabel: "คำเรียก",
    playerNameLabel: "ชื่อของคุณ",

    designer: "ออกแบบโดย ปังปุง",

    winTitle: "เก่งมากเลย!",

    winText:
      "พาหลานมาถึง 2048 แล้ว! เล่นต่อเพื่อทำคะแนนสูงขึ้นได้เลย",

    continue: "เล่นต่อ",

    noResults: "ไม่พบหลานที่ค้นหา"

  },

  en: {

    school: "Blue Kindergarten",
    topGrandkid: "Highest score",
    allPodiumCaption: "All-time record", allPodium: "Rank 1", thirdPodium: "Rank 3", secondPodium: "Rank 2",
    weekChampion: "Weekly highest score",
    monthChampion: "Monthly highest score",

    worldCaption:
      "Highest score across all grandkids",

    chooseMascot: "Choose your grandkid",
    searchMascot: "Search grandkids",

    noChampion: "No scores yet",
    startPlaying: "Let's start playing!",

    mascotChampion: "Raised by",
    gameMascotChampion: "Mascot High Score",

    playingWith: "Playing with",
    grandma: "Player",

    score: "Score",
    personalBest: "Personal Best",

    undo: "Undo",
    restart: "Restart",
    ranking: "Ranking",

    home: "Home",
    collection: "Collection",
    profile: "Profile",

    grandmaRanking: "Grandkid Rankings",
    localRanking: "Online Leaderboard",

    all: "All",
    noScores: "No scores yet",

    firstChampion:
      "Help your grandkid earn the first score!",

    mascotCollection: "Grandkid Collection",

    collectionHint:
      "Collect photos by merging tiles",

    collected: "Collected",
    photos: "photos",

    profileSubtitle:
      "Blue Kindergarten Family",

    editProfile:
      "Edit name and avatar",

    myRecords: "My Records",

    language: "Language",

    askName: "What should we call you?",

    profileHint:
      "Enter your name and choose your favorite mascot as your leaderboard avatar.",

    yourName: "Your name",

    cancel: "Cancel",
    save: "Save",

    restartTitle:
      "Start a new game?",

    restartHint:
      "Your current score will reset, but your high scores and photo collection will be kept.",

    keepPlaying: "Keep Playing",
    newGame: "New Game",
    playAgain: "Play Again",

    gameOver: "Great job!",

    finalScore: "Final score",

    instructions:
      "Swipe up, down, left or right to merge matching tiles.",

    undoLimit: "Up to 5 undos per game.",

    noParents:
      "Parent information unavailable",

    studentCard: "Student ID Card",

    studentNo: "Student No.",
    birthday: "Birthday",
    surname: "Surname",
    playerTitle: "Enter your title",
    playerTitleLabel: "Title",
    playerNameLabel: "Your name",

    designer: "Designed by Pangpung",

    winTitle: "Amazing job!",

    winText:
      "Your grandkid reached 2048! Keep playing to reach a higher score.",

    continue: "Continue",

    noResults: "No matching grandkids"

  }

};

const LANGUAGE_KEY = "mascot2048_language";

let currentLanguage = "th";

try {

  const storedLanguage =
    localStorage.getItem(LANGUAGE_KEY);

  if (storedLanguage === "th"
    || storedLanguage === "en") {

    currentLanguage = storedLanguage;

  } else {

    currentLanguage =
      navigator.language.toLowerCase()
        .startsWith("th")
        ? "th"
        : "en";

  }

} catch(error) {}

function t(key) {

  return LANG[currentLanguage][key]
    || LANG.th[key]
    || key;

}


/* ========================================
   02. MASCOT CONFIGURATION
======================================== */

const MASCOTS = [

  {
    id: "polcasan",
    name: "โพก้าซัง",
    en: "Polcasan",
    color: "#a9d5f4",
    studentId: "001",
    birthday: {th: "06 มีนาคม 2567", en: "06 March 2024"},
    surname: {th: "วิหครัตน์เตชะอภัยคุณ", en: "Vihokratana Techaapaikhun"},

    parents: [

      {
        role: "ปะป๊าเต",
        roleEn: "Papa",
        name: "ตะวัน วิหครัตน์",
        nameEn: "Tay Tawan Vihokratana"
      },

      {
        role: "พ่อพ่อนิว",
        roleEn: "Daddy",
        name: "ฐิติภูมิ เตชะอภัยคุณ",
        nameEn: "New Thitipoom Techaapaikhun"
      }

    ],

    decorations: [
      "polarBear",
      "orca",
      "whaleTail"
    ]

  },

  {
    id: "nongnooong",
    name: "น้องนุ่ง",
    en: "Nong Nooong",
    color: "#efa96d",
    studentId: "007",
    birthday: {th: "27 กันยายน 2567", en: "27 September 2024"},
    surname: {th: "ทาศิลป์ปิยะนพโรจน์", en: "Thasilp Piyanopparoj"},
    parents: [
      {role: "อากู๋ซี", roleEn: "Agoo Sea", name: "เดชชาติ ทาศิลป์", nameEn: "Dechchart Tasilp"},
      {role: "อาเฮียคีน", roleEn: "Ahia Keen", name: "สุวิจักขณ์ ปิยะนพโรจน์", nameEn: "Suvijak Piyanopharoj"}
    ],
    decorations: []
  },

  {
    id: "mrsaturnworld",
    name: "มิสเตอร์ แซตเทิร์นเวิลด์",
    en: "MR. SATURNWORLD",
    color: "#B5E0EE",
    studentId: "008",
    birthday: {th: "14 สิงหาคม 2566", en: "14 August 2023"},
    surname: {th: "วัฒนเศรษสิริวงศ์ราษฎร์", en: "Watthanasetsiri Wongrat"},
    parents: [
      {role: "ป๋า", roleEn: "Pa", name: "พิรพัฒน์ วัฒนเศรษสิริ", nameEn: "Pirapat Watthanasetsiri"},
      {role: "อ้วนน้อย", roleEn: "Auan Noi", name: "สหภาพ วงศ์ราษฎร์", nameEn: "Sahaphap Wongrat"}
    ],
    decorations: []
  },

  {
    id: "permpoon",
    name: "เพิ่มพูน",
    en: "Permpoon",
    color: "#83D5D3",
    studentId: "002",
    birthday: {th: "15 สิงหาคม 2566", en: "15 August 2023"},
    surname: {th: "เลิศรัตน์โกสุมภ์ตั้งศักดิ์ยืน", en: "Lertratkosum Tangsakyuen"},
    parents: [
      {role: "ท่านปอนด์", roleEn: "Than Pond", name: "ณราวิชญ์ เลิศรัตน์โกสุมภ์", nameEn: "Naravit Lertratkosum"},
      {role: "พ่อพ่อ", roleEn: "Daddy", name: "ภูวินทร์ ตั้งศักดิ์ยืน", nameEn: "Phuwin Tangsakyuen"}
    ],
    decorations: []
  },

  {
    id: "yuzumumu",
    name: "ยูซุมุมุ",
    en: "Yuzu Mumu",
    color: "#F49A43",
    birthday: {th: "16 สิงหาคม 2566", en: "16 August 2023"},
    surname: {th: "ปุ้ยตระกูลรัตนกิจไพศาล", en: "Puitrakul Rattanakitpaisan"},
    parents: [
      {role: "ป๋า", roleEn: "Pa", name: "คณพันธ์ ปุ้ยตระกูล", nameEn: "Kanaphan Puitrakul"},
      {role: "นุด", roleEn: "Nud", name: "ธนวัฒน์ รัตนกิจไพศาล", nameEn: "Thanawat Rattanakitpaisan"}
    ],
    decorations: []
  },
  {
    id: "jaidee",
    name: "ใจดี",
    en: "Jaidee",
    color: "#F8D34F",
    birthday: {th: "17 สิงหาคม 2566", en: "17 August 2023"},
    surname: {th: "ไอย์ดึนบุญประเสริฐ", en: "Aydin Boonprasert"},
    parents: [
      {role: "ปะป๊า", roleEn: "Papa", name: "อาเชน ไอย์ดึน", nameEn: "Archen Aydin"},
      {role: "แด๊ดดี้", roleEn: "Daddy", name: "ณัฏฐ์ฐชัย บุญประเสริฐ", nameEn: "Natachai Boonprasert"}
    ],
    decorations: []
  },
  {
    id: "tomafox",
    name: "โทมาฟ้อก",
    en: "Tomafox",
    color: "#E84C42",
    birthday: {th: "17 สิงหาคม 2566", en: "17 August 2023"},
    surname: {th: "ศรีแสงปลูกผล", en: "Srisang Plookphol"},
    parents: [
      {role: "ปะป๊า", roleEn: "Papa", name: "จิรัชพงศ์ ศรีแสง", nameEn: "Jiratchapong Srisang"},
      {role: "พ่อบุ๊ค", roleEn: "Por Book", name: "กษิดิ์เดช ปลูกผล", nameEn: "Kasidet Plookphol"}
    ],
    decorations: []
  },
  {
    id: "avocean",
    name: "อะโวเชี่ยน",
    en: "Avocean",
    color: "#A8CD8B",
    birthday: {th: "22 กุมภาพันธ์ 2567", en: "22 February 2024"},
    surname: {th: "โพธิวิหคอนุกูลประเสริฐ", en: "Potiwihok Anukoolprasert"},
    parents: [
      {role: "ปะป๊าจิมมี่", roleEn: "Papa Jimmy", name: "จิตรพล โพธิวิหค", nameEn: "Jitaraphol Potiwihok"},
      {role: "ปะป๊าซี", roleEn: "Papa Sea", name: "ทวินันท์ อนุกูลประเสริฐ", nameEn: "Tawinan Anukoolprasert"}
    ],
    decorations: []
  },
  {"id": "jummo", "name": "จัมโม่", "en": "JUMMO", "color": "#294A91", "birthday": {"th": "16 มีนาคม 2568", "en": "16 March 2025"}, "surname": {"th": "ศรีอาริยะรุ่งเรืองตรัยรัตนยนต์", "en": "Sriariyarungruang Trairattanayon"}, "parents": [{"role": "แด๊ด", "roleEn": "Dad", "name": "ปณชัย ศรีอาริยะรุ่งเรือง", "nameEn": "Panachai Sriariyarungruang"}, {"role": "ด๊า", "roleEn": "Da", "name": "จิรันธนิน ตรัยรัตนยนต์", "nameEn": "Jiruntanin Trairattanayon"}], "decorations": []},

  {
    id: "babii",
    name: "เบบี๋",
    en: "Babii",
    color: "#91CB65",
    birthday: {th: "28 กุมภาพันธ์ 2567", en: "28 February 2024"},
    surname: {th: "อดุลกิตติพรพูลสวัสดิ์", en: "Adulkittiporn Poonsawas"},
    parents: [
      {role: "ป่าปี๊", roleEn: "Papii", name: "จุมพล อดุลกิตติพร", nameEn: "Jumpol Adulkittiporn"},
      {role: "ดาด้า", roleEn: "Dada", name: "อรรถพันธ์ พูลสวัสดิ์", nameEn: "Atthaphan Phunsawat"}
    ],
    decorations: []
  },

  {
    id: "lookkhunnoo",
    name: "ลูกคุณหนู",
    en: "Lookkhunnoo",
    color: "#A5A4AE",
    birthday: {th: "27 มีนาคม 2567", en: "27 March 2024"},
    surname: {th: "ฐิติเจริญรักษ์จิโรชน์ธิกุล", en: "Titicharoenrak Jirochtikul"},
    parents: [
      {role: "ท่านพ่อ", roleEn: "Father", name: "นรวิชญ์ ฐิติเจริญรักษ์", nameEn: "Norawit Titicharoenrak"},
      {role: "ท่านพ่อ", roleEn: "Father", name: "ณัฐวรรธน์ จิโรชน์ธิกุล", nameEn: "Nattawat Jirochtikul"}
    ],
    decorations: []
  },

  {
    id: "samruay",
    name: "สำรวย",
    en: "Samruay",
    color: "#E7BD60",
    birthday: {th: "27 มีนาคม 2567", en: "27 March 2024"},
    surname: {th: "ผลเจริญรัตน์เสรีวิชยสวัสดิ์", en: "Pholcharoenrat Serivichayasawat"},
    parents: [
      {role: "ป๊ะป๊าวินนี่", roleEn: "Papa Winny", name: "ธนวินท์ ผลเจริญรัตน์", nameEn: "Thanawin Pholcharoenrat"},
      {role: "ตังตัง", roleEn: "Tang Tang", name: "กิตติภพ เสรีวิชยสวัสดิ์", nameEn: "Kittiphop Serivichayasawat"}
    ],
    decorations: []
  }

  ,{
    id: "kingman",
    name: "คิงแมน",
    en: "King Man",
    color: "#A3BD77",
    birthday: {th: "1 พฤษภาคม 2567", en: "1 May 2024"},
    surname: {th: "แสงโพธิรัตน์เรืองโรจน์", en: "Sangpotirat Ruangroj"},
    parents: [
      {role: "บีบี๋", roleEn: "Bibi", name: "พีรวัส แสงโพธิรัตน์", nameEn: "Perawat Sangpotirat"},
      {role: "บูบู๋", roleEn: "Bubu", name: "ปราชญา เรืองโรจน์", nameEn: "Prachaya Ruangroj"}
    ],
    decorations: []
  }

  ,{
    id: "muvmuv",
    name: "เมิฟเมิฟ",
    en: "Muv Muv",
    color: "#F3B4CB",
    birthday: {th: "24 พฤษภาคม 2567", en: "24 May 2024"},
    surname: {th: "วอสเบียนลิ้มปติยากร", en: "Vosbein Limpatiyakorn"},
    parents: [
      {role: "มี้มิ้ลค์", roleEn: "Mommy Milk", name: "พรรษา วอสเบียน", nameEn: "Pansa Vosbein"},
      {role: "มะมี้เลิฟ", roleEn: "Mommy Love", name: "ภัทรานิษฐ์ ลิ้มปติยากร", nameEn: "Pattranite Limpatiyakorn"}
    ],
    decorations: []
  }
,
{
  "id": "lykyou",
  "name": "ไลค์ยู",
  "en": "LYKYOU",
  "color": "#94CEE8",
  "birthday": {
    "th": "12 กันยายน 2567",
    "en": "12 September 2024"
  },
  "surname": {
    "th": "แก้วพันธุ์พงษ์ศุภธินีกิตติ์เดชาด่านเจษฎาจิรเดชสกุลวงศ์ไตรรัตนประดิษฐ",
    "en": "Kaewpanpong Supatineekitdecha Danjetsada Jiradechsakulwong Trairattanapradit"
  },
  "parents": [
    {
      "role": "โบร๋วิลเลี่ยม",
      "roleEn": "Bro William",
      "name": "จักรภัทร แก้วพันธุ์พงษ์",
      "nameEn": "Jakrapatr Kaewpanpong"
    },
    {
      "role": "โบร๋เลโก้",
      "roleEn": "Bro Lego",
      "name": "รพีพงศ์ ศุภธินีกิตติ์เดชา",
      "nameEn": "Rapeepong Supatineekitdecha"
    },
    {
      "role": "โบร๋นัท",
      "roleEn": "Bro Nut",
      "name": "ธนัท ด่านเจษฎา",
      "nameEn": "Thanat Danjetsada"
    },
    {
      "role": "โบร๋ฮง",
      "roleEn": "Bro Hong",
      "name": "พิเชฐพงศ์ จิรเดชสกุลวงศ์",
      "nameEn": "Pichetpong Jiradechsakulwong"
    },
    {
      "role": "โบร๋ตุ้ย",
      "roleEn": "Bro Tui",
      "name": "ชยธร ไตรรัตนประดิษฐ",
      "nameEn": "Chayatorn Trairattanapradit"
    }
  ],
  "decorations": []
},
{
  "id": "paody",
  "name": "เปาดี้",
  "en": "PAODY",
  "color": "#E85B60",
  "birthday": {
    "th": "15 กันยายน 2567",
    "en": "15 September 2024"
  },
  "surname": {
    "th": "กันทะชัยชวลิตรุจิวงษ์",
    "en": "Kanthachai Chavalitrujiwong"
  },
  "parents": [
    {
      "role": "บีบี",
      "roleEn": "BB",
      "name": "นพณัฐ กันทะชัย",
      "nameEn": "Noppanut Guntachai"
    },
    {
      "role": "เปรมเปรม",
      "roleEn": "Prem Prem",
      "name": "วรุศ ชวลิตรุจิวงษ์",
      "nameEn": "Warut Chawalitrujiwong"
    }
  ],
  "decorations": []
},
{
  "id": "lunar",
  "name": "ลูน่า",
  "en": "LUNAR",
  "color": "#A6C9EF",
  "birthday": {
    "th": "7 ธันวาคม 2567",
    "en": "7 December 2024"
  },
  "surname": {
    "th": "วีรวัฒโนดมมหาวรรณ์",
    "en": "Weerawatnodom Mahawan"
  },
  "parents": [
    {
      "role": "มารดาติ๊บ",
      "roleEn": "Mother Tip",
      "name": "ทิพนารี วีรวัฒโนดม",
      "nameEn": "Tipnaree Weerawatnodom"
    },
    {
      "role": "มารดาร้าชา",
      "roleEn": "Mother Racha",
      "name": "รชานันท์ มหาวรรณ์",
      "nameEn": "Rachanun Mahawan"
    }
  ],
  "decorations": []
},
{
  "id": "domaii",
  "name": "โดเมียร์",
  "en": "DOMIIA",
  "color": "#D93640",
  "birthday": {
    "th": "12 มกราคม 2568",
    "en": "12 January 2025"
  },
  "surname": {
    "th": "สุขุมพันธนาสารอุดมโภชน์",
    "en": "Sukumpantanasan Udompoch"
  },
  "parents": [
    {
      "role": "แด๊ดดี๊",
      "roleEn": "Daddy",
      "name": "ธนพนธ์ สุขุมพันธนาสาร",
      "nameEn": "Tanapon Sukumpantanasan"
    },
    {
      "role": "ปะป๊า",
      "roleEn": "Papa",
      "name": "พงศภัค อุดมโภชน์",
      "nameEn": "Pongsapak Udompoch"
    }
  ],
  "decorations": []
},
{
  "id": "neona",
  "name": "นีออนน่า",
  "en": "NEONA",
  "color": "#F18EB8",
  "birthday": {
    "th": "3 กุมภาพันธ์ 2568",
    "en": "3 February 2025"
  },
  "surname": {
    "th": "นทีธรช่างคำ",
    "en": "Nateetorn Changkham"
  },
  "parents": [
    {
      "role": "ป๊ากาย",
      "roleEn": "Pa Sky",
      "name": "วงศ์รวี นทีธร",
      "nameEn": "Wongravee Nateetorn"
    },
    {
      "role": "พ่อนิ",
      "roleEn": "Pho Ni",
      "name": "หิรัญกฤษฎิ์ ช่างคำ",
      "nameEn": "Hirunkit Changkham"
    }
  ],
  "decorations": []
},
{"id": "smyle", "name": "สไมล์", "en": "SMYLE", "color": "#92C9EF", "birthday": {"th": "3 กุมภาพันธ์ 2568", "en": "3 February 2025"}, "surname": {"th": "นทีธรช่างคำ", "en": "Nateetorn Changkham"}, "parents": [{"role": "ป๊ากาย", "roleEn": "Pa Sky", "name": "วงศ์รวี นทีธร", "nameEn": "Wongravee Nateetorn"}, {"role": "พ่อนิ", "roleEn": "Pho Ni", "name": "หิรัญกฤษฎิ์ ช่างคำ", "nameEn": "Hirunkit Changkham"}], "decorations": []},
{"id": "wesley", "name": "เวสลีย์", "en": "WESLEY", "color": "#648EC1", "birthday": {"th": "17 กุมภาพันธ์ 2568", "en": "17 February 2025"}, "surname": {"th": "แก้วพันธุ์พงษ์สง่าวรวงศ์", "en": "Kaewpanpong Sangaworawong"}, "parents": [{"role": "ปะป๊าวิลเลี่ยม", "roleEn": "Papa William", "name": "จักรภัทร แก้วพันธุ์พงษ์", "nameEn": "Jakrapatr Kaewpanpong"}, {"role": "ปะป๊าเอส", "roleEn": "Papa Est", "name": "ศุภ สง่าวรวงศ์", "nameEn": "Supha Sangaworawong"}], "decorations": []},
{"id": "metaa", "name": "เมต้า", "en": "METAA", "color": "#98DFCB", "birthday": {"th": "4 มีนาคม 2568", "en": "4 March 2025"}, "surname": {"th": "โอภาสเอี่ยมขจร", "en": "Opas-iamkajorn"}, "parents": [{"role": "ปะป๊า", "roleEn": "Papa", "name": "เมธวิน โอภาสเอี่ยมขจร", "nameEn": "Metawin Opas-iamkajorn"}], "decorations": []},
{"id": "any", "name": "เอนี่", "en": "ANY", "color": "#F6AD72", "birthday": {"th": "14 มีนาคม 2568", "en": "14 March 2025"}, "surname": {"th": "กลิ่นเนียมโบรัชตะสุวรรณ์", "en": "Klinnium Boratchatasuwan"}, "parents": [{"role": "มีมี่", "roleEn": "Mimi", "name": "ทสร กลิ่นเนียม", "nameEn": "Tassorn Klinnium"}, {"role": "นีนี่", "roleEn": "Nini", "name": "ภัทราภัสร์ โบรัชตะสุวรรณ์", "nameEn": "Pattraphus Boratchatasuwan"}], "decorations": []},
{"id": "guinzly", "name": "กวินซ์ลี่", "en": "GUINZLY", "color": "#A67C58", "birthday": {"th": "21 พฤษภาคม 2568", "en": "21 May 2025"}, "surname": {"th": "แสงเงินแคสกี้", "en": "Sangngern Caskey"}, "parents": [{"role": "ป๊อปส์", "roleEn": "Pops", "name": "เวอาห์ แสงเงิน", "nameEn": "Way-ar Sangngern"}, {"role": "ดาด้า", "roleEn": "Dada", "name": "กวิน แคสกี้", "nameEn": "Gawin Caskey"}], "decorations": []},
{"id": "momo", "name": "โมโม่", "en": "MOMO", "color": "#443C87", "birthday": {"th": "30 พฤษภาคม 2568", "en": "30 May 2025"}, "surname": {"th": "คุณาอนุวิทย์ฐิตะฐาน", "en": "Kunaanuwit Thitathan"}, "parents": [{"role": "ป่ะ", "roleEn": "Pa", "name": "ภาคิน คุณาอนุวิทย์", "nameEn": "Pakin Kunaanuwit"}, {"role": "แม้ะ", "roleEn": "Mae", "name": "ฐิภากร ฐิตะฐาน", "nameEn": "Thipakorn Thitathan"}], "decorations": []},
{"id": "ceri", "name": "เซรี่", "en": "CERI", "color": "#9251A0", "birthday": {"th": "27 มิถุนายน 2568", "en": "27 June 2025"}, "surname": {"th": "เกียรตินิรันดร์จันทรวรกาญจน์", "en": "Kiatniran Chantharaworakarn"}, "parents": [{"role": "เดเด๋", "roleEn": "Dede", "name": "ธนบูรณ์ เกียรตินิรันดร์", "nameEn": "Thanaboon Kiatniran"}, {"role": "ลี", "roleEn": "Lee", "name": "ธราธร จันทรวรกาญจน์", "nameEn": "Tharatorn Chantharaworakarn"}], "decorations": []},
{"id": "nilknhake", "name": "นิ้ลเน้ค", "en": "NILKNHAKE", "color": "#24294F", "birthday": {"th": "28 มิถุนายน 2568", "en": "28 June 2025"}, "surname": {"th": "เกิดพันธุ์", "en": "Kirdpan"}, "parents": [{"role": "ป๊า", "roleEn": "Pa", "name": "กรภัทร์ เกิดพันธุ์", "nameEn": "Korapat Kirdpan"}], "decorations": []},
{"id": "rexxa", "name": "เร็กซ่า", "en": "REXXA", "color": "#69432E", "birthday": {"th": "6 เมษายน 2569", "en": "6 April 2026"}, "surname": {"th": "ศิลปสุนทรหรรษา", "en": "Silpasunthorn Hansa"}, "parents": [{"role": "ปู่ปู๊", "roleEn": "Pupu", "name": "พชร ศิลปสุนทร", "nameEn": "Phachara Silpasunthorn"}, {"role": "ปี่ปี๊", "roleEn": "Pipi", "name": "พบธรรม หรรษา", "nameEn": "Phoptham Hansa"}], "decorations": []},
{"id": "vimmy", "name": "วิมมี่", "en": "VIMMY", "color": "#896B55", "birthday": {"th": "18 พฤษภาคม 2569", "en": "18 May 2026"}, "surname": {"th": "จินตานนท์วงศ์ทอง", "en": "Jintanont Wongthong"}, "parents": [{"role": "หม่ามี้", "roleEn": "Mommy", "name": "เบญญาภา จีนประสม", "nameEn": "Benyapa Chinprasom"}, {"role": "หมู่มู้", "roleEn": "Moomoo", "name": "รัตนวดี วงศ์ทอง", "nameEn": "Rattanawadee Wongthong"}], "decorations": []},
{"id": "jewel", "name": "เจเวล", "en": "JEWEL", "color": "#D71930", "birthday": {"th": "25 พฤษภาคม 2569", "en": "25 May 2026"}, "surname": {"th": "ศุภทรัพย์ยู", "en": "Supasap Yu"}, "parents": [{"role": "คุณม๊า", "roleEn": "Ma", "name": "พลอยชมพู ศุภทรัพย์", "nameEn": "Ployshompoo Supasap"}, {"role": "คุณมัม", "roleEn": "Mum", "name": "วริศรา ยู", "nameEn": "Warissara Yu"}], "decorations": []},
{"id": "ponpon", "name": "ป้อนป้อน", "en": "PONPON", "color": "#A65D2C", "birthday": {"th": "10 มิถุนายน 2569", "en": "10 June 2026"}, "surname": {"th": "สุวรรณสถิตย์ธรรมสังคีติ", "en": "Suwansathit Thamsangkeeti"}, "parents": [{"role": "เฮียม่อน", "roleEn": "Hia Mon", "name": "ภูมิสุวรรณ สุวรรณสถิตย์", "nameEn": "Phumisuwan Suwansathit"}, {"role": "โบร๋เก้ด", "roleEn": "Bro Ged", "name": "ภาสวิชญ์ ธรรมสังคีติ", "nameEn": "Pasawit Thamsangkeeti"}], "decorations": []},
{"id": "flarey", "name": "แฟลรี่", "en": "FLAERY", "color": "#24232E", "birthday": {"th": "18 มิถุนายน 2569", "en": "18 June 2026"}, "surname": {"th": "เลิศรัตน์โกสุมภ์ไอย์ดึนเกียรตินิรันดร์พงศ์สถาปัตย์", "en": "Lertratkosum Aydin Kiatniran Pongsathaporn"}, "parents": [{"role": "", "roleEn": "", "name": "ณราวิชญ์ เลิศรัตน์โกสุมภ์", "nameEn": "Naravit Lertratkosum"}, {"role": "", "roleEn": "", "name": "อาเชน ไอย์ดึน", "nameEn": "Archen Aydin"}, {"role": "", "roleEn": "", "name": "ธนบูรณ์ เกียรตินิรันดร์", "nameEn": "Thanaboon Kiatniran"}, {"role": "", "roleEn": "", "name": "พงศภัค พงศ์สถาปัตย์", "nameEn": "Phongphat Pongsathaporn"}], "decorations": []},
{"id": "renjin", "name": "เร็นจิน", "en": "RENJIN", "color": "#303D78", "birthday": {"th": "9 กันยายน 2569", "en": "9 September 2026"}, "surname": {"th": "สุทธิวณิชศักดิ์วิถีพานิชย์", "en": "Sutivanichsak Vitheepanich"}, "parents": [{"role": "ท่านอาจารย์", "roleEn": "Master", "name": "จิรวรรตน์ สุทธิวณิชศักดิ์", "nameEn": "Jirawat Sutivanichsak"}, {"role": "ท่านอาจารย์", "roleEn": "Master", "name": "ธีรเดช วิถีพานิชย์", "nameEn": "Teeradech Vitheepanich"}], "decorations": []}
];

// Display-only student numbers; mascot IDs and saved scores are unchanged.
MASCOTS.forEach(m => { m.studentId = "—"; });
MASCOTS.filter(m => m.birthday?.en && Number.isFinite(Date.parse(m.birthday.en)))
  .sort((a,b) => Date.parse(a.birthday.en)-Date.parse(b.birthday.en) || a.name.localeCompare(b.name,"th"))
  .forEach((m,i) => { m.studentId = String(i+1).padStart(3,"0"); });

const LEVELS = [
  2,4,8,16,32,64,
  128,256,512,1024,2048
];

const SAVE_KEY = "mascot2048_v1";

const SLIDE_MS = 110;

const MAX_QUEUE = 2;

const $ = id => document.getElementById(id);


/* ========================================
   03. SVG MASCOT DECORATIONS
======================================== */

const DECORATIONS = {

  polarBear: `

  <svg viewBox="0 0 100 90">

    <g class="pet-head">

      <circle cx="27" cy="28" r="12"
        fill="#fff"
        stroke="#9cb3c7"
        stroke-width="1.5"/>

      <circle cx="73" cy="28" r="12"
        fill="#fff"
        stroke="#9cb3c7"
        stroke-width="1.5"/>

      <circle cx="27" cy="28" r="6"
        fill="#f5dce5"/>

      <circle cx="73" cy="28" r="6"
        fill="#f5dce5"/>

      <ellipse cx="50" cy="52"
        rx="36" ry="31"
        fill="#fff"
        stroke="#9cb3c7"
        stroke-width="1.5"/>

      <ellipse cx="37" cy="48"
        rx="3.2" ry="4"
        fill="#344351"/>

      <ellipse cx="63" cy="48"
        rx="3.2" ry="4"
        fill="#344351"/>

      <circle cx="38" cy="46"
        r="1" fill="#fff"/>

      <circle cx="64" cy="46"
        r="1" fill="#fff"/>

      <ellipse cx="50" cy="60"
        rx="13" ry="11"
        fill="#edf3f8"/>

      <ellipse cx="50" cy="56"
        rx="5.5" ry="4"
        fill="#344351"/>

      <path d="M50 60V64M43 64Q50 71 57 64"
        stroke="#344351"
        stroke-width="1.5"
        fill="none"
        stroke-linecap="round"/>

      <ellipse cx="27" cy="58"
        rx="6.5" ry="3.8"
        fill="#f4ccd9"/>

      <ellipse cx="73" cy="58"
        rx="6.5" ry="3.8"
        fill="#f4ccd9"/>

    </g>

    <ellipse cx="20" cy="80"
      rx="13" ry="9"
      fill="#fff"
      stroke="#9cb3c7"
      stroke-width="1.4"/>

    <ellipse cx="80" cy="80"
      rx="13" ry="9"
      fill="#fff"
      stroke="#9cb3c7"
      stroke-width="1.4"/>

    <path d="M15 81V85M20 82V86M25 81V85
      M75 81V85M80 82V86M85 81V85"
      stroke="#cad6e0"
      stroke-width="1.3"
      stroke-linecap="round"/>

  </svg>

  `,

  orca: `

  <svg viewBox="0 0 110 90">

    <g class="pet-bubbles">

      <circle cx="10" cy="25" r="5"
        fill="#c3e5fa"
        stroke="#fff"
        stroke-width="1.5"/>

      <circle cx="22" cy="12" r="3.5"
        fill="#d8eeff"/>

      <circle cx="94" cy="16" r="5"
        fill="#c3e5fa"
        stroke="#fff"
        stroke-width="1.5"/>

      <circle cx="104" cy="29" r="2.5"
        fill="#d8eeff"/>

    </g>

    <g class="pet-body">

      <path d="M43 28Q43 8 57 5Q63 14 66 31Z"
        fill="#283642"/>

      <path d="M79 46Q91 49 96 33
        Q103 30 108 31
        Q107 45 100 51
        Q105 55 106 65
        Q93 63 83 56Z"
        fill="#283642"/>

      <path d="M12 51
        C7 28 30 20 51 22
        C75 22 89 39 88 55
        C87 76 64 84 40 79
        C21 76 10 66 12 51Z"
        fill="#283642"
        stroke="#1c2934"
        stroke-width="1.2"/>

      <path d="M13 57Q28 72 48 70
        Q71 69 86 55
        C82 76 63 84 40 79
        Q20 76 13 57Z"
        fill="#fff"/>

      <ellipse cx="34" cy="41"
        rx="13" ry="8"
        transform="rotate(-20 34 41)"
        fill="#fff"/>

      <circle cx="22" cy="51"
        r="3" fill="#101820"/>

      <circle cx="23" cy="50"
        r="1.2" fill="#fff"/>

      <ellipse cx="26" cy="58"
        rx="5" ry="2.5"
        fill="#e8afc3"/>

      <path d="M14 59Q21 64 28 60"
        stroke="#354550"
        stroke-width="1.3"
        fill="none"
        stroke-linecap="round"/>

    </g>

    <g class="pet-fin">

      <path d="M29 67Q18 77 25 87
        Q37 91 47 74Z"
        fill="#283642"
        stroke="#1c2934"/>

      <path d="M66 68Q82 73 83 83
        Q80 91 69 86L57 76Z"
        fill="#283642"
        stroke="#1c2934"/>

    </g>

  </svg>

  `,

  whaleTail: `

  <svg viewBox="0 0 100 90">

    <g class="pet-stars"
      fill="#e7bf68">

      <path d="M17 8Q18 19 29 20
        Q18 21 17 32
        Q16 21 5 20Q16 19 17 8Z"/>

      <path d="M82 4Q83 13 92 14
        Q83 15 82 24
        Q81 15 72 14Q81 13 82 4Z"/>

      <circle cx="34" cy="9" r="2.5"/>
      <circle cx="94" cy="47" r="3"/>
      <circle cx="8" cy="48" r="2.5"/>

    </g>

    <g class="pet-tail">

      <path d="M50 49
        C38 30 19 24 4 26
        C3 48 17 64 35 65
        C44 66 47 77 50 89
        C53 77 56 66 65 65
        C83 64 97 48 96 26
        C81 24 62 30 50 49Z"
        fill="#354b5c"
        stroke="#fff"
        stroke-width="2"
        stroke-linejoin="round"/>

      <path d="M50 50Q47 66 50 79"
        stroke="#6c8799"
        stroke-width="1.5"
        fill="none"/>

      <path d="M10 32Q28 33 40 46
        M60 46Q72 33 90 32"
        stroke="#718b9d"
        stroke-width="2"
        opacity=".5"
        fill="none"
        stroke-linecap="round"/>

    </g>

  </svg>

  `

};


/* ========================================
   04. HELPERS
======================================== */

function escapeHTML(value) {

  return String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#39;"
    })[char]
  );

}

function formatScore(value) {

  return Number(value || 0)
    .toLocaleString("en-US");

}

function getMascot(id) {

  return MASCOTS.find(
    mascot => mascot.id === id
  ) || MASCOTS[0];

}

function mascotName(mascot) {

  return currentLanguage === "en"
    ? mascot.en
    : mascot.name;

}

function clone(value) {

  return JSON.parse(JSON.stringify(value));

}

function createId() {

  return globalThis.crypto?.randomUUID?.()
    || Date.now().toString(36)
    + Math.random().toString(36).slice(2);

}

function wait(ms) {

  return new Promise(
    resolve => setTimeout(resolve,ms)
  );

}

const MASCOT_IMAGES = {
  ceri: {"profile": "IMG_7282.jpeg", "student": "IMG_7296.jpeg", "cover": "IMG_7283.jpeg", "2": "IMG_7287.jpeg", "4": "IMG_7293.jpeg", "8": "IMG_7291.jpeg", "16": "IMG_7290.jpeg", "32": "IMG_7292.jpeg", "64": "IMG_7295.jpeg", "128": "IMG_7294.jpeg", "256": "IMG_7288.jpeg", "512": "IMG_7289.jpeg", "1024": "IMG_7300.jpeg", "2048": "IMG_7285.jpeg"},
  nilknhake: {"profile": "IMG_7330.jpeg", "student": "IMG_7331.jpeg", "cover": "IMG_7329.jpeg", "2": "IMG_7325.jpeg", "4": "IMG_7332.jpeg", "8": "IMG_7333.jpeg", "16": "IMG_7334.jpeg", "32": "IMG_7335.jpeg", "64": "IMG_7336.jpeg", "128": "IMG_7337.jpeg", "256": "IMG_7338.jpeg", "512": "IMG_7326.jpeg", "1024": "IMG_7327.jpeg", "2048": "IMG_7328.jpeg"},
  rexxa: {"profile": "IMG_7358.jpeg", "student": "IMG_7363.jpeg", "cover": "IMG_7359.jpeg", "2": "IMG_7371.jpeg", "4": "IMG_7364.jpeg", "8": "IMG_7370.jpeg", "16": "IMG_7369.jpeg", "32": "IMG_7365.jpeg", "64": "IMG_7362.jpeg", "128": "IMG_7361.jpeg", "256": "IMG_7368.jpeg", "512": "IMG_7367.jpeg", "1024": "IMG_7366.jpeg", "2048": "IMG_7360.jpeg"},
  vimmy: {"profile": "IMG_7396.jpeg", "student": "IMG_7398.jpeg", "cover": "IMG_7397.jpeg", "2": "IMG_7400.jpeg", "4": "IMG_7406.jpeg", "8": "IMG_7401.jpeg", "16": "IMG_7399.jpeg", "32": "IMG_7407.jpeg", "64": "IMG_7409.jpeg", "128": "IMG_7405.jpeg", "256": "IMG_7408.jpeg", "512": "IMG_7404.jpeg", "1024": "IMG_7403.jpeg", "2048": "IMG_7402.jpeg"},
  jewel: {"profile": "IMG_7455.jpeg", "student": "IMG_7445.jpeg", "cover": "IMG_7451.jpeg", "2": "IMG_7439.jpeg", "4": "IMG_7440.jpeg", "8": "IMG_7441.jpeg", "16": "IMG_7447.jpeg", "32": "IMG_7452.jpeg", "64": "IMG_7448.jpeg", "128": "IMG_7444.jpeg", "256": "IMG_7449.jpeg", "512": "IMG_7442.jpeg", "1024": "IMG_7450.jpeg", "2048": "IMG_7443.jpeg"},
  ponpon: {"profile": "IMG_7488.jpeg", "student": "IMG_7478.jpeg", "cover": "IMG_7485.jpeg", "2": "IMG_7483.jpeg", "4": "IMG_7487.jpeg", "8": "IMG_7480.jpeg", "16": "IMG_7481.jpeg", "32": "IMG_7486.jpeg", "64": "IMG_7479.jpeg", "128": "IMG_7482.jpeg", "256": "IMG_7484.jpeg", "512": "IMG_7475.jpeg", "1024": "IMG_7477.jpeg", "2048": "IMG_7476.jpeg"},
  flarey: {"profile": "IMG_7509.jpeg", "student": "38E81542-6659-4EBE-9FA6-59B17744C042.jpeg", "cover": "IMG_7514.jpeg", "2": "IMG_7517.jpeg", "4": "IMG_7519.jpeg", "8": "IMG_7508.jpeg", "16": "IMG_7511.jpeg", "32": "IMG_7521.jpeg", "64": "IMG_7510.jpeg", "128": "IMG_7512.jpeg", "256": "IMG_7518.jpeg", "512": "IMG_7516.jpeg", "1024": "IMG_7513.jpeg", "2048": "IMG_7522.jpeg"},
  renjin: {"profile": "IMG_7550.jpeg", "student": "IMG_7555.jpeg", "cover": "IMG_7549.jpeg", "2": "IMG_7552.jpeg", "4": "IMG_7560.jpeg", "8": "IMG_7551.jpeg", "16": "IMG_7558.jpeg", "32": "IMG_7554.jpeg", "64": "IMG_7561.jpeg", "128": "IMG_7562.jpeg", "256": "IMG_7557.jpeg", "512": "IMG_7556.jpeg", "1024": "IMG_7559.jpeg", "2048": "IMG_7553.jpeg"},

  momo: {"profile": "IMG_7246.jpeg", "student": "IMG_7253.jpeg", "cover": "IMG_7247.jpeg", "2": "IMG_7259.jpeg", "4": "IMG_7257.jpeg", "8": "IMG_7252.jpeg", "16": "IMG_7256.jpeg", "32": "IMG_7255.jpeg", "64": "IMG_7251.jpeg", "128": "IMG_7254.jpeg", "256": "IMG_7258.jpeg", "512": "IMG_7248.jpeg", "1024": "IMG_7249.jpeg", "2048": "IMG_7250.jpeg"},
  guinzly: {"profile": "IMG_7213.jpeg", "student": "IMG_7224.jpeg", "cover": "IMG_7212.jpeg", "2": "IMG_7214.jpeg", "4": "IMG_7225.jpeg", "8": "IMG_7217.jpeg", "16": "IMG_7216.jpeg", "32": "IMG_7218.jpeg", "64": "IMG_7221.jpeg", "128": "IMG_7223.jpeg", "256": "IMG_7222.jpeg", "512": "IMG_7219.jpeg", "1024": "IMG_7215.jpeg", "2048": "IMG_7220.jpeg"},
  jummo: {"profile": "IMG_7169.jpeg", "student": "IMG_7176.jpeg", "cover": "IMG_7168.jpeg", "2": "IMG_7181.jpeg", "4": "IMG_7177.jpeg", "8": "IMG_7170.jpeg", "16": "IMG_7175.jpeg", "32": "IMG_7179.jpeg", "64": "IMG_7182.jpeg", "128": "IMG_7174.jpeg", "256": "IMG_7172.jpeg", "512": "IMG_7178.jpeg", "1024": "IMG_7180.jpeg", "2048": "IMG_7171.jpeg", "4096": "IMG_7173.jpeg"},
  any: {"profile": "S__38846525_0.jpg", "student": "S__38846536_0.jpg", "cover": "S__38846526_0.jpg", "2": "S__38846528_0.jpg", "4": "S__38846527_0.jpg", "8": "S__38846537_0.jpg", "16": "S__38846538_0.jpg", "32": "S__38846539_0.jpg", "64": "S__38846532_0.jpg", "128": "S__38846530_0.jpg", "256": "S__38846534_0.jpg", "512": "S__38846533_0.jpg", "1024": "S__38846529_0.jpg", "2048": "S__38846531_0.jpg"},
  metaa: {"profile": "S__38846509_0.jpg", "student": "S__38846518_0.jpg", "cover": "S__38846510_0.jpg", "2": "S__38846521_0.jpg", "4": "S__38846514_0.jpg", "8": "S__38846515_0.jpg", "16": "S__38846522_0.jpg", "32": "S__38846513_0.jpg", "64": "S__38846517_0.jpg", "128": "S__38846516_0.jpg", "256": "S__38846523_0.jpg", "512": "S__38846520_0.jpg", "1024": "S__38846512_0.jpg", "2048": "S__38846511_0.jpg"},
  wesley: {"profile": "S__38846493_0.jpg", "student": "S__38846496_0.jpg", "cover": "S__38846494_0.jpg", "2": "S__38846506_0.jpg", "4": "S__38846501_0.jpg", "8": "S__38846505_0.jpg", "16": "S__38846502_0.jpg", "32": "S__38846500_0.jpg", "64": "S__38846495_0.jpg", "128": "S__38846503.jpg", "256": "S__38846507_0.jpg", "512": "S__38846497_0.jpg", "1024": "S__38846499_0.jpg", "2048": "S__38846498_0.jpg"},
  smyle: {"profile": "IMG_7049.jpeg", "student": "IMG_7057.jpeg", "cover": "IMG_7050.jpeg", "2": "IMG_7062.jpeg", "4": "IMG_7058.jpeg", "8": "IMG_7052.jpeg", "16": "IMG_7054.jpeg", "32": "IMG_7061.jpeg", "64": "IMG_7059.jpeg", "128": "IMG_7056.jpeg", "256": "IMG_7053.jpeg", "512": "IMG_7060.jpeg", "1024": "IMG_7051.jpeg", "2048": "IMG_7055.jpeg"},
  neona: {"profile": "IMG_7015.jpeg", "student": "IMG_7023.jpeg", "cover": "IMG_7016.jpeg", "2": "IMG_7025.jpeg", "4": "IMG_7027.jpeg", "8": "IMG_7017.jpeg", "16": "IMG_7020.jpeg", "32": "IMG_7022.jpeg", "64": "IMG_7024.jpeg", "128": "IMG_7026.jpeg", "256": "IMG_7021.jpeg", "512": "IMG_7018.jpeg", "1024": "IMG_7014.jpeg", "2048": "IMG_7019.jpeg"},
  domaii: {"profile": "IMG_6975.jpeg", "cover": "IMG_6987.jpeg", "student": "IMG_6988.jpeg", "2": "IMG_6976.jpeg", "4": "IMG_6985.jpeg", "8": "IMG_6979.jpeg", "16": "IMG_6977.jpeg", "32": "IMG_6978.jpeg", "64": "IMG_6980.jpeg", "128": "IMG_6984.jpeg", "256": "IMG_6986.jpeg", "512": "IMG_6982.jpeg", "1024": "IMG_6983.jpeg", "2048": "IMG_6981.jpeg"},
  lunar: {"profile": "IMG_6935.jpeg", "student": "IMG_6948.jpeg", "cover": "IMG_6936.jpeg", "2": "IMG_6937.jpeg", "4": "IMG_6947.jpeg", "8": "IMG_6945.jpeg", "16": "IMG_6946.jpeg", "32": "IMG_6944.jpeg", "64": "IMG_6943.jpeg", "128": "IMG_6941.jpeg", "256": "IMG_6942.jpeg", "512": "IMG_6939.jpeg", "1024": "IMG_6940.jpeg", "2048": "IMG_6938.jpeg"},
  paody: {"profile": "IMG_6899.jpeg", "student": "IMG_6897.jpeg", "cover": "IMG_6900.jpeg", "2": "IMG_6908.jpeg", "4": "IMG_6906.jpeg", "8": "IMG_6895.jpeg", "16": "IMG_6898.jpeg", "32": "IMG_6901.jpeg", "64": "IMG_6896.jpeg", "128": "IMG_6903.jpeg", "256": "IMG_6907.jpeg", "512": "IMG_6905.jpeg", "1024": "IMG_6904.jpeg", "2048": "IMG_6902.jpeg"},
  lykyou: {"profile": "IMG_6860.jpeg", "student": "IMG_6861.jpeg", "cover": "IMG_6873.jpeg", "2": "IMG_6871.jpeg", "4": "IMG_6872.jpeg", "8": "IMG_6869.jpeg", "16": "IMG_6865.jpeg", "32": "IMG_6862.jpeg", "64": "IMG_6867.jpeg", "128": "IMG_6866.jpeg", "256": "IMG_6863.jpeg", "512": "IMG_6868.jpeg", "1024": "IMG_6864.jpeg", "2048": "IMG_6870.jpeg"},
  muvmuv: {"profile": "IMG_6825.jpeg", "student": "IMG_6837.jpeg", "cover": "IMG_6826.jpeg", "2": "IMG_6828.jpeg", "4": "IMG_6836.jpeg", "8": "IMG_6838.jpeg", "16": "IMG_6835.jpeg", "32": "IMG_6831.jpeg", "64": "IMG_6827.jpeg", "128": "IMG_6830.jpeg", "256": "IMG_6832.jpeg", "512": "IMG_6834.jpeg", "1024": "C1F24EBD-08AE-41D4-B854-C218F961E752.jpeg", "2048": "IMG_6829.jpeg"},
  kingman: {"profile": "IMG_6778.jpeg", "student": "IMG_6783.jpeg", "cover": "IMG_6779.jpeg", "2": "IMG_6780.jpeg", "4": "IMG_6781.jpeg", "8": "IMG_6784.jpeg", "16": "IMG_6787.jpeg", "32": "IMG_6789.jpeg", "64": "IMG_6788.jpeg", "128": "IMG_6790.jpeg", "256": "IMG_6791.jpeg", "512": "IMG_6785.jpeg", "1024": "IMG_6786.jpeg", "2048": "IMG_6782.jpeg"},
  samruay: {"profile": "IMG_6744.jpeg", "student": "IMG_6748.jpeg", "cover": "IMG_6745.jpeg", "2": "IMG_6755.jpeg", "4": "IMG_6756.jpeg", "8": "IMG_6751.jpeg", "16": "IMG_6747.jpeg", "32": "IMG_6746.jpeg", "64": "IMG_6750.jpeg", "128": "IMG_6754.jpeg", "256": "IMG_6757.jpeg", "512": "IMG_6752.jpeg", "1024": "IMG_6753.jpeg", "2048": "IMG_6749.jpeg"},
  lookkhunnoo: {"profile": "IMG_6719.jpeg", "student": "IMG_6716.jpeg", "cover": "IMG_6713.jpeg", "2": "IMG_6715.jpeg", "4": "IMG_6717.jpeg", "8": "IMG_6714.jpeg", "16": "IMG_6710.jpeg", "32": "IMG_6711.jpeg", "64": "IMG_6709.jpeg", "128": "IMG_6712.jpeg", "256": "IMG_6720.jpeg", "512": "IMG_6721.jpeg", "1024": "IMG_6722.jpeg", "2048": "IMG_6718.jpeg"},
  babii: {"profile": "IMG_6674.jpeg", "student": "IMG_6669.jpeg", "cover": "IMG_6675.jpeg", "2": "IMG_6681.jpeg", "4": "IMG_6680.jpeg", "8": "IMG_6679.jpeg", "16": "IMG_6670.jpeg", "32": "IMG_6673.jpeg", "64": "IMG_6668.jpeg", "128": "IMG_6672.jpeg", "256": "IMG_6677.jpeg", "512": "IMG_6676.jpeg", "1024": "IMG_6678.jpeg", "2048": "IMG_6671.jpeg"},
  avocean: {"profile": "IMG_6616.jpeg", "student": "IMG_6647.jpeg", "cover": "IMG_6617.jpeg", "2": "IMG_6624.jpeg", "4": "IMG_6623.jpeg", "8": "IMG_6619.jpeg", "16": "IMG_6618.jpeg", "32": "IMG_6622.jpeg", "64": "IMG_6646.jpeg", "128": "IMG_6648.jpeg", "256": "IMG_6649.jpeg", "512": "IMG_6621.jpeg", "1024": "IMG_6625.jpeg", "2048": "IMG_6620.jpeg"},
  tomafox: {"profile": "IMG_6578.jpeg", "student": "IMG_6589.jpeg", "cover": "IMG_6579.jpeg", "2": "IMG_6581.jpeg", "4": "IMG_6585.jpeg", "8": "IMG_6586.jpeg", "16": "IMG_6584.jpeg", "32": "IMG_6582.jpeg", "64": "IMG_6591.jpeg", "128": "IMG_6583.jpeg", "256": "IMG_6590.jpeg", "512": "IMG_6588.jpeg", "1024": "IMG_6580.jpeg", "2048": "IMG_6587.jpeg"},
  jaidee: {"profile": "IMG_6551.jpeg", "student": "IMG_6547.jpeg", "cover": "IMG_6545.jpeg", "2": "IMG_6550.jpeg", "4": "IMG_6549.jpeg", "8": "IMG_6546.jpeg", "16": "IMG_6541.jpeg", "32": "IMG_6540.jpeg", "64": "IMG_6539.jpeg", "128": "IMG_6542.jpeg", "256": "IMG_6552.jpeg", "512": "IMG_6544.jpeg", "1024": "IMG_6543.jpeg", "2048": "IMG_6548.jpeg"},
  yuzumumu: {"profile": "IMG_6506.jpeg", "cover": "IMG_6499.jpeg", "student": "IMG_6502.jpeg", "4": "IMG_6501.jpeg", "2": "IMG_6504.jpeg", "8": "IMG_6507.jpeg", "16": "IMG_6500.jpeg", "32": "IMG_6494.jpeg", "64": "IMG_6496.jpeg", "128": "IMG_6497.jpeg", "256": "IMG_6498.jpeg", "512": "IMG_6505.jpeg", "1024": "IMG_6503.jpeg", "2048": "IMG_6495.jpeg"},
  permpoon: {
    "cover": "IMG_6456.jpeg",
    "student": "IMG_6462.jpeg",
    "profile": "63517158-92D0-44A9-8B18-A6231AC2F71B.jpeg",
    "2": "IMG_6466.jpeg",
    "4": "IMG_6468.jpeg",
    "8": "IMG_6467.jpeg",
    "16": "IMG_6463.jpeg",
    "32": "IMG_6459.jpeg",
    "64": "IMG_6470.jpeg",
    "128": "IMG_6458.jpeg",
    "256": "IMG_6465.jpeg",
    "512": "IMG_6471.jpeg",
    "1024": "IMG_6461.jpeg",
    "2048": "E71BA51F-42E7-42EF-B334-3F2C0FE41EBF.jpeg"
},
  mrsaturnworld: {
    "cover": "IMG_6401.jpeg",
    "profile": "IMG_6405.jpeg",
    "student": "IMG_6395.jpeg",
    "2": "IMG_6394.jpeg",
    "4": "IMG_6400.jpeg",
    "8": "IMG_6397.jpeg",
    "16": "IMG_6398.jpeg",
    "32": "IMG_6392.jpeg",
    "64": "IMG_6399.jpeg",
    "128": "IMG_6396.jpeg",
    "256": "IMG_6406.jpeg",
    "512": "IMG_6402.jpeg",
    "1024": "IMG_6403.jpeg",
    "2048": "IMG_6404.jpeg"
  },
  nongnooong: {
    "cover": "IMG_6370.jpeg",
    "profile": "8E76EA06-B457-4335-8E43-E1ABA82B7A88.jpeg",
    "student": "7412DC28-9952-438D-A646-7C460E9AC0E6.jpeg",
    "2": "A2B10DE6-91E6-4F29-A126-76785E1C64FD.jpeg",
    "4": "@r07qxo  - R⤓Download.jpeg",
    "8": "38D3C542-0FED-40B2-A8CE-4C7F7CE191AD.jpeg",
    "16": "0DE6E1C1-4681-4F92-8250-1C9A0647659C.jpeg",
    "32": "2620E19D-7D86-4CC5-AFC6-66C7D415F83A.jpeg",
    "64": "3603CED4-94FB-4DA8-AE0E-D0BA491930FB.jpeg",
    "128": "383539A7-B16E-4EF4-9794-056625AD9CC3.jpeg",
    "256": "C3D3E22D-7934-4E9D-B3C9-4869D7D41A7E.jpeg",
    "512": "0940C9FD-A5C1-48D7-B00D-6EB28465D879.jpeg",
    "1024": "351C0DF5-4614-49B5-959E-3E579F70D9F7.jpeg",
    "2048": "5925AC8C-E29A-4FD3-9AE6-0715C327C023.jpeg"
},
  polcasan: {
    cover: "IMG_6308.jpeg",
    profile: "07C074C9-5D0F-40F8-8200-B285C5A7CA1E.jpeg",
    student: "IMG_6316.jpeg",
    2: "IMG_6310.jpeg",
    4: "IMG_6309.jpeg",
    8: "IMG_6311.jpeg",
    16: "IMG_6313.jpeg",
    32: "IMG_6317.jpeg",
    64: "IMG_6319.jpeg",
    128: "IMG_6322.jpeg",
    256: "IMG_6320.jpeg",
    512: "IMG_6324.jpeg",
    1024: "IMG_6321.jpeg",
    2048: "IMG_6323.jpeg"
  }
};

function imagePath(id,type) {

  const filename = MASCOT_IMAGES[id]?.[type] || `${type}.jpg`;

  return id === "yuzumumu" ? `images/${filename}` : `images/${({lookkhunnoo:"Lookkhunnoo",metaa:"meta",guinzly:"guinzy",flarey:"flaery"}[id] || id)}/${filename}`;

}

function handleImageError(image) {

  const fallback = image.dataset.fallback;

  if (fallback) {

    image.removeAttribute("data-fallback");

    image.src = fallback;

  } else {

    image.remove();

  }

}

function photoHTML(id,type = "cover") {

  const mascot = getMascot(id);

  const fallback = typeof type === "number"

    ? `<span style="font-size:24px">${type}</span>`

    : `<svg viewBox="0 0 64 64">

        <circle cx="15" cy="16"
          r="10" fill="currentColor"/>

        <circle cx="49" cy="16"
          r="10" fill="currentColor"/>

        <ellipse cx="32" cy="34"
          rx="25" ry="23"
          fill="currentColor"/>

        <circle cx="23" cy="32"
          r="3" fill="#7896b4"/>

        <circle cx="41" cy="32"
          r="3" fill="#7896b4"/>

        <ellipse cx="32" cy="41"
          rx="5" ry="3.5"
          fill="#7896b4"/>

        <path d="M26 46Q32 51 38 46"
          fill="none"
          stroke="#7896b4"
          stroke-width="2"/>

      </svg>`;

  const fallbackPath =
    type === "profile" || type === "student"
      ? imagePath(mascot.id,"cover")
      : "";

  return `

    <div class="photo"
      style="--photo-color:${masotColor(mascot)}">

      <div class="photo-fallback">
        ${fallback}
      </div>

      <img
        src="${imagePath(mascot.id,type)}"
        data-fallback="${fallbackPath}"
        alt=""
        draggable="false"
        decoding="sync"
        onerror="handleImageError(this)">

    </div>

  `;

}

function masotColor(mascot) {

  return mascot.color;

}


/* ========================================
   05. SAVE DATA
======================================== */

function loadSave() {

  const defaults = {

    playerId: createId(),
    playerName: "",
    playerTitle: "",
    avatarMascot: "polcasan",
    games: {},
    records: [],
    collections: {}

  };

  try {

    const old = JSON.parse(
      localStorage.getItem(SAVE_KEY) || "null"
    );

    if (!old) return defaults;

    const result = {

      ...defaults,
      ...old,

      games: old.games || {},

      records: Array.isArray(old.records)
        ? old.records
        : [],

      collections: old.collections || {}

    };

    Object.entries(result.games)
      .forEach(([id,stored]) => {

        const unlocked = new Set([

          ...(result.collections[id] || []),

          ...(stored.unlocked || [])

        ]);

        result.collections[id] = [...unlocked];

      });

    return result;

  } catch(error) {

    return defaults;

  }

}

let save = loadSave();

function persist() {

  try {

    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify(save)
    );

  } catch(error) {

    console.warn("Cannot save game",error);

  }

}


/* ========================================
   06. RUNTIME STATE
======================================== */

let currentPage = "home";

let currentMascot = null;

let pendingMascot = null;

let game = null;

let busy = false;

let moveQueue = [];

let gameSession = 0;

let tileCounter = 0;

let queueFrame = null;

let rankingFilter = "all";
let rankingMode = "solo";
let rankingPeriod = "all";
let periodRecords = [];
let periodKey = "";
let periodStatus = "idle";
let periodRequest = 0;
let periodPending = false;

// Ranking data is refreshed frequently and never relies on an old page cache.
const rankingCache = new Map();
const RANK_REFRESH_MS = 300000;
async function getRankingData(period = 'all', force = false) {
  if (force) rankingCache.delete(period);

  const old = rankingCache.get(period);
  if (old && Date.now() - old.time < RANK_REFRESH_MS) return old.promise;

  const entry = {time: Date.now(), promise: null};
  entry.promise = (async () => {
    const response = await fetch(
      '/api/leaderboard?period=' + encodeURIComponent(period) + '&_=' + Date.now(),
      {cache: 'no-store', headers: {'Cache-Control': 'no-cache'}}
    );
    if (!response.ok) throw Error('offline');
    const data = await response.json();
    if (!Array.isArray(data.records)) throw Error('invalid');
    return data;
  })();

  rankingCache.set(period, entry);
  try {
    return await entry.promise;
  } catch (error) {
    if (rankingCache.get(period) === entry) rankingCache.delete(period);
    throw error;
  }
}

async function refreshPeriod() {
  if (rankingPeriod === "all" || periodPending) return;
  const selected = rankingPeriod;
  const token = ++periodRequest;
  periodPending = true;
  try {
    const data = await getRankingData(selected);
    if (!Array.isArray(data.records) || data.period !== selected || !data.periodKey) throw Error('invalid');
    if (token !== periodRequest || selected !== rankingPeriod) return;
    periodRecords = data.records;
    periodKey = data.periodKey;
    periodStatus = "ready";
  } catch(e) {
    if (token !== periodRequest) return;
    if (periodStatus !== "ready") { periodStatus = "error"; periodRecords = []; periodKey = ""; }
  } finally {
    if (token === periodRequest) {
      periodPending = false;
      if (currentPage === 'ranking') renderRanking();
    }
  }
}
function setRankingPeriod(value) {
  if (!['all','week','month'].includes(value)) return;
  rankingPeriod = value;
  periodRequest++;
  periodPending = false;
  periodRecords = [];
  periodKey = "";
  periodStatus = "loading";
  renderRanking();
  refreshPeriod();
}
function periodDateLabel() {
  if (!periodKey || rankingPeriod === 'all') return '';
  const start = new Date(periodKey + (rankingPeriod === 'month' ? '-01' : '') + 'T00:00:00+07:00');
  const end = new Date(start);
  if (rankingPeriod === 'week') end.setTime(start.getTime()+6*86400000);
  else {
    const [y,m] = periodKey.split('-').map(Number);
    end.setTime(Date.UTC(y,m,0)-7*3600000);
  }
  const fmt = d => d.toLocaleDateString(currentLanguage==='th'?'th-TH':'en-GB',{timeZone:'Asia/Bangkok',day:'numeric',month:'short',year:'numeric'});
  return fmt(start)+' – '+fmt(end)+(currentLanguage==='th'?' (เวลาไทย)':' (Thailand time)');
}

let rankingReturn = "home";

let collectionFilter = MASCOTS[0].id;

let selectedAvatar = save.avatarMascot;

const tileElements = new Map();

const preloadedImages = new Map();

const buttonTimers = new WeakMap();


/* ========================================
   07. LANGUAGE SYSTEM
======================================== */

function applyStaticLanguage() {

  document.documentElement.lang =
    currentLanguage;

  document.querySelectorAll("[data-i18n]")
    .forEach(element => {

      element.textContent =
        t(element.dataset.i18n);

    });

  document.querySelectorAll("[data-placeholder]")
    .forEach(element => {

      element.placeholder =
        t(element.dataset.placeholder);

    });

  document.querySelectorAll("[data-language]")
    .forEach(button => {

      const active =
        button.dataset.language === currentLanguage;

      button.classList.toggle("active",active);

      button.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

}

function setLanguage(language) {

  if (!["th","en"].includes(language)) return;

  currentLanguage = language;

  try {

    localStorage.setItem(
      LANGUAGE_KEY,
      language
    );

  } catch(error) {}

  applyStaticLanguage();

  renderHome();

  renderRanking();

  renderCollection();

  renderProfile();

  if (currentMascot && game) {

    renderGameHeader();

    renderScores();

    renderGameMessage();

  }

  if (!$("profileModal").classList.contains("hidden")) {

    renderAvatarOptions();

  }

  if (!$("messageModal").classList.contains("hidden")) {

    $("messageTitle").textContent = t("winTitle");

    $("messageText").textContent = t("winText");

  }

}


/* ========================================
   08. RECORDS
======================================== */

let onlineRecords = [];
let onlineReady = false;
let onlineRefreshBusy = false;
let onlineBusy = false;
let profileBusy = false;
function onlineSecret(){ if(!save.onlineSecret){save.onlineSecret=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');persist();} return save.onlineSecret; }
async function onlinePost(action,extra){const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);try{const r=await fetch('/api/leaderboard',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json','Cache-Control':'no-cache'},body:JSON.stringify({action,id:save.playerId,secret:onlineSecret(),...extra}),signal:controller.signal});const b=await r.json();if(!r.ok||b.ok===false||b.error)throw Error(b.error||'server');return b;}finally{clearTimeout(timeout);}}
async function refreshOnline(force = true){
  if (onlineRefreshBusy) return false;
  onlineRefreshBusy = true;
  try {
    const b = await getRankingData('all', force);
    if (!Array.isArray(b.records)) throw Error('invalid');
    onlineRecords = b.records;
    onlineReady = true;
    if (currentPage === 'home') renderHome();
    if (currentPage === 'ranking') renderRanking();
    if (currentPage === 'game') renderScores();
    return true;
  } catch (e) {
    console.warn('Online ranking refresh failed:', e.message);
    return false;
  } finally {
    onlineRefreshBusy = false;
  }
}
let syncTimer;
function queueScoreSync(){if(syncTimer)return;syncTimer=setTimeout(()=>{syncTimer=null;void syncAllCloudData(true);},60000);}
async function syncOnline(){
  if(onlineBusy||profileBusy||!save.onlineRegistered||!save.playerId||!save.onlineSecret)return false;
  onlineBusy=true;
  try{
    const best=new Map();
    for(const r of save.records){
      if(r.playerId!==save.playerId||!MASCOTS.some(m=>m.id===r.mascotId))continue;
      const score=Number(r.score);
      if(Number.isSafeInteger(score)&&score>0&&score%4===0&&score<=100000000){
        best.set(r.mascotId,Math.max(best.get(r.mascotId)||0,score));
      }
    }
    if(best.size) await onlinePost('score',{records:[...best].map(([mascotId,score])=>({mascotId,score}))});
    return true;
  }catch(e){
    console.warn('Solo score sync failed:',e.message);
    return false;
  }finally{
    onlineBusy=false;
  }
}

// One shared refresh path for solo scores, room scores, MVP and daily missions.
let allCloudSyncBusy=false;
async function syncAllCloudData(force=true){
  if(allCloudSyncBusy)return false;
  allCloudSyncBusy=true;
  let ok=true;
  try{
    // Recover a pre-account local backup before cloud snapshots replace local room data.
    if(save?.onlineRegistered&&save?.accountUsername)await recoverLegacyBackupIfAvailable();

    // READ FIRST: public cloud rankings must render even if this device's
    // authenticated score-upload session is expired or rejected.
    const soloLoaded=await refreshOnline(true);
    if(!soloLoaded)ok=false;

    if(window.TeamBattle && typeof window.TeamBattle.syncCloudRoomState==='function'){
      const roomLoaded=await window.TeamBattle.syncCloudRoomState(!!force);
      if(!roomLoaded)ok=false;
    }

    // WRITE AFTER READ: upload this profile's local best scores only after
    // the canonical cloud snapshot has already been requested.
    if(save?.onlineRegistered){
      const soloSaved=await syncOnline();
      if(!soloSaved)ok=false;
      else if(save.records?.some(r=>r.playerId===save.playerId)){
        const refreshed=await refreshOnline(true);
        if(!refreshed)ok=false;
      }
    }

    if(currentPage==='ranking'){
      if(rankingMode==='solo' && rankingPeriod!=='all'){
        rankingCache.delete(rankingPeriod);
        await refreshPeriod();
      }else if(rankingMode==='team' && window.TeamBattle?.renderMainRanking){
        window.TeamBattle.renderMainRanking('rankingList',true);
      }
    }
    return ok;
  }finally{
    allCloudSyncBusy=false;
  }
}
window.addEventListener('online',()=>void syncAllCloudData(true));

function getRecords(id = "all") {
  // Once the server has responded, the online leaderboard is authoritative.
  // Local records are used only as an offline fallback, never to overwrite
  // a newer/reset server result on an already-used browser.
  const source = onlineReady
    ? onlineRecords
    : save.records.filter(r => r.playerId === save.playerId);

  return source
    .filter(record =>

      Number.isFinite(Number(record.score))

      && MASCOTS.some(
        mascot => mascot.id === record.mascotId
      )

      && (
        id === "all"
        || record.mascotId === id
      )

    )

    .slice()

    .sort((a,b) =>

      Number(b.score) - Number(a.score)

      || Number(a.date || 0)
      - Number(b.date || 0)

    );

}

function getChampion(id = "all") {

  return getRecords(id)[0] || null;

}

function getPersonalBest(id) {
  if(!save.playerId)return 0;
  const own=[...onlineRecords,...save.records].filter(r=>r.playerId===save.playerId&&(id==='all'||r.mascotId===id)&&legacyValidSoloScore(r.mascotId,Number(r.score)));
  return own.reduce((best,r)=>Math.max(best,Number(r.score)),0);
}

function playerDisplayName(person = save) {
  return [person.playerTitle, person.playerName || person.name].filter(Boolean).join(currentLanguage === "en" ? " " : "");
}

function taughtBy(record) { return recordName(record); }
function teacherOf(mascot, record) { return currentLanguage === "th" ? "คนที่สอนหลาน" + mascotName(mascot) + " คือ " + recordName(record) : mascotName(mascot) + " is taught by " + recordName(record); }
function byMascotName(a,b) { return mascotName(a).localeCompare(mascotName(b), currentLanguage === "th" ? "th" : "en"); }
function recordName(record) {

  return (record && playerDisplayName(record))
    || t("grandma");

}

function updateRecord() {

  if (!game || !currentMascot) return;

  if (game.score <= 0) return;

  const existing = save.records.find(

    record =>
      record.playerId === save.playerId

      && record.mascotId === currentMascot.id

  );

  if (existing) {

    existing.playerName = save.playerName;
    existing.playerTitle = save.playerTitle;

    existing.avatarMascot = save.avatarMascot;

    if (game.score > existing.score) {

      existing.score = game.score;

      existing.date = Date.now();
      queueScoreSync();

    }

  } else {

    save.records.push({

      playerId: save.playerId,

      playerName: save.playerName,
      playerTitle: save.playerTitle,

      avatarMascot: save.avatarMascot,

      mascotId: currentMascot.id,

      score: game.score,

      date: Date.now()

    });
    queueScoreSync();

  }

}


/* ========================================
   09. NAVIGATION
======================================== */

function clearQueue() {

  moveQueue = [];

  if (queueFrame !== null) {

    cancelAnimationFrame(queueFrame);

    queueFrame = null;

  }

}

function showPage(page) {
  if (page === currentPage) return;

  if (currentPage === "game"
    && page !== "game") {

    clearQueue();

    saveGame();

  }

  currentPage = page;
  reportActivity("heartbeat");
  document.body.classList.toggle("kingman-theme", page === "game" && currentMascot?.id === "kingman");
  document.body.classList.toggle("muvmuv-theme", page === "game" && currentMascot?.id === "muvmuv");
  document.body.classList.toggle("domaii-theme", page === "game" && currentMascot?.id === "domaii");
  document.body.classList.toggle("smyle-theme", page === "game" && currentMascot?.id === "smyle");
  document.body.classList.toggle("wesley-theme", page === "game" && currentMascot?.id === "wesley");
  document.body.classList.toggle("metaa-theme", page === "game" && currentMascot?.id === "metaa");
  document.body.classList.toggle("any-theme", page === "game" && currentMascot?.id === "any");
  document.body.classList.toggle("jummo-theme", page === "game" && currentMascot?.id === "jummo");
  document.body.classList.toggle("guinzly-theme", page === "game" && currentMascot?.id === "guinzly");
  document.body.classList.toggle("ceri-theme", page === "game" && currentMascot?.id === "ceri");
  document.body.classList.toggle("nilknhake-theme", page === "game" && currentMascot?.id === "nilknhake");
  document.body.classList.toggle("rexxa-theme", page === "game" && currentMascot?.id === "rexxa");
  document.body.classList.toggle("vimmy-theme", page === "game" && currentMascot?.id === "vimmy");
  document.body.classList.toggle("jewel-theme", page === "game" && currentMascot?.id === "jewel");
  document.body.classList.toggle("ponpon-theme", page === "game" && currentMascot?.id === "ponpon");
  document.body.classList.toggle("flarey-theme", page === "game" && currentMascot?.id === "flarey");
  document.body.classList.toggle("renjin-theme", page === "game" && currentMascot?.id === "renjin");
  document.body.classList.toggle("momo-theme", page === "game" && currentMascot?.id === "momo");
  document.body.classList.toggle("neona-theme", page === "game" && currentMascot?.id === "neona");
  document.body.classList.toggle("lunar-theme", page === "game" && currentMascot?.id === "lunar");
  document.body.classList.toggle("paody-theme", page === "game" && currentMascot?.id === "paody");
  document.body.classList.toggle("lykyou-theme", page === "game" && currentMascot?.id === "lykyou");
  document.body.classList.toggle("samruay-theme", page === "game" && currentMascot?.id === "samruay");
  document.body.classList.toggle("lookkhunnoo-theme", page === "game" && currentMascot?.id === "lookkhunnoo");
  document.body.classList.toggle("babii-theme", page === "game" && currentMascot?.id === "babii");
  document.body.classList.toggle("avocean-theme", page === "game" && currentMascot?.id === "avocean");
  document.body.classList.toggle("tomafox-theme", page === "game" && currentMascot?.id === "tomafox");
  document.body.classList.toggle("jaidee-theme", page === "game" && currentMascot?.id === "jaidee");
  document.body.classList.toggle("yuzumumu-theme", page === "game" && currentMascot?.id === "yuzumumu");
  document.body.classList.toggle("permpoon-theme", page === "game" && currentMascot?.id === "permpoon");
  document.body.classList.toggle("polcasan-theme", page === "game" && currentMascot?.id === "polcasan");
  document.body.classList.toggle("nongnooong-theme", page === "game" && currentMascot?.id === "nongnooong");
  document.body.classList.toggle("mrsaturnworld-theme", page === "game" && currentMascot?.id === "mrsaturnworld");

  document.querySelectorAll(".page")
    .forEach(element => {

      element.classList.toggle(
        "active",
        element.id === page + "Page"
      );

    });

  document.querySelectorAll(".nav-button")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.page === page
      );

    });

  $("bottomNav").classList.toggle(
    "hidden",
    page === "game"
  );

  if (page === "home") { renderHome(); void syncAllCloudData(true);  }

  if (page === "ranking") { renderRanking(); void syncAllCloudData(true); if(rankingMode==='solo') refreshPeriod(); }

  if (page === "profile") renderProfile();

  if (page === "collection") renderCollection();

  window.scrollTo(0,0);

}


/* ========================================
   10. HOME
======================================== */


const renderedMarkup = new WeakMap();
function stableHTML(element, markup) {
  if (renderedMarkup.get(element) === markup) return;
  element.innerHTML = markup;
  renderedMarkup.set(element, markup);
}
function stableText(element, value) {
  value = String(value ?? '');
  if (element.textContent !== value) element.textContent = value;
}
function renderHomeChampions() {
  const th = currentLanguage === 'th';
  const seen = new Set();
  const top = onlineRecords.filter(r => MASCOTS.some(m => m.id === r.mascotId) && Number.isFinite(Number(r.score)) && Number(r.score) > 0)
    .slice().sort((a,b) => Number(b.score)-Number(a.score) || Number(a.date||0)-Number(b.date||0) || String(a.playerId).localeCompare(String(b.playerId)) || a.mascotId.localeCompare(b.mascotId))
    .filter(r => { if(seen.has(r.mascotId)) return false; seen.add(r.mascotId); return true; }).slice(0,3);
  ['world','secondWorld','thirdWorld'].forEach((prefix,i) => {
    const c = top[i];
    stableText($(prefix+'Name'), c ? mascotName(getMascot(c.mascotId)) : onlineReady ? t('noChampion') : (th?'รอข้อมูลออนไลน์':'Waiting for online data'));
    stableText($(prefix+'Mascot'), c ? taughtBy(c) : '');
    stableText($(prefix+'Score'), c ? formatScore(c.score) : '—');
    stableHTML($(prefix+'Avatar'), c ? photoHTML(c.avatarMascot || c.mascotId,'profile') : '');
    stableHTML($(prefix+'MascotPhoto'), c ? photoHTML(c.mascotId,'cover') : '');
  });
}

function updateHomeGrid(grid, markup) {
  if (renderedMarkup.get(grid) === markup) return;
  const template = document.createElement('template');
  template.innerHTML = markup;
  const old = new Map([...grid.children].filter(el=>el.dataset.mascot).map(el=>[el.dataset.mascot,el]));
  const desired = [...template.content.children].map(next=>{
    const existing=old.get(next.dataset.mascot);
    if (!existing) return next;
    for(const selector of ['.mascot-position','.mascot-name','.mascot-en','.record-label','.record-name','.record-score']) {
      const a=existing.querySelector(selector), b=next.querySelector(selector);
      if(a&&b){stableText(a,b.textContent);if(a.className!==b.className)a.className=b.className;}
    }
    return existing;
  });
  const keep=new Set(desired);
  for(const child of [...grid.children]) if(!keep.has(child)) child.remove();
  desired.forEach((child,i)=>{if(grid.children[i]!==child)grid.insertBefore(child,grid.children[i]||null);});
  renderedMarkup.set(grid,markup);
}
function renderHome() {
  renderHomeChampions();

  stableHTML($("homeAvatar"), photoHTML(save.avatarMascot,"profile"));

  const query = $("mascotSearch").value
    .trim()
    .toLowerCase();

  const sorted = [...MASCOTS].sort((a,b) =>

    (getChampion(b.id)?.score || 0)

    -

    (getChampion(a.id)?.score || 0)

  );

  const filtered = sorted

    .map((mascot,index) => ({

      mascot,
      rank:index + 1

    }))

    .filter(({mascot}) =>

      (mascot.name + " " + mascot.en)
        .toLowerCase()
        .includes(query)

    );

  if (!filtered.length) {

    stableHTML($("mascotGrid"), `

      <div class="empty-state"
        style="grid-column:1/-1">

        ${t("noResults")}

      </div>

    `);

    return;

  }

  updateHomeGrid($("mascotGrid"), filtered

    .map(({mascot,rank}) => {

      const best = getChampion(mascot.id);

      return `

        <button class="mascot-card" data-mascot="${mascot.id}"
          onclick="selectMascot('${mascot.id}')">

          ${photoHTML(mascot.id,"cover")}

          <div class="mascot-position
            ${rank === 1 && best ? "first" : ""}">

            ${rank}

          </div>

          <div class="mascot-name">

            ${escapeHTML(mascotName(mascot))}

          </div>

          <div class="mascot-en">

            ${currentLanguage === "th"
              ? escapeHTML(mascot.en.toUpperCase())
              : escapeHTML(mascot.name)}

          </div>

          <div class="record">

            <div class="record-label">

              ${t("mascotChampion")}

            </div>

            <div class="record-name">

              ${best
                ? escapeHTML(recordName(best))
                : t("noChampion")}

            </div>

            <div class="record-score">

              ${formatScore(best?.score)}

            </div>

          </div>

        </button>

      `;

    }).join(""));

}


/* ========================================
   11. STUDENT CARD
======================================== */

function renderStudentCard() {

  if (!currentMascot) return;

  const mascot = currentMascot;
  $("studentCard").classList.toggle("lykyou-card", ["lykyou","flarey"].includes(mascot.id));
  const palette = {ceri:["#9251A0", "#FFF8D5", "#55376D", "#F5D65D"],nilknhake:["#24294F", "#FFF8F1", "#24294F", "#B52C38"],rexxa:["#69432E", "#DDF4F7", "#69432E", "#70C5D8"],vimmy:["#896B55", "#FFF8E5", "#79503B", "#F1E59A"],jewel:["#D71930", "#F5F0E5", "#85483E", "#EAB5A6"],ponpon:["#A65D2C", "#FAF7F4", "#754624", "#C58A50"],flarey:["#24232E", "#FAF8F4", "#24232E", "#CE1735"],renjin:["#303D78", "#F4E9DC", "#171619", "#EAB064"],momo:["#443C87", "#F5F7F5", "#443C87", "#91B744"],guinzly:["#A67C58", "#F3E5D5", "#795537", "#9475C5"],jummo:["#294A91", "#FFF0B2", "#294A91", "#E85B60"],any:["#F6AD72", "#FFE4CD", "#594438", "#C9B5E5"],metaa:["#98DFCB", "#E4F7F0", "#4B4D53", "#98DFCB"],wesley:["#648EC1", "#FFFDF8", "#493A32", "#DDB78D"],smyle:["#92C9EF", "#EAF6FF", "#526E91", "#FFD34E"],neona:['#29282D','#FCE5EF','#29282D','#F18EB8'],domaii:['#29282D','#F9E8E8','#29282D','#D93640'],lunar:['#292929','#FFF9E9','#292929','#A6C9EF'],paody:['#D94D53','#FFF5E5','#994047','#83B76A'],lykyou:['#383B45','#E9EDF2','#383B45','#94CEE8'],muvmuv:['#E58B45','#FFF0E5','#965834','#F3B4CB'],kingman:['#987146','#F5EBD9','#765332','#A3BD77'],samruay:['#383431','#F5E8D3','#514237','#E7BD60'],lookkhunnoo:['#777580','#F2EEF0','#514B56','#E8A6C5'],babii:['#78AD51','#FCE5EE','#527B39','#F2A8C4'],avocean:['#8270AB','#E8F2DC','#436D59','#A8CD8B'],tomafox:['#C73D36','#FFF1E8','#783D35','#749B50'],jaidee:['#DDA52C','#FFF8DC','#80601F','#85AB65'],yuzumumu:['#35302D','#FFF3E5','#35302D','#ED9748'],polcasan:['#26343F','#F0F8FF','#26343F','#A5CFEF'],nongnooong:['#B9632D','#FFF2DF','#8B451E','#F0BA86'],mrsaturnworld:['#80578F','#F9EFF9','#694379','#B5E0EE'],permpoon:['#287572','#EAF8F5','#205F5D','#F8D859']}[mascot.id] || ['#52677d','#ffffff','#42566b',mascot.color];
  ['head','body','ink','edge'].forEach((k,i)=>$('studentCard').style.setProperty('--card-'+k,palette[i]));
  $("studentCard").innerHTML = `

    <div class="school-header">

      <svg class="school-logo"
        viewBox="0 0 44 48">

        <path d="M22 2L41 9V24
          Q41 38 22 46
          Q3 38 3 24V9Z"
          fill="#fff"/>

        <path d="M22 6L37 12V24
          Q37 35 22 41
          Q7 35 7 24V12Z"
          fill="var(--card-head)"/>

        <path d="M12 18Q17 15 22 19
          Q27 15 32 18V29
          Q27 26 22 30
          Q17 26 12 29Z"
          fill="#fff"/>

        <path d="M22 19V30"
          stroke="var(--card-head)"/>

        <path d="M22 9L23.5 12.5L27 14
          L23.5 15.5L22 19
          L20.5 15.5L17 14
          L20.5 12.5Z"
          fill="#fff2bf"/>

      </svg>

      <div>

        <div class="school-name">

          ${t("school")}

        </div>

        <div class="school-en">

          ${currentLanguage === "th"
            ? "BLUE KINDERGARTEN"
            : "โรงเรียนอนุบาลสีฟ้า"}

        </div>

      </div>

    </div>

    <div class="student-body">

      <div class="student-picture">

        ${photoHTML(mascot.id,"student")}

      </div>

      <div class="student-details">

        <div class="student-label">

          ${t("studentCard")}

        </div>

        <div class="student-name">

          ${escapeHTML(currentLanguage === "th" ? mascot.name : mascot.en)}

        </div>

        <div class="student-surname">${escapeHTML(mascot.surname?.[currentLanguage] || "—")}</div>

        <div class="parent-row">${t("birthday")} : <strong>${escapeHTML(mascot.birthday?.[currentLanguage] || "—")}</strong></div>

        ${mascot.parents.length

          ? mascot.parents.map(parent => `

            <div class="parent-row">

              ${escapeHTML(

                currentLanguage === "en"
                  ? parent.roleEn || parent.role
                  : parent.role

              )}

              <strong>

                ${escapeHTML(

                  currentLanguage === "en"
                    ? parent.nameEn || parent.name
                    : parent.name

                )}

              </strong>

            </div>

          `).join("")

          : `<div class="parent-row muted">

              ${t("noParents")}

             </div>`

        }

      </div>

    </div>

    <div class="student-footer">

      <span>

        ${t("studentNo")}

        ${escapeHTML(mascot.studentId)}

      </span>

      <div class="barcode"></div>

    </div>

  `;

}


/* ========================================
   12. MASCOT BUTTONS
======================================== */

function renderMascotButtons() {
  if (!currentMascot) return;
  $("mascotActions").dataset.mascot = currentMascot.id;
  $("mascotActions").classList.remove("no-decoration");
}

function animateCharacter(button) {

  if (!button || button.disabled) return;

  const oldTimer = buttonTimers.get(button);

  if (oldTimer) clearTimeout(oldTimer);

  button.classList.remove("character-play");

  void button.offsetWidth;

  button.classList.add("character-play");

  const timer = setTimeout(() => {

    button.classList.remove("character-play");

    buttonTimers.delete(button);

  },460);

  buttonTimers.set(button,timer);

}

document.addEventListener("pointerdown",event => {

  if (!event.isPrimary) return;

  if (
    event.pointerType === "mouse"
    && event.button !== 0
  ) return;

  // Room Battle controls must remain visually still; solo-game buttons keep their original animation.
  if (event.target.closest("#teamPage")) return;
  const button = event.target.closest(".cute-btn");
  if (button) animateCharacter(button);

},{passive:true});


/* ========================================
   13. IMAGE PRELOAD
======================================== */

const tileBitmaps = new Map();
const mascotLoads = new Map();
function preloadMascot(id) {
  if (mascotLoads.has(id)) return mascotLoads.get(id);
  const promise = Promise.all((id === "jummo" ? [...LEVELS,4096] : LEVELS).map(async value => {
    const path = imagePath(id,value);
    const img = new Image();
    img.src = path;
    try {
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 320;
      const ctx = canvas.getContext('2d');
      const side = Math.min(img.naturalWidth,img.naturalHeight);
      ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,320,320);
      tileBitmaps.set(path,canvas);
    } catch (_) { /* Missing assets retain numeric fallback. */ }
  }));
  mascotLoads.set(id,promise);
  return promise;
}
function paintTile(face,tile) {
  const path = imagePath(currentMascot.id,Math.min(tile.value,currentMascot.id === "jummo" ? 4096 : 2048));
  const bitmap = tileBitmaps.get(path);
  if (!bitmap) return;
  const photo = face.querySelector('.photo');
  let canvas = photo.querySelector('canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = canvas.height = 320;
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    canvas.getContext('2d').drawImage(bitmap,0,0);
    photo.replaceChildren(canvas);
  } else {
    canvas.getContext('2d').drawImage(bitmap,0,0);
  }
}

/* ========================================
   14. SELECT MASCOT
======================================== */

function renderGameHeader() {

  if (!currentMascot) return;

  $("gameTitle").textContent =

    currentMascot.en.toUpperCase() + " 2048";

  $("gamePlayer").textContent =

    playerDisplayName() || t("grandma");

  $("gameAvatar").innerHTML =

    photoHTML(save.avatarMascot,"profile");

  renderStudentCard();

  renderMascotButtons();

}

async function selectMascot(id) {

  if (busy) return;

  if (!save.playerName || !save.playerTitle || !save.onlineRegistered) {

    pendingMascot = id;

    openProfileModal();

    return;

  }

  if (game) saveGame();

  gameSession++;

  clearQueue();

  currentMascot = getMascot(id);

  document.documentElement.style.setProperty(

    "--theme",

    currentMascot.color

  );

  busy = true;
  try { await preloadMascot(id); } finally { busy = false; }

  renderGameHeader();

  showPage("game");

  const stored = save.games[id];

  if (stored) {

    game = normalizeGame(stored);

    if (!game.tiles.length) {

      newGame();

    } else {

      updateCollection();

      renderBoard();

      renderScores();

      renderUndoState();

      checkGameOver();

    }

  } else {

    newGame();

  }

}


/* ========================================
   15. GAME STATE
======================================== */

function makeTile(row,col,value) {

  return {

    id: "tile-" + (++tileCounter),

    row,

    col,

    value

  };

}

function normalizeTiles(stored) {

  if (!stored) return [];

  if (Array.isArray(stored.tiles)) {

    const occupied = new Set();

    return stored.tiles

      .filter(tile => {

        const position = tile.row * 4 + tile.col;

        if (

          !Number.isInteger(tile.row)
          || !Number.isInteger(tile.col)
          || tile.row < 0
          || tile.row > 3
          || tile.col < 0
          || tile.col > 3
          || !Number.isFinite(Number(tile.value))
          || tile.value < 2
          || occupied.has(position)

        ) return false;

        occupied.add(position);

        return true;

      })

      .map(tile =>

        makeTile(
          tile.row,
          tile.col,
          Number(tile.value)
        )

      );

  }

  const oldBoard = Array.isArray(stored)

    ? stored

    : stored.board || stored.grid;

  const tiles = [];

  if (Array.isArray(oldBoard)) {

    oldBoard.flat().slice(0,16)
      .forEach((cell,index) => {

        const value = Number(

          typeof cell === "object"
            ? cell?.value
            : cell

        );

        if (Number.isFinite(value)
          && value >= 2) {

          tiles.push(makeTile(

            Math.floor(index / 4),

            index % 4,

            value

          ));

        }

      });

  }

  return tiles;

}

function normalizeGame(stored) {

  const normalizeUndoSnapshot = snapshot => {
    if (!snapshot) return null;
    const tiles = normalizeTiles(snapshot);
    if (!tiles.length) return null;
    return {
      tiles,
      score: Number(snapshot.score) || 0,
      won: Boolean(snapshot.won),
      milestoneShown: Boolean(snapshot.milestoneShown)
    };
  };

  let undoHistory = Array.isArray(stored.undoHistory)
    ? stored.undoHistory.map(normalizeUndoSnapshot).filter(Boolean).slice(-5)
    : [];

  // Migrate games saved by older versions, which stored only one previous move.
  if (!undoHistory.length && stored.previous) {
    const legacySnapshot = normalizeUndoSnapshot(stored.previous);
    if (legacySnapshot) undoHistory = [legacySnapshot];
  }

  const rawUndoUsed = stored.undoUsed;
  const undoUsed = typeof rawUndoUsed === "number"
    ? Math.max(0, Math.min(5, Math.floor(rawUndoUsed)))
    : (rawUndoUsed ? 1 : 0);

  return {
    tiles: normalizeTiles(stored),
    score: Number(stored.score) || 0,
    undoUsed,
    undoHistory,
    previous: undoHistory.length ? undoHistory[undoHistory.length - 1] : null,
    won: Boolean(stored.won),
    milestoneShown: Boolean(stored.milestoneShown || stored.won),
    over: Boolean(stored.over),
    celebrationBase: stored.celebrationBase || null,
    personalCelebrated: Boolean(stored.personalCelebrated),
    // Old builds marked a finished game as submitted before the server
    // confirmed it. Re-submit those scores safely (the API keeps best scores).
    periodSubmitted: Boolean(stored.periodUploadConfirmed),
    periodUploadConfirmed: Boolean(stored.periodUploadConfirmed),
    celebrationDone: Boolean(stored.celebrationDone || stored.over)
  };
}

function newGame() {

  if (!currentMascot || busy) return;
  reportActivity("play", currentMascot.id);

  gameSession++;

  clearQueue();

  game = {

    tiles: [],

    score: 0,

    undoUsed: 0,

    undoHistory: [],

    previous: null,

    won: false,

    over: false

  };

  addTile();

  addTile();

  $("gameMessage").classList.add("hidden");

  updateCollection();

  renderBoard(true);

  renderScores();

  renderUndoState();

  saveGame();

}

function saveGame() {

  if (!game || !currentMascot) return;

  save.games[currentMascot.id] = {

    tiles: clone(game.tiles),

    score: game.score,

    undoUsed: Number(game.undoUsed) || 0,

    undoHistory: Array.isArray(game.undoHistory)
      ? clone(game.undoHistory)
      : [],

    previous: game.previous
      ? clone(game.previous)
      : null,

    won: game.won,
    milestoneShown: Boolean(game.milestoneShown),

    over: game.over,
    celebrationBase: game.celebrationBase || null,
    personalCelebrated: Boolean(game.personalCelebrated),
    periodSubmitted: Boolean(game.periodUploadConfirmed),
    periodUploadConfirmed: Boolean(game.periodUploadConfirmed),
    celebrationDone: Boolean(game.celebrationDone),

    unlocked:
      save.collections[currentMascot.id] || []

  };

  persist();

}


/* ========================================
   16. RANDOM SPAWN
======================================== */

function addTile() {

  const occupied = new Set(

    game.tiles.map(
      tile => tile.row * 4 + tile.col
    )

  );

  const empty = [];

  for (let index = 0; index < 16; index++) {

    if (!occupied.has(index)) {

      empty.push(index);

    }

  }

  if (!empty.length) return null;

  const index = empty[

    Math.floor(Math.random() * empty.length)

  ];

  const value = Math.random() < .9

    ? 2

    : 4;

  const tile = makeTile(

    Math.floor(index / 4),

    index % 4,

    value

  );

  game.tiles.push(tile);

  return tile;

}


/* ========================================
   17. BOARD RENDERER
======================================== */

$("boardGrid").innerHTML =

  Array.from({length:16},() =>

    '<div class="board-cell"></div>'

  ).join("");

function tilePosition(row,col) {

  return `translate3d(
    calc(${col * 100}% + ${col * 7}px),
    calc(${row * 100}% + ${row * 7}px),
    0
  )`;

}

function setTilePosition(element,row,col) {

  element.style.transform =
    tilePosition(row,col);

}

function tileColor(value) {
  if(currentMascot?.id === "ceri") return Math.log2(value)%2===0 ? "#F5D65D" : "#E9D5F0";
  if(currentMascot?.id === "nilknhake") return Math.log2(value)%2===0 ? "#B52C38" : "#DCD7F0";
  if(currentMascot?.id === "rexxa") return Math.log2(value)%2===0 ? "#70C5D8" : "#BCE7EF";
  if(currentMascot?.id === "vimmy") return Math.log2(value)%2===0 ? "#F1E59A" : "#EBD8C0";
  if(currentMascot?.id === "jewel") return Math.log2(value)%2===0 ? "#EAB5A6" : "#F2D9D3";
  if(currentMascot?.id === "ponpon") return Math.log2(value)%2===0 ? "#C58A50" : "#E2BD98";
  if(currentMascot?.id === "flarey") return Math.log2(value)%2===0 ? "#CE1735" : "#DAD9DE";
  if(currentMascot?.id === "renjin") return Math.log2(value)%2===0 ? "#EAB064" : "#A9AEC8";

  if(currentMascot?.id === "momo") return Math.log2(value)%2===0 ? "#BC1238" : "#F5E581";
  if(currentMascot?.id === "guinzly") return Math.log2(value)%2===0 ? "#E65B60" : "#F6D65B";
  if(currentMascot?.id === "jummo") return Math.log2(value)%2===0 ? "#F8D34E" : "#789ED8";
  if(currentMascot?.id === "any") return Math.log2(value)%2===0 ? "#F5B5CB" : "#A8D8EF";
  if(currentMascot?.id === "metaa") return Math.log2(value)%2===0 ? "#BCEBDD" : "#777A80";
  if(currentMascot?.id === "wesley") return Math.log2(value)%2===0 ? "#A9C8E9" : "#F3B6C2";
  if(currentMascot?.id === "smyle") return Math.log2(value)%2===0 ? "#C5AFE8" : "#F49AA7";
  if (currentMascot?.id === "neona") return Math.log2(value) % 2 === 0 ? "#F18EB8" : "#C5C7CE";
  if (currentMascot?.id === "domaii") return Math.log2(value) % 2 === 0 ? "#D93640" : "#F59A50";
  if (currentMascot?.id === "lunar") return Math.log2(value) % 2 === 0 ? "#A6C9EF" : "#F6D66B";
  if (currentMascot?.id === "paody") return Math.log2(value) % 2 === 0 ? "#83B76A" : "#FFF5E5";
  if (currentMascot?.id === "lykyou") return Math.log2(value) % 2 === 0 ? "#F4D775" : "#94CEE8";
  if (currentMascot?.id === "muvmuv") return Math.log2(value) % 2 === 0 ? "#F3B4CB" : "#FFF9F0";
  if (currentMascot?.id === "kingman") return Math.log2(value) % 2 === 0 ? "#F3D16C" : "#A3BD77";
  if (currentMascot?.id === "samruay") return Math.log2(value) % 2 === 0 ? "#E7BD60" : "#D9C5AD";
  if (currentMascot?.id === "lookkhunnoo") return Math.log2(value) % 2 === 0 ? "#E8A6C5" : "#EBC58C";
  if (currentMascot?.id === "babii") return Math.log2(value) % 2 === 0 ? "#F8DCE7" : "#D2E8B8";
  if (currentMascot?.id === "avocean") return Math.log2(value) % 2 === 0 ? "#E3D9F1" : "#DCEBCB";
  if (currentMascot?.id === "tomafox") return "#FFE1D8";
  if (currentMascot?.id === "jaidee") return "#FFF3C3";
  if (currentMascot?.id === "yuzumumu") return "#FFF0DF";
  if (currentMascot?.id === "permpoon") return "#E0F4F1";
  if (currentMascot?.id === "mrsaturnworld") return "#DDF0F6";
  if (currentMascot?.id === "nongnooong") return "#ffdfbd";

  const colors = [

    "#e3f1ff",
    "#d5e8fc",
    "#c7ddf8",
    "#b5d1f4",
    "#e2d7f6",
    "#f4d3e4",
    "#f9d9c1",
    "#f7e5af",
    "#c9e4cb",
    "#a8d8db",
    "#f1d389"

  ];

  const index = Math.min(

    Math.max(0,Math.floor(Math.log2(value)) - 1),

    colors.length - 1

  );

  return colors[index];

}

function tileFaceHTML(tile) {

  const imageValue = Math.min(

    tile.value,

    currentMascot.id === "jummo" ? 4096 : LEVELS[LEVELS.length - 1]

  );

  return `

    <div class="tile-face"
      style="--tile-color:${tileColor(tile.value)}">

      <div class="photo"><div class="photo-fallback">${tile.value}</div></div>

      <div class="tile-number">

        ${tile.value}

      </div>

    </div>

  `;

}

function createTileElement(tile,animation = "") {

  const element =
    document.createElement("div");

  element.className = "tile";

  element.dataset.id = tile.id;

  element.innerHTML = tileFaceHTML(tile);
  paintTile(element.firstElementChild,tile);

  setTilePosition(
    element,
    tile.row,
    tile.col
  );

  if (animation) {

    element.firstElementChild.classList.add(
      animation
    );

  }

  $("tileLayer").appendChild(element);

  tileElements.set(tile.id,element);

  return element;

}

function renderBoard(animate = false) {

  $("board").classList.add("no-transition");

  $("tileLayer").innerHTML = "";

  tileElements.clear();

  game.tiles.forEach(tile => {

    createTileElement(

      tile,

      animate ? "spawn" : ""

    );

  });

  void $("board").offsetWidth;

  $("board").classList.remove("no-transition");

}


/* ========================================
   18. MOVE PLANNER
======================================== */

function planMove(direction) {

  const finalTiles = [];

  const movements = [];

  const mergedIds = new Set();

  const removedIds = new Set();

  let gained = 0;

  let changed = false;

  const vertical =

    direction === "up"
    || direction === "down";

  const reverse =

    direction === "right"
    || direction === "down";

  for (let line = 0; line < 4; line++) {

    const source = game.tiles

      .filter(tile =>

        vertical

          ? tile.col === line

          : tile.row === line

      )

      .sort((a,b) => {

        const first = vertical
          ? a.row
          : a.col;

        const second = vertical
          ? b.row
          : b.col;

        return reverse

          ? second - first

          : first - second;

      });

    let index = 0;

    let output = 0;

    while (index < source.length) {

      const first = source[index];

      const second = source[index + 1];

      const position = reverse

        ? 3 - output

        : output;

      const row = vertical
        ? position
        : line;

      const col = vertical
        ? line
        : position;

      let value = first.value;

      movements.push({

        id: first.id,

        row,

        col

      });

      if (
        first.row !== row
        || first.col !== col
      ) {

        changed = true;

      }

      if (

        second

        && first.value === second.value

      ) {

        value *= 2;

        gained += value;

        changed = true;

        mergedIds.add(first.id);

        removedIds.add(second.id);

        movements.push({

          id: second.id,

          row,

          col

        });

        index += 2;

      } else {

        index++;

      }

      finalTiles.push({

        id: first.id,

        row,

        col,

        value

      });

      output++;

    }

  }

  return {

    finalTiles,

    movements,

    mergedIds,

    removedIds,

    gained,

    changed

  };

}


/* ========================================
   19. SMOOTH MOVE ENGINE
======================================== */

function requestMove(direction) {

  if (currentPage !== "game") return;

  if (!game || game.over) return;

  if (hasOpenModal()) return;

  if (busy || queueFrame !== null) {

    if (moveQueue.length < MAX_QUEUE) {

      moveQueue.push(direction);

    }

    return;

  }

  performMove(direction);

}

async function performMove(direction) {

  if (busy || !game || game.over) return;

  if (!game.celebrationBase) {
    game.celebrationBase = { personal: Number(getPersonalBest(currentMascot.id)), mascot: Number(getChampion(currentMascot.id)?.score || 0), all: Number(getChampion()?.score || 0), online: onlineReady };
  }
  const plan = planMove(direction);

  if (!plan.changed) {

    checkGameOver();

    processQueue();

    return;

  }

  busy = true;

  renderUndoState();

  const session = gameSession;

  const undoSnapshot = {
    tiles: clone(game.tiles),
    score: game.score,
    won: game.won,
    milestoneShown: Boolean(game.milestoneShown)
  };

  game.undoHistory ||= [];
  game.undoHistory.push(undoSnapshot);
  if (game.undoHistory.length > 5) game.undoHistory.shift();
  game.previous = undoSnapshot;

  const previouslyWon = game.won;

  game.tiles = plan.finalTiles;

  game.score += plan.gained;

  const spawned = addTile();

  game.won = game.won ||

    game.tiles.some(tile => tile.value >= 2048);

  game.over = !canMove();

  plan.movements.forEach(movement => {

    const element =
      tileElements.get(movement.id);

    if (!element) return;

    setTilePosition(

      element,

      movement.row,

      movement.col

    );

    if (plan.mergedIds.has(movement.id)) {

      element.style.zIndex = "2";

    }

  });

  const reducedMotion = matchMedia(

    "(prefers-reduced-motion: reduce)"

  ).matches;

  await wait(reducedMotion ? 0 : SLIDE_MS);

  if (session !== gameSession) {

    busy = false;

    return;

  }

  plan.removedIds.forEach(id => {

    tileElements.get(id)?.remove();

    tileElements.delete(id);

  });

  game.tiles.forEach(tile => {

    const element = tileElements.get(tile.id);

    if (!element) return;

    element.style.zIndex = "";

    if (plan.mergedIds.has(tile.id)) {

      const face = element.firstElementChild;
      paintTile(face,tile);
      face.querySelector(".tile-number").textContent = tile.value;
      const fallback = face.querySelector('.photo-fallback');
      if (fallback) fallback.textContent = tile.value;
      face.style.setProperty("--tile-color", tileColor(tile.value));
      face.classList.remove("spawn", "merge");


    }

  });

  if (spawned) {

    createTileElement(spawned,"spawn");

  }

  updateCollection();

  updateRecord();

  busy = false;

  renderScores(plan.gained);

  saveGame();

  if (currentPage !== "game") {

    clearQueue();

    if (currentPage === "home") renderHome();

    if (currentPage === "ranking") renderRanking();

    if (currentPage === "profile") renderProfile();

    if (currentPage === "collection") renderCollection();

    return;

  }

  checkGameOver();

  if (!previouslyWon && game.won && !game.milestoneShown) {

    game.milestoneShown = true;
    saveGame();
    showWinMessage();

    return;

  }

  if (maybePersonalCelebration()) return;
  processQueue();

}

function processQueue() {

  if (busy || queueFrame !== null) return;

  if (
    currentPage !== "game"
    || hasOpenModal()
    || game?.over
  ) {

    clearQueue();

    return;

  }

  if (!moveQueue.length) return;

  const session = gameSession;

  queueFrame = requestAnimationFrame(() => {

    queueFrame = null;

    if (session !== gameSession) return;

    const next = moveQueue.shift();

    if (next) requestMove(next);

  });

}


/* ========================================
   20. SCORE DISPLAY
======================================== */

function updateScoreContrast() {
  document.querySelectorAll('#gamePage .score-card').forEach(card => {
    if(document.documentElement.dataset.mode==='dark'){card.style.setProperty('--card-contrast','#FFFFFF');return;}
    const rgb = getComputedStyle(card).backgroundColor.match(/[\d.]+/g);
    if (!rgb || rgb.length < 3) return;
    const linear = rgb.slice(0,3).map(v => { const x=Number(v)/255; return x<=0.04045?x/12.92:Math.pow((x+0.055)/1.055,2.4); });
    const L=linear[0]*.2126+linear[1]*.7152+linear[2]*.0722;
    card.style.setProperty('--card-contrast', L>0.179 ? '#000000' : '#FFFFFF');
  });
}

function renderScores(gained = 0) {
  updateScoreContrast();

  if (!game || !currentMascot) return;

  $("currentScore").textContent =

    formatScore(game.score);

  $("personalBest").textContent =

    formatScore(
      getPersonalBest(currentMascot.id)
    );

  const champion = getChampion(

    currentMascot.id

  );

  $("mascotBest").textContent =

    formatScore(champion?.score);

  $("mascotChampionName").textContent =

    champion

      ? taughtBy(champion)

      : "-";

  if (gained > 0) {

    const element = $("currentScore");

    element.classList.remove("bump");

    void element.offsetWidth;

    element.classList.add("bump");

    const floating =
      document.createElement("div");

    floating.className = "score-floating";

    floating.textContent = "+" + gained;

    $("currentScoreCard").appendChild(floating);

    setTimeout(() => floating.remove(),700);

  }

  renderUndoState();

}

function renderUndoState() {

  const history = Array.isArray(game?.undoHistory) ? game.undoHistory : [];
  const used = Number(game?.undoUsed) || 0;
  const remaining = Math.max(0, 5 - used);
  $("undoBtn").disabled = !game || !history.length || used >= 5 || busy;

  const count = $("undoCount");
  if (count) {
    count.textContent = currentLanguage === "en"
      ? `${remaining} left`
      : `เหลือ ${remaining} ครั้ง`;
  }

  $("undoBtn").title = currentLanguage === "en"
    ? `Undo ${remaining} more times`
    : `ย้อนกลับได้อีก ${remaining} ครั้ง`;

  $("restartBtn").disabled = busy;
  $("rankingBtn").disabled = busy;
}


/* ========================================
   21. UNDO AND RESTART
======================================== */

function undoMove() {

  if (!game) return;
  game.undoHistory ||= [];
  const used = Number(game.undoUsed) || 0;

  if (busy || used >= 5 || !game.undoHistory.length) return;

  clearQueue();
  gameSession++;

  const previous = game.undoHistory.pop();

  game.tiles = previous.tiles.map(tile =>
    makeTile(tile.row, tile.col, tile.value)
  );

  game.score = Number(previous.score) || 0;
  game.won = Boolean(previous.won);
  game.milestoneShown = Boolean(previous.milestoneShown);
  game.undoUsed = used + 1;
  game.previous = game.undoHistory.length
    ? game.undoHistory[game.undoHistory.length - 1]
    : null;
  game.over = false;

  $("gameMessage").classList.add("hidden");
  renderBoard();
  renderScores();
  renderUndoState();
  saveGame();
}

function restartGame() {

  if (busy || !currentMascot) return;

  clearQueue();

  const icon = currentMascot.decorations?.[1];

  $("restartModalDecoration").innerHTML =

    DECORATIONS[icon] || "";

  $("restartModalDecoration").classList.toggle(

    "hidden",

    !DECORATIONS[icon]

  );

  openModal("restartModal");

}

function confirmRestart() {

  if (busy) return;

  closeModal("restartModal");

  newGame();

}


/* ========================================
   22. GAME OVER AND WIN
======================================== */

function canMove() {

  if (game.tiles.length < 16) return true;

  const grid = Array(16).fill(0);

  game.tiles.forEach(tile => {

    grid[tile.row * 4 + tile.col] =
      tile.value;

  });

  for (let row = 0; row < 4; row++) {

    for (let col = 0; col < 4; col++) {

      const index = row * 4 + col;

      if (

        col < 3

        && grid[index] === grid[index + 1]

      ) return true;

      if (

        row < 3

        && grid[index] === grid[index + 4]

      ) return true;

    }

  }

  return false;

}

function maybePersonalCelebration(){
  if(!game || currentPage!=="game" || hasOpenModal() || game.personalCelebrated || !(game.celebrationBase?.personal>0) || game.score<=game.celebrationBase.personal) return false;
  game.personalCelebrated=true; saveGame(); clearQueue();
  const th=currentLanguage==='th', old=game.celebrationBase.personal, score=game.score, modal=$("personalModal"), decoration=$("personalContent");
  decoration.replaceChildren();
  const eyebrow=$('personalEyebrow');
  const bursts=[[42,48,'#e6ad40'],[110,30,'#8eb6e8'],[220,30,'#ae91df'],[285,48,'#ec8cae']];
  eyebrow.innerHTML='<svg viewBox="0 0 330 82" aria-hidden="true">'+bursts.map(([x,y,c],j)=>'<g style="animation-delay:'+j*.2+'s">'+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${x+Math.cos(a)*9}" y1="${y+Math.sin(a)*9}" x2="${x+Math.cos(a)*26}" y2="${y+Math.sin(a)*26}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`}).join('')+'</g>').join('')+'</svg>NEW RECORD!';

  const photo=document.createElement('img');photo.className='record-photo';photo.alt=mascotName(currentMascot);photo.src=imagePath(currentMascot.id,Math.max(2,...game.tiles.map(t=>t.value)));photo.onerror=()=>{photo.onerror=null;photo.src=imagePath(currentMascot.id,'student');};
  const pair=document.createElement('div');pair.className='record-pair';
  const left=document.createElement('div'),right=document.createElement('div');
  const caption=document.createElement('div');caption.className='record-caption';caption.textContent=th?'สถิติเดิม':'Previous best';
  const oldCount=document.createElement('div');oldCount.className='record-count record-old';oldCount.textContent=formatScore(old);
  const count=document.createElement('div');count.className='record-count';count.textContent=formatScore(old);
  const gain=document.createElement('div');gain.className='record-gain';gain.textContent=(th?'เพิ่มขึ้น ':'+')+formatScore(score-old)+(th?' คะแนน':' points');
  const label=document.createElement('div');label.className='record-caption';label.textContent=th?'สถิติใหม่':'New record';
  left.append(caption,oldCount);right.append(label,count);pair.append(left,right);decoration.append(photo,pair,gain);
  $("personalTitle").textContent=th?'เก่งมากเลย!':'Amazing job!'; $("personalText").textContent=th?(playerDisplayName()||'คุณ')+'ทำลายสถิติของตัวเองได้แล้ว':(playerDisplayName()||'You')+' — new personal best!';
  openModal('personalModal'); const start=performance.now();
  function tick(now){if(!count.isConnected || modal.classList.contains('hidden'))return;const t=Math.min(1,(now-start)/1200);count.textContent=formatScore(Math.round(old+(score-old)*(1-Math.pow(1-t,3))));if(t<1)requestAnimationFrame(tick)} requestAnimationFrame(tick);return true;
}
function reportGrade(v){return [[4096,'A+','ยอดเยี่ยมที่สุด','Outstanding'],[2048,'A','ยอดเยี่ยม','Excellent'],[1024,'B+','ดีมาก','Very good'],[512,'B','ดี','Good'],[256,'C+','ค่อนข้างดี','Fairly good'],[128,'C','ปานกลาง','Fair'],[64,'D+','พอใช้','Satisfactory'],[0,'D','กำลังพัฒนา','Developing']].find(r=>v>=r[0]);}

let reportView = null;
function reportRanks(rows, mascotId, playerId, score){
  if(!Array.isArray(rows)||!playerId||!Number.isFinite(score))return ['—','—'];
  // Compare the completed round against every stored player/mascot score.
  // Exclude only the player's own entry for this mascot, not other mascots.
  const rivals=rows.filter(r=>r && r.playerId && r.mascotId && Number.isFinite(Number(r.score)) && !(r.playerId===playerId && r.mascotId===mascotId));
  const higher=r=>Number(r.score)>score;
  return [String(1+rivals.filter(higher).length),String(1+rivals.filter(r=>r.mascotId===mascotId && higher(r)).length)];
}
async function makeReportCanvas(finished,mascot,th,rows){
 const score=finished.score,name=mascotName(mascot),guardian=playerDisplayName();
 const [schoolRank,mascotRank]=reportRanks(rows,mascot.id,save.playerId,score);
    const canvas = document.createElement('canvas'); canvas.width=1080; canvas.height=1490;
    const c=canvas.getContext('2d');
    if (!c) throw Error('canvas');
    const color=mascot.color || '#91bce5', ink='#263b51';
    await document.fonts?.ready;
    c.fillStyle='#fff';c.fillRect(0,0,1080,1490);c.fillStyle=color;c.fillRect(0,0,1080,24);c.strokeStyle=color;c.lineWidth=3;c.strokeRect(32,40,1016,1418);c.globalAlpha=.12;c.fillRect(65,65,950,135);c.globalAlpha=1;
    const font='Srinakharinwirot, sans-serif';
    function line(text,y,size,fill=ink,max=900,x=540,align='center'){
      text=String(text); c.save(); c.direction='ltr'; c.textAlign='left'; c.textBaseline='alphabetic';
      // Avoid Safari's native centered Thai text and fillText(maxWidth) positioning.
      c.font=`${size}px ${font}`;
      let m=c.measureText(text);
      while(size>12 && Math.max(m.width,(m.actualBoundingBoxLeft||0)+(m.actualBoundingBoxRight||0))>max){size--;c.font=`${size}px ${font}`;m=c.measureText(text);}
      const left=Number.isFinite(m.actualBoundingBoxLeft)?-m.actualBoundingBoxLeft:0;
      const right=Number.isFinite(m.actualBoundingBoxRight)&&m.actualBoundingBoxRight>0?m.actualBoundingBoxRight:m.width;
      const start=align==='center'?x-(left+right)/2:align==='right'?x-right:x-left;
      c.fillStyle=fill;c.fillText(text,start,y);c.restore();
    }
    function rule(y){c.strokeStyle=color;c.lineWidth=4;c.beginPath();c.moveTo(75,y);c.lineTo(1005,y);c.stroke();}
    line(th?'โรงเรียนอนุบาลสีฟ้า':'BLUE KINDERGARTEN',125,58);line(th?'BLUE KINDERGARTEN':'MY LITTLE GRANDKID 2048',175,28);rule(205);
    line(th?'ใบรายงานผลการเรียน':'STUDENT REPORT CARD',285,48);line('STUDENT REPORT CARD',325,25);
    const highest=Math.max(2,...finished.tiles.map(t=>t.value)), g=reportGrade(highest);
    const photo=new Image();const load=src=>new Promise((resolve,reject)=>{photo.onload=resolve;photo.onerror=reject;photo.src=src;});
    try{await load(imagePath(mascot.id,'student'));}catch(e){}
    c.fillStyle=color;c.fillRect(80,370,224,264);if(photo.naturalWidth){const ratio=Math.min(214/photo.naturalWidth,254/photo.naturalHeight);const pw=photo.naturalWidth*ratio,ph=photo.naturalHeight*ratio;c.drawImage(photo,192-pw/2,502-ph/2,pw,ph);}
    line((th?'ชื่อนักเรียน : ':'Student : ')+name,435,37,ink,650,335,'left');line((th?'ผู้ปกครอง : ':'Guardian : ')+guardian,505,37,ink,650,335,'left');line((th?'วันที่ : ':'Date : ')+new Date().toLocaleDateString(th?'th-TH':'en-GB'),575,33,ink,650,335,'left');
    c.fillStyle=color;c.globalAlpha=.27;c.fillRect(80,680,920,70);c.globalAlpha=1;c.strokeStyle=color;c.lineWidth=2;c.strokeRect(80,680,920,350);for(const y of [750,820,890,960]){c.beginPath();c.moveTo(80,y);c.lineTo(1000,y);c.stroke();}c.beginPath();c.moveTo(570,680);c.lineTo(570,1030);c.stroke();
    line(th?'รายการประเมิน':'Assessment',727,32,ink,440,325);line(th?'ผลการเรียน':'Result',727,32,ink,400,785);line(th?'ระดับที่ไปถึง':'Highest tile',797,32,ink,440,325);line(String(highest),797,34,ink,400,785);line(th?'ผลการประเมิน':'Evaluation',867,32,ink,440,325);line(g[th?2:3],867,32,ink,400,785);
    line(th?'อันดับผู้เล่นทั้งโรงเรียน':'Overall player rank',937,32,ink,440,325);line(schoolRank,937,34,ink,400,785);line(th?'อันดับผู้เล่น '+name:name+' player rank',1007,32,ink,440,325);line(mascotRank,1007,34,ink,400,785);
    c.globalAlpha=.12;c.fillStyle=color;c.fillRect(80,1060,570,220);c.globalAlpha=1;line(th?'คะแนนที่ทำได้':'TOTAL SCORE',1105,35,ink,510,365);line(formatScore(score),1195,85,ink,510,365);line('TOTAL SCORE',1240,24,ink,510,365);
    c.save();c.translate(825,1160);c.rotate(-.19);c.strokeStyle='#b83c43';c.lineWidth=7;for(const r of [125,112]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();}line('BLUE KINDERGARTEN',-65,17,'#b83c43',190,0);line(g[1],40,90,'#b83c43',190,0);line('GRADE',82,23,'#b83c43',190,0);c.restore();rule(1310);line('MY LITTLE GRANDKID 2048',1370,32);line('mascot2048.pages.dev',1420,27);
 return canvas;
}
async function showFinishedReport(){
 if(!game?.over||currentPage!=='game'||hasOpenModal())return;
 const finished=game,mascot=currentMascot,th=currentLanguage==='th';
 if(reportView?.game===finished)return;
 const view=reportView={game:finished,canvas:null,blob:null};
 $('reportPreview').replaceChildren();$('reportLoading').textContent=th?'กำลังจัดทำใบเกรด…':'Preparing report card…';
 $('reportLoading').hidden=false;$('shareScoreBtn').disabled=true;$('shareScoreStatus').textContent='';
 $('shareScoreBtn').textContent=th?'แชร์ใบเกรด':'Share report card';$('reportAgain').textContent=th?'เล่นอีกครั้ง':'Play again';$('reportHome').textContent=th?'กลับหน้าหลัก':'Home';
 openModal('finishedReportModal');
 try{
  let rows=null;
  try{rows=reportRankJob?.game===finished?await reportRankJob.promise:null;if(!rows&&finished.periodSubmitted&&save.onlineRegistered)rows=(await getRankingData('all')).records;}catch(e){}
  const canvas=await makeReportCanvas(finished,mascot,th,rows);
  if(reportView!==view||game!==finished)return;
  view.canvas=canvas;canvas.setAttribute('aria-label',th?'ใบรายงานผลการเรียน':'Student report card');$('reportPreview').append(canvas);$('reportLoading').hidden=true;
  view.blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(reportView===view)$('shareScoreBtn').disabled=!view.blob;
 }catch(e){if(reportView===view)$('reportLoading').textContent=th?'ไม่สามารถสร้างใบเกรดได้':'Could not create report card';}
}
function leaveFinishedReport(home){closeModal('finishedReportModal');reportView=null;if(home)showPage('home');else newGame();}
async function shareFinishedScore(){
 const blob=reportView?.blob;if(!blob)return;
 const file=new File([blob],'grandkid-2048-report.png',{type:'image/png'});
 try{if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'My Little Grandkid 2048'});return;}}catch(e){if(e.name==='AbortError')return;}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function renderGameMessage(){if(!game)return;$('gameMessage').classList.add('hidden');if(game.over)setTimeout(showFinishedReport,0);}

function celebrationEffect(level, mascot, personal=false) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:99999;pointer-events:none';
  if(personal){canvas.className="record-fireworks";canvas.style.position="absolute";canvas.style.zIndex="1";$("messageModal").append(canvas);}else document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w*dpr; canvas.height = h*dpr; ctx.scale(dpr,dpr);
  const colors = personal ? ['#e6ad40','#8eb6e8','#ae91df','#ec8cae'] : level===3 ? ['#FFD45A','#FF719B','#8BD7FF','#BBA0FF','#91E4B1','#FFFFFF'] : [mascot.color || '#83BCE8','#FFD45A','#FFFFFF'];
  const effectSession=gameSession;
  const particles = [], start = performance.now(), duration = personal ? 5000 : level===3 ? 6500 : level===2 ? 3500 : 1800;
  let next = 0;
  function frame(now) {
    if (!canvas.isConnected || gameSession!==effectSession || currentPage !== 'game' || now-start > duration+1200) { canvas.remove(); return; }
    ctx.clearRect(0,0,w,h);
    if (now-start < duration && now >= next) {
      next = now + (level===3 ? 230 : 520);
      const x=w*(.15+Math.random()*.7), y=h*(.12+Math.random()*.45);
      for(let i=0;i<(level===3?75:level===2?45:12);i++) {
        const a=Math.random()*Math.PI*2, v=1+Math.random()*5;
        particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c:colors[i%colors.length],r:2+Math.random()*3,star:level===1||i%7===0});
      }
    }
    for(let i=particles.length-1;i>=0;i--) {
      const p=particles[i]; p.x+=p.vx;p.y+=p.vy;p.vy+=.055;p.life-=.013;
      if(p.life<=0){particles.splice(i,1);continue;}
      ctx.globalAlpha=p.life;ctx.fillStyle=p.c;
      if(p.star){ctx.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=j%2?p.r*.45:p.r*1.8;ctx.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);}ctx.closePath();ctx.fill();}else{ctx.fillRect(p.x,p.y,p.r,p.r*1.7);}
    }
    ctx.globalAlpha=1;requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
async function celebrateFinishedGame() {
  const finished=game, mascot=currentMascot, session=gameSession, base=finished.celebrationBase;
  if(finished.celebrationDone || !base) return;
  finished.celebrationDone=true; saveGame();
  let level=finished.score>base.personal && !finished.personalCelebrated && base.personal>0?1:0;
  if(base.online && save.onlineRegistered && finished.score>base.personal) {
    try {
      await onlinePost('score',{records:[{mascotId:mascot.id,score:finished.score}]});
      const response=await fetch('/api/leaderboard',{cache:'no-store'});
      if(!response.ok) throw Error('offline');
      const data=await response.json();
      if(!Array.isArray(data.records)) throw Error('invalid');
      const rows=data.records.slice().sort((a,b)=>b.score-a.score||a.date-b.date);
      const isMine=r=>r && r.playerId===save.playerId && r.mascotId===mascot.id && Number(r.score)===finished.score;
      if(finished.score>base.all && isMine(rows[0])) level=3;
      else if(finished.score>base.mascot && isMine(rows.find(r=>r.mascotId===mascot.id))) level=2;
      onlineRecords=data.records; onlineReady=true;
    } catch(e) { /* no unverified online celebration */ }
  }
  if(game!==finished || gameSession!==session || currentPage!=='game' || !game.over || !level) return;
  const th=currentLanguage==='th';
  $('gameMessageTitle').textContent=level===3?(th?'อันดับ 1 ของโรงเรียน!':'School No. 1!'):level===2?(th?'อันดับ 1 ของหลาน'+mascotName(mascot)+'!':mascotName(mascot)+' No. 1!'):(th?'ทำลายสถิติของเรา!':'New personal best!');
  $('gameMessageText').textContent=playerDisplayName()+' · '+formatScore(finished.score)+(th?' คะแนน':' points');
  celebrationEffect(level,mascot);
}

let reportRankJob = null;
async function submitFinishedPeriod() {
  const finished = game;
  if (
    !finished ||
    finished.periodUploadConfirmed ||
    finished.periodUploadInFlight ||
    !save.onlineRegistered ||
    !currentMascot ||
    !Number.isSafeInteger(finished.score) ||
    finished.score <= 0
  ) return;

  const mascotId = currentMascot.id;
  finished.periodUploadInFlight = true;

  try {
    const result = await onlinePost('gameScore', {
      mascotId,
      score: finished.score
    });

    if (!result || result.ok !== true) {
      throw Error(result?.error || 'score_not_confirmed');
    }

    // Only mark the game uploaded after the API confirms success.
    finished.periodUploadConfirmed = true;
    finished.periodSubmitted = true;
    saveGame();
    rankingCache.clear();

    const data = await getRankingData('all', true);
    if (!Array.isArray(data.records)) {
      throw Error('invalid_leaderboard');
    }

    onlineRecords = data.records;
    onlineReady = true;

    if (currentPage === 'home') renderHome();
    if (currentPage === 'ranking') renderRanking();
    if (currentPage === 'game') renderScores();

    return data.records;
  } catch (e) {
    // Keep the score pending locally. The online event handler retries it.
    finished.periodUploadConfirmed = false;
    finished.periodSubmitted = false;
    saveGame();
    console.warn('Score upload failed; kept locally for retry:', e.message);
    throw e;
  } finally {
    finished.periodUploadInFlight = false;
    if (reportRankJob?.game === finished && !finished.periodUploadConfirmed) {
      reportRankJob = null;
    }
  }
}

window.addEventListener('online', () => {
  if (
    game?.over &&
    !game.periodUploadConfirmed &&
    save.onlineRegistered &&
    currentMascot &&
    !game.periodUploadInFlight
  ) {
    reportRankJob = {
      game,
      promise: submitFinishedPeriod()
    };
  }
});

function checkGameOver() {

  if (!game) return;

  game.over = !canMove();

  renderGameMessage();

  if (game.over) {

    clearQueue();

    saveGame();
    if(reportRankJob?.game!==game)reportRankJob={game,promise:submitFinishedPeriod()};
    celebrateFinishedGame();

  }

}

function showWinMessage() {
  clearQueue();
  const mascot = currentMascot;
  $("messageModal").classList.remove("record-mode");
  const decoration = $("messageDecoration");
  decoration.replaceChildren();
  const photo = document.createElement('img');
  photo.className = 'win-photo';
  photo.alt = mascotName(mascot) + ' 2048';
  photo.src = imagePath(mascot.id, 2048);
  photo.onerror = () => { photo.remove(); };
  const number = document.createElement('span');
  number.className = 'win-number'; number.textContent = '2048';
  decoration.append(photo, number);
  $("messageTitle").textContent = t("winTitle");
  $("messageText").textContent = t("winText");
  openModal("messageModal");
  const modal = $("messageModal");
  modal.querySelector('.win-heart-rain')?.remove();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rain = document.createElement('div');
  rain.className = 'win-heart-rain'; rain.setAttribute('aria-hidden','true');
  const colors = [mascot.color || '#a8d4f5', tileColor(2), tileColor(4)];
  for(let i=0;i<44;i++) {
    const heart = document.createElementNS('http://www.w3.org/2000/svg','svg');
    heart.setAttribute('viewBox','0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d', i%9===0 ? 'M12 0 15 9 24 12 15 15 12 24 9 15 0 12 9 9Z' : 'M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13Z');
    path.setAttribute('fill',colors[i%colors.length]); heart.append(path);
    heart.style.left = Math.random()*100+'%';
    heart.style.width = 12+Math.random()*22+'px';
    heart.style.setProperty('--fall',3+Math.random()*2+'s');
    heart.style.setProperty('--delay',Math.random()*2+'s');
    heart.style.setProperty('--drift',(Math.random()-.5)*100+'px');
    rain.append(heart);
  }
  modal.append(rain);
  setTimeout(()=>rain.remove(),7500);
}


/* ========================================
   23. SWIPE CONTROL
======================================== */

let swipe = null;

const boardElement = $("board");

boardElement.addEventListener(

  "pointerdown",

  event => {

    if (!event.isPrimary) return;

    if (
      event.pointerType === "mouse"
      && event.button !== 0
    ) return;

    if (
      !game
      || game.over
      || hasOpenModal()
    ) return;

    swipe = {

      id: event.pointerId,

      x: event.clientX,

      y: event.clientY,

      fired: false

    };

    try {

      boardElement.setPointerCapture(

        event.pointerId

      );

    } catch(error) {}

  }

);

function handleSwipe(event,threshold) {

  if (

    !swipe

    || swipe.id !== event.pointerId

    || swipe.fired

  ) return;

  const dx = event.clientX - swipe.x;

  const dy = event.clientY - swipe.y;

  const distance = Math.max(

    Math.abs(dx),

    Math.abs(dy)

  );

  if (distance < threshold) return;

  swipe.fired = true;

  const direction = Math.abs(dx) > Math.abs(dy)

    ? (dx > 0 ? "right" : "left")

    : (dy > 0 ? "down" : "up");

  requestMove(direction);

}

boardElement.addEventListener(

  "pointermove",

  event => handleSwipe(event,23)

);

boardElement.addEventListener(

  "pointerup",

  event => {

    handleSwipe(event,16);

    swipe = null;

  }

);

boardElement.addEventListener(

  "pointercancel",

  () => { swipe = null; }

);

boardElement.addEventListener(

  "lostpointercapture",

  () => { swipe = null; }

);


/* ========================================
   24. KEYBOARD
======================================== */

document.addEventListener("keydown",event => {

  if (
    currentPage !== "game"
    || hasOpenModal()
  ) return;

  if (event.target.matches("input,textarea")) {

    return;

  }

  const directions = {

    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",

    w: "up",
    s: "down",
    a: "left",
    d: "right"

  };

  const direction = directions[event.key];

  if (!direction) return;

  event.preventDefault();

  if (event.repeat && busy) return;

  requestMove(direction);

});


/* ========================================
   25. ANTI ZOOM
======================================== */

// Suppress rapid second taps on tabs in iOS Safari without blocking normal clicks.
let lastTabTouch = 0;
document.addEventListener("touchend", event => {
  if (!event.target.closest?.("#bottomNav, .filter-chip")) {
    lastTabTouch = 0;
    return;
  }
  if (event.changedTouches.length !== 1 || event.touches.length) return;
  const now = Date.now();
  if (now - lastTabTouch < 320 && event.cancelable) event.preventDefault();
  lastTabTouch = now;
}, {passive:false, capture:true});


document.addEventListener(

  "dblclick",

  event => {

    if (event.target.closest("button,#board")) {

      event.preventDefault();

    }

  },

  {passive:false}

);

document.addEventListener(

  "gesturestart",

  event => {

    if (event.cancelable) {

      event.preventDefault();

    }

  },

  {passive:false}

);

document.addEventListener(

  "gesturechange",

  event => {

    if (event.cancelable) {

      event.preventDefault();

    }

  },

  {passive:false}

);

document.addEventListener(

  "dragstart",

  event => event.preventDefault()

);

boardElement.addEventListener(

  "contextmenu",

  event => event.preventDefault()

);


/* ========================================
   26. RANKING
======================================== */

function openRanking(id = "all") {

  rankingReturn = currentPage === "game"

    ? "game"

    : "home";

  rankingFilter = id;
  $("rankingSearch").value = "";

  showPage("ranking");

}

function openMascotRanking() {

  if (busy || !currentMascot) return;

  openRanking(currentMascot.id);

}

function returnFromRanking() {

  if (
    rankingReturn === "game"
    && currentMascot
    && game
  ) {

    showPage("game");

    renderScores();

    return;

  }

  showPage("home");

}

function setRankingFilter(id) {
  $("rankingSearch").value = "";

  rankingFilter = id;

  renderRanking();

}

function setRankingMode(mode) {
  if (!['solo','team'].includes(mode)) return;
  rankingMode = mode;
  document.querySelectorAll('#rankingModeTabs [data-ranking-mode]').forEach(btn => {
    const active = btn.dataset.rankingMode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  const soloControls = $('rankingSoloControls');
  if (soloControls) soloControls.style.display = mode === 'solo' ? '' : 'none';
  renderRanking();
}

function renderRanking() {
  if (rankingMode === 'team') {
    if ($('rankingSoloControls')) $('rankingSoloControls').style.display = 'none';
    if (window.TeamBattle && typeof TeamBattle.renderMainRanking === 'function') {
      TeamBattle.renderMainRanking('rankingList');
    } else {
      stableHTML($('rankingList'), '<div class="empty-state">กำลังโหลดอันดับห้อง...</div>');
    }
    return;
  }
  if ($('rankingSoloControls')) $('rankingSoloControls').style.display = '';
  rankingPeriod = 'all';
  const th = currentLanguage === 'th';
  const query = $("rankingSearch").value.trim().toLowerCase();
  const matches = [...MASCOTS].filter(m => (m.name + " " + m.en).toLowerCase().includes(query)).sort(byMascotName);
  const filters = [

    {
      id:"all",
      name:t("all"),
      en:t("all")
    },

    ...matches

  ];

  stableHTML($("rankingFilters"), filters.map(item => `

      <button class="filter-chip
        ${rankingFilter === item.id ? "active" : ""}"

        onclick="setRankingFilter('${item.id}')">

        ${escapeHTML(mascotName(item))}

      </button>

    `).join(""));

  const matchingIds = new Set(matches.map(m => m.id));
  const seen = new Set();
  if (rankingPeriod !== 'all' && periodStatus !== 'ready') {
    stableHTML($('rankingList'), `<div class="empty-state">${periodStatus === 'error' ? (th?'โหลดอันดับไม่ได้ กรุณาลองใหม่':'Unable to load ranking. Please retry.') : (th?'กำลังโหลดอันดับ...':'Loading ranking...')}</div>`);
    return;
  }
  const source = rankingPeriod === 'all' ? getRecords(rankingFilter) : periodRecords.filter(r => MASCOTS.some(m=>m.id===r.mascotId) && (rankingFilter==='all'||r.mascotId===rankingFilter)).slice().sort((a,b)=>b.score-a.score||a.date-b.date);
  const records = source.filter(r => {
    if (query && !matchingIds.has(r.mascotId)) return false;
    const nameKey = ((r.playerTitle || "") + (r.playerName || r.name || ""))
      .normalize("NFKC").toLowerCase().replace(/[\s\p{Cf}]/gu, "");
    const key = rankingFilter === "all" ? r.mascotId : (nameKey || r.playerId);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (!records.length) {

    stableHTML($("rankingList"), `

      <div class="empty-state">

        ${t("noScores")}

        <br><br>

        ${t("firstChampion")}

      </div>

    `);

    return;

  }

  stableHTML($("rankingList"), records.map((record,index) => `

      <div class="ranking-row
        ${index === 0 ? "top" : ""}">

        <div class="rank-number">

          ${index + 1}

        </div>

        <div class="rank-avatar">

          ${photoHTML(

            record.mascotId,

            "profile"

          )}

        </div>

        <div class="rank-info">

          <div class="rank-name">

            ${escapeHTML(mascotName(getMascot(record.mascotId)))}

          </div>

          <div class="rank-mascot">

            ${escapeHTML((currentLanguage === "th" ? "เลี้ยงโดย " : "Raised by ") + recordName(record))}

          </div>

        </div>

        <div class="rank-score">

          ${formatScore(record.score)}

        </div>

      </div>

    `).join(""));

}


/* ========================================
   27. COLLECTION
======================================== */

function updateCollection() {

  if (!game || !currentMascot) return;

  const old = save.collections[

    currentMascot.id

  ] || [];

  const unlocked = new Set(

    Array.isArray(old) ? old : []

  );

  game.tiles.forEach(tile => {

    unlocked.add(tile.value);

  });

  save.collections[currentMascot.id] =

    [...unlocked];

}

function setCollectionFilter(id) {

  collectionFilter = id;

  renderCollection();

}

function renderCollection() {
  const query = $("collectionSearch").value.trim().toLowerCase();
  const matches = [...MASCOTS].filter(m => (m.name + " " + m.en).toLowerCase().includes(query)).sort(byMascotName);
  if (!matches.length) {
    $("collectionFilters").innerHTML = "";
    $("collectionSummary").innerHTML = `<div class="empty-state">${t("noResults")}</div>`;
    $("collectionGrid").innerHTML = "";
    return;
  }
  if (!matches.some(m => m.id === collectionFilter)) collectionFilter = matches[0].id;

  $("collectionFilters").innerHTML =

    matches.map(mascot => `

      <button class="filter-chip
        ${collectionFilter === mascot.id ? "active" : ""}"

        onclick="setCollectionFilter('${mascot.id}')">

        ${escapeHTML(mascotName(mascot))}

      </button>

    `).join("");

  const unlocked = new Set(

    save.collections[collectionFilter] || []

  );

  const extraPhotos = typeof window.getRoomAlbumPhotos === "function"
    ? window.getRoomAlbumPhotos(collectionFilter)
    : [];
  const albumItems = [
    ...LEVELS.map(value => ({kind:"level",value,label:String(value),unlockAt:value})),
    ...extraPhotos.map(photo => ({kind:"extra",...photo}))
  ];
  const count = albumItems.filter(item => unlocked.has(item.unlockAt)).length;

  $("collectionSummary").innerHTML = `

    <div class="muted"
      style="font-size:14px">

      ${t("collected")}

      ${count} / ${albumItems.length}

      ${t("photos")}

    </div>

    <div class="collection-progress">

      <div style="width:${
        count / albumItems.length * 100
      }%"></div>

    </div>

  `;

  $("collectionGrid").innerHTML = albumItems.map(item => {
    const isUnlocked = unlocked.has(item.unlockAt);
    const photoMarkup = item.kind === "level"
      ? photoHTML(collectionFilter,item.value)
      : `<div class="photo" style="--photo-color:${masotColor(getMascot(collectionFilter))}">
           <div class="photo-fallback"><span style="font-size:18px">${item.label}</span></div>
           <img src="${escapeHTML(item.src)}" alt="${escapeHTML(mascotName(getMascot(collectionFilter))+' '+item.label)}" loading="lazy" decoding="async" draggable="false" onerror="handleImageError(this)">
         </div>`;
    const lockedMarkup = `<div class="photo" style="background:#dce5ef">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#7894b2" stroke-width="2">
        <rect x="5" y="10" width="14" height="11" rx="3"/>
        <path d="M8 10V6 A4 4 0 0 1 16 6V10"/>
      </svg>
    </div>`;
    return `<div class="collection-item ${isUnlocked ? "" : "locked"} ${item.kind==='extra'?'collection-extra':''}">
      ${isUnlocked ? photoMarkup : lockedMarkup}
      <div class="collection-number">${escapeHTML(item.label)}</div>
    </div>`;
  }).join("");

}


/* ========================================
   28. PROFILE
======================================== */

function renderProfile() {
  renderAccount();

  $("profileAvatar").innerHTML =

    photoHTML(save.avatarMascot,"profile");

  $("profileName").textContent =

    playerDisplayName() || t("grandma");

  $("profileStats").innerHTML =

    [...MASCOTS]

      .sort((a,b) =>

        getPersonalBest(b.id) - getPersonalBest(a.id) || byMascotName(a,b)

      )

      .map(mascot => `

        <div class="profile-stat">

          <div class="profile-stat-left">

            ${photoHTML(mascot.id,"cover")}

            ${escapeHTML(mascotName(mascot))}

          </div>

          <div class="profile-stat-score">

            ${formatScore(

              getPersonalBest(mascot.id)

            )}

          </div>

        </div>

      `).join("");

}

function openProfileModal() {

  if (busy) return;

  selectedAvatar = save.avatarMascot;
  $("playerTitleInput").value = save.playerTitle || "";

  $("playerNameInput").value =

    save.playerName;

  renderAvatarOptions();

  openModal("profileModal");

}

function renderAvatarOptions() {

  $("avatarOptions").innerHTML =

    [...MASCOTS].sort((a,b) => mascotName(a).localeCompare(mascotName(b), currentLanguage === "th" ? "th" : "en")).map(mascot => `

      <button class="avatar-option
        ${selectedAvatar === mascot.id
          ? "selected"
          : ""}"

        data-avatar="${mascot.id}" aria-pressed="${selectedAvatar === mascot.id}" type="button" onclick="chooseAvatar('${mascot.id}')">

        ${photoHTML(mascot.id,"profile")}

        <div class="avatar-option-name">

          ${escapeHTML(mascotName(mascot))}

        </div>

      </button>

    `).join("");

}

function chooseAvatar(id) {

  selectedAvatar = id;
  $("avatarOptions").querySelectorAll(".avatar-option").forEach(btn => { const active = btn.dataset.avatar === id; btn.classList.toggle("selected",active); btn.setAttribute("aria-pressed",String(active)); });

}

function cancelProfile() {

  pendingMascot = null;

  closeModal("profileModal");

}

async function saveProfile() {
  if(profileBusy)return;

  const name = $("playerNameInput").value.trim();
  const title = $("playerTitleInput").value.trim();
  if (!title) { $("playerTitleInput").focus(); return; }

  if (!name) {

    $("playerNameInput").focus();

    return;

  }

  profileBusy=true;
  try{await onlinePost('profile',{name,title,avatar:selectedAvatar});save.onlineRegistered=true;}catch(e){alert(e.message==='duplicate'?(currentLanguage==='th'?'ชื่อนี้มีคนใช้แล้ว กรุณาตั้งชื่อใหม่':'This name is already taken'):(currentLanguage==='th'?'เชื่อมต่อระบบจัดอันดับไม่ได้ กรุณาลองใหม่':'Cannot connect. Please try again.'));return;}finally{profileBusy=false;}
  save.playerName = name;
  save.playerTitle = title;

  save.avatarMascot = selectedAvatar;

  save.records.forEach(record => {

    if (record.playerId === save.playerId) {

      record.playerName = name;
      record.playerTitle = title;

      record.avatarMascot = selectedAvatar;

    }

  });

  onlineRecords = onlineRecords.map(record => record.playerId === save.playerId ? {...record, playerName:name, playerTitle:title, avatarMascot:selectedAvatar} : record);
  persist();

  reportActivity("heartbeat");
  closeModal("profileModal");
  void syncAllCloudData(true);
  renderHome();

  renderProfile();

  if (currentMascot) {

    renderGameHeader();

    renderScores();

  }

  if (currentPage === "ranking") {

    renderRanking();

  }

  if (pendingMascot) {

    const id = pendingMascot;

    pendingMascot = null;

    selectMascot(id);

  }

}


/* ========================================
   29. MODALS
======================================== */

let modalScrollY = 0;
function openModal(id) {
  clearQueue();
  if (!hasOpenModal()) {
    modalScrollY = window.scrollY;
    document.body.style.top = `-${modalScrollY}px`;
    document.documentElement.classList.add('modal-locked');
    document.body.classList.add('modal-locked');
  }
  $(id).classList.remove('hidden');
}
function closeModal(id) {
  const wasWin = id === "messageModal" && !$(id).classList.contains("record-mode");
  if (id === 'messageModal') { $(id).querySelector('.win-heart-rain')?.remove(); $(id).querySelector('.record-fireworks')?.remove(); $(id).querySelector('.record-eyebrow')?.remove(); }
  $(id).classList.add('hidden');
  if (!hasOpenModal() && document.body.classList.contains('modal-locked')) {
    document.body.classList.remove('modal-locked');
    document.documentElement.classList.remove('modal-locked');
    document.body.style.top = '';
    window.scrollTo(0, modalScrollY);
  }
  if (wasWin) maybePersonalCelebration();
  if(id!=="finishedReportModal" && game?.over) setTimeout(showFinishedReport,0);
}
document.addEventListener('touchmove', event => {
  if (hasOpenModal() && !event.target.closest('.modal-card')) {
    if (event.cancelable) event.preventDefault();
  }
}, {passive:false});

function hasOpenModal() {

  return Boolean(

    document.querySelector(

      ".modal:not(.hidden)"

    )

  );

}


/* ========================================
   30. INITIALIZATION
======================================== */

window.addEventListener("pagehide",() => {

  updateCollection();

  updateRecord();

  saveGame();

  persist();

});

document.addEventListener(

  "visibilitychange",

  () => {

    if (document.hidden) {

      updateCollection();

      updateRecord();

      saveGame();

      persist();

    }

  }

);

$("playerTitleInput").addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();$("playerNameInput").focus();}});

$("playerNameInput").addEventListener(

  "keydown",

  event => {

    if (event.key === "Enter") {

      saveProfile();

    }

  }

);


// Admin activity: separate from scores and saved games.
const activityVisitorId = (() => {
  const key = 'grandkid_activity_visitor_v1';
  try {
    let id = localStorage.getItem(key);
    if (!id || !/^[a-zA-Z0-9_-]{16,100}$/.test(id)) {
      id = crypto.randomUUID(); localStorage.setItem(key,id);
    }
    return id;
  } catch (_) { return crypto.randomUUID(); }
})();
let activityQueue = Promise.resolve();
let lastHeartbeat = 0;
function reportActivity(event, mascotId = currentPage === 'game' ? currentMascot?.id : null) {
  if (event === 'heartbeat' && (document.hidden || Date.now()-lastHeartbeat < 300000)) return;
  if (event === 'heartbeat' || event === 'visit') lastHeartbeat = Date.now();
  const payload = {visitorId:activityVisitorId,event,mascotId:mascotId || null};
  if (save.onlineRegistered && save.playerId && save.onlineSecret) {
    payload.playerId=save.playerId; payload.secret=save.onlineSecret;
  }
  activityQueue = activityQueue.then(async () => {
    try {
      const response=await fetch('/api/activity',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,cache:'no-store'});
      if (!response.ok) console.warn('Activity HTTP',response.status);
    } catch (_) { console.warn('Activity unavailable'); }
  });
}


let accountBusy=false, accountAction='login';
const accountText=(th,en)=>currentLanguage==='th'?th:en;
function renderAccount(){
 const status=$('accountStatus'), buttons=$('accountButtons');
 status.textContent=save.accountUsername?accountText('บัญชี: ','Account: ')+save.accountUsername:accountText('บัญชีผู้เยี่ยมชม','Guest profile');
 buttons.replaceChildren();
 const add=(th,en,fn)=>{const b=document.createElement('button');b.type='button';b.className='secondary-btn';b.textContent=accountText(th,en);b.onclick=fn;buttons.append(b);};
 if(save.accountUsername){add('ออกจากระบบ','Sign out',signOutAccount);add('เข้าสู่ระบบใหม่','Sign in again',()=>openAccount('login'));}
 else {add('สมัครสมาชิก','Register',()=>openAccount('register'));add('เข้าสู่ระบบ','Sign in',()=>openAccount('login'));}
 add('ลืมรหัสผ่าน','Forgot password',()=>openAccount('recover'));
}
function openAccount(action){
 if(accountBusy||busy||profileBusy)return;
 if(action==='register'&&!save.onlineRegistered){alert(accountText('กรุณาบันทึกโปรไฟล์ผู้ปกครองก่อนสมัครสมาชิก','Save your guardian profile before registering.'));openProfileModal();return;}
 accountAction=action;
 $('accountHeading').textContent=action==='register'?accountText('สมัครสมาชิก','Register'):action==='recover'?accountText('ลืมรหัสผ่าน','Forgot password'):accountText('เข้าสู่ระบบ','Sign in');
 $('accountHint').textContent=action==='register'?accountText('ผูกบัญชีกับโปรไฟล์เดิม คะแนนไม่หาย','Link your existing profile and scores.'):accountText('เข้าสู่บัญชีเดิมเพื่อเรียกคืนคะแนน','Restore your existing account and scores.');
 $('accountUserLabel').textContent=accountText('ชื่อผู้ใช้ (a-z, 0-9, . และ _)','Username (a-z, 0-9, . and _)');
 $('accountPassLabel').textContent=action==='recover'?accountText('รหัสผ่านใหม่','New password'):accountText('รหัสผ่าน (อย่างน้อย 8 ตัว)','Password (at least 8 characters)');
 $('accountRecoveryLabel').textContent=accountText('ยืนยันรหัสผ่านใหม่','Confirm new password');
 $('accountCancel').textContent=accountText('ยกเลิก','Cancel');$('accountSubmit').textContent=$('accountHeading').textContent;
 $('accountForm').reset();$('accountUser').value=save.accountUsername||'';$('accountPass').autocomplete=action==='login'?'current-password':'new-password';
 $('accountRecoveryRow').classList.toggle('hidden',action!=='recover');$('accountRecovery').required=action==='recover';
 $('accountError').textContent='';$('accountForm').classList.remove('hidden');$('accountCodeBox').classList.add('hidden');openModal('accountModal');
}
const LEGACY_CLOUD_IMPORT_KEY = SAVE_KEY + '_legacy_cloud_import_v1';
const LEGACY_IMPORTED_PREFIX = SAVE_KEY + '_legacy_imported_';
const LEGACY_ROOM_MEMBERS = {
  team1:['lykyou','paody','rexxa','momo'],
  team2:['avocean','ponpon','any','smyle'],
  team3:['tomafox','neona','muvmuv','babii'],
  team4:['polcasan','samruay','renjin','nongnooong'],
  team5:['kingman','lunar','flarey','wesley'],
  team6:['jummo','jewel','ceri','metaa'],
  team7:['domaii','guinzly','vimmy','mrsaturnworld'],
  team8:['permpoon','jaidee','nilknhake','yuzumumu']
};

function legacyReadRoomState(){
  try{return JSON.parse(localStorage.getItem('mascot2048_team_battle_v1')||'{}')||{};}
  catch(e){return {};}
}
function legacyAllowedRoomMascot(roomId,mascotId){
  return !!LEGACY_ROOM_MEMBERS[roomId] &&
    (mascotId==='lookkhunnoo' || LEGACY_ROOM_MEMBERS[roomId].includes(mascotId));
}
function legacyValidSoloScore(mascotId,score){
  return MASCOTS.some(m=>m.id===mascotId) && Number.isSafeInteger(score) &&
    score>0 && score<=100000000 && score%4===0;
}
function legacyHasImportableData(snapshot){
  return !!snapshot && (
    snapshot.soloScores.length ||
    snapshot.roomMascotScores.length ||
    snapshot.roomPlayerScores.length
  );
}
function legacyBuildSnapshot(sourceSave,targetPlayerId){
  if(!sourceSave || !sourceSave.playerId || !targetPlayerId)return null;
  const sourcePlayerId=String(sourceSave.playerId);
  const soloMap=new Map();
  for(const row of Array.isArray(sourceSave.records)?sourceSave.records:[]){
    if(row?.playerId!==sourcePlayerId)continue;
    const score=Number(row.score);
    if(!legacyValidSoloScore(row.mascotId,score))continue;
    const old=soloMap.get(row.mascotId);
    if(!old || score>old.score)soloMap.set(row.mascotId,{mascotId:row.mascotId,score});
  }

  const roomState=legacyReadRoomState();
  const mascotMap=new Map();
  for(const [roomId,scores] of Object.entries(roomState.teamMascotScores||{})){
    for(const [mascotId,raw] of Object.entries(scores||{})){
      const score=Math.floor(Number(raw)||0);
      if(!legacyAllowedRoomMascot(roomId,mascotId)||!Number.isSafeInteger(score)||score<=0||score>100000000)continue;
      const key=roomId+'|'+mascotId;
      const old=mascotMap.get(key);
      if(!old||score>old.score)mascotMap.set(key,{roomId,mascotId,score});
    }
  }

  const roomPlayerScores=[];
  for(const [roomId,players] of Object.entries(roomState.mvp||{})){
    const row=players?.[sourcePlayerId];
    if(!row)continue;
    const score=Math.floor(Number(row.best)||0);
    const mascotId=String(row.mascotId||'');
    if(!legacyAllowedRoomMascot(roomId,mascotId)||!Number.isSafeInteger(score)||score<=0||score>100000000)continue;
    roomPlayerScores.push({roomId,mascotId,score});
    const key=roomId+'|'+mascotId;
    const old=mascotMap.get(key);
    if(!old||score>old.score)mascotMap.set(key,{roomId,mascotId,score});
  }

  const snapshot={
    version:1,
    targetPlayerId:String(targetPlayerId),
    sourcePlayerId,
    sourceName:[sourceSave.playerTitle,sourceSave.playerName].filter(Boolean).join(''),
    createdAt:Date.now(),
    soloScores:[...soloMap.values()],
    roomMascotScores:[...mascotMap.values()].slice(0,40),
    roomPlayerScores:roomPlayerScores.slice(0,8),
    soloDone:false,
    roomDone:false
  };
  return legacyHasImportableData(snapshot)?snapshot:null;
}
function legacyImportMarker(sourceId,targetId){return LEGACY_IMPORTED_PREFIX+sourceId+'_'+targetId;}
function legacyMergeRecords(previousRecords,sourceSave,accountId,profile){
  const best=new Map();
  const add=(row,expectedId)=>{
    if(!row || (expectedId && row.playerId!==expectedId))return;
    const score=Number(row.score);
    if(!legacyValidSoloScore(row.mascotId,score))return;
    const old=best.get(row.mascotId);
    if(!old || score>Number(old.score||0)){
      best.set(row.mascotId,{
        ...row,
        playerId:accountId,
        playerName:profile.playerName,
        playerTitle:profile.playerTitle,
        avatarMascot:profile.avatarMascot
      });
    }
  };
  for(const row of Array.isArray(previousRecords)?previousRecords:[])add(row,accountId);
  if(sourceSave?.playerId){
    for(const row of Array.isArray(sourceSave.records)?sourceSave.records:[])add(row,String(sourceSave.playerId));
  }
  for(const row of Array.isArray(profile.scores)?profile.scores:[]){
    if(!legacyValidSoloScore(row.mascotId,Number(row.score)))continue;
    const old=best.get(row.mascotId);
    if(!old || Number(row.score)>Number(old.score||0)){
      best.set(row.mascotId,{
        ...row,playerId:accountId,
        playerName:profile.playerName,
        playerTitle:profile.playerTitle,
        avatarMascot:profile.avatarMascot
      });
    }
  }
  return [...best.values()];
}
function legacyMergeProgress(a={},b={}){
  const games={...(a.games||{}),...(b.games||{})};
  const collections={};
  for(const id of new Set([...Object.keys(a.collections||{}),...Object.keys(b.collections||{})])){
    collections[id]=[...new Set([
      ...((a.collections||{})[id]||[]),
      ...((b.collections||{})[id]||[])
    ])];
  }
  return {games,collections};
}
function legacyRemapRoomPlayer(sourceId,targetId,profile){
  if(!sourceId||!targetId||sourceId===targetId)return;
  const roomState=legacyReadRoomState();
  let changed=false;
  roomState.mvp ||= {};
  for(const players of Object.values(roomState.mvp)){
    if(!players || !players[sourceId])continue;
    const old=players[sourceId];
    const current=players[targetId];
    const oldBest=Number(old.best)||0;
    const currentBest=Number(current?.best)||0;
    const winner=oldBest>currentBest?old:current||old;
    players[targetId]={
      ...winner,
      playerId:targetId,
      name:[profile.playerTitle,profile.playerName].filter(Boolean).join(''),
      avatarMascot:profile.avatarMascot,
      best:Math.max(oldBest,currentBest),
      games:(Number(old.games)||0)+(Number(current?.games)||0)
    };
    delete players[sourceId];
    changed=true;
  }
  if(changed){
    try{localStorage.setItem('mascot2048_team_battle_v1',JSON.stringify(roomState));}
    catch(e){console.warn('Could not remap legacy room profile',e);}
  }
}
async function resumeLegacyCloudImport(options={}){
  if(!save?.onlineRegistered || !save?.playerId || !save?.onlineSecret)return {found:false,complete:false};
  let snapshot;
  try{snapshot=JSON.parse(localStorage.getItem(LEGACY_CLOUD_IMPORT_KEY)||'null');}
  catch(e){snapshot=null;}
  if(!snapshot || snapshot.targetPlayerId!==save.playerId)return {found:false,complete:false};
  try{
    if(!snapshot.soloDone){
      if(snapshot.soloScores?.length){
        await onlinePost('score',{records:snapshot.soloScores});
      }
      snapshot.soloDone=true;
      localStorage.setItem(LEGACY_CLOUD_IMPORT_KEY,JSON.stringify(snapshot));
    }
    if(!snapshot.roomDone){
      if(snapshot.roomMascotScores?.length || snapshot.roomPlayerScores?.length){
        await onlinePost('roomSync',{
          mascotScores:snapshot.roomMascotScores||[],
          playerScores:snapshot.roomPlayerScores||[],
          missionCompletions:[],
          playerName:[save.playerTitle,save.playerName].filter(Boolean).join('')||'ผู้เล่น'
        });
      }
      snapshot.roomDone=true;
      localStorage.setItem(LEGACY_CLOUD_IMPORT_KEY,JSON.stringify(snapshot));
    }
    localStorage.setItem(legacyImportMarker(snapshot.sourcePlayerId,snapshot.targetPlayerId),String(Date.now()));
    localStorage.removeItem(LEGACY_CLOUD_IMPORT_KEY);
    await refreshOnline(true);
    if(window.TeamBattle?.syncCloudRoomState)await window.TeamBattle.syncCloudRoomState(true);
    if(!options.silent){
      alert(`กู้คะแนนเก่าขึ้นออนไลน์สำเร็จ\nเกมเดี่ยว ${snapshot.soloScores.length} รายการ\nคะแนนห้อง ${snapshot.roomMascotScores.length} รายการ\nอันดับผู้เล่น ${snapshot.roomPlayerScores.length} รายการ`);
    }
    return {found:true,complete:true,snapshot};
  }catch(error){
    console.warn('Legacy score recovery pending:',error?.message||error);
    try{localStorage.setItem(LEGACY_CLOUD_IMPORT_KEY,JSON.stringify(snapshot));}catch(e){}
    return {found:true,complete:false,error:error?.message||'upload_failed',snapshot};
  }
}
function archiveAccountSave(){const copy={...save};if(copy.accountUsername)delete copy.onlineSecret;localStorage.setItem(SAVE_KEY+'_backup_'+save.playerId,JSON.stringify(copy));}
function installAccount(b,options={}){
 const p=b.player;
 const accountId=p?.id;
 if(typeof accountId!=='string'||!accountId||typeof b.secret!=='string'||!b.secret||!b.username)throw Error('invalid_account_response');
 // Repair only records from the same authenticated username with missing IDs.
 const sameAccount=save.accountUsername===b.username;
 const brokenAccount=sameAccount&&save.playerId!==accountId;
 const repaired=brokenAccount?{...save,records:(save.records||[]).filter(r=>r.playerId==null||r.playerId===accountId).map(r=>({...r,playerId:accountId}))}:null;
 const sourceSave=options.importLegacy && save && !save.accountUsername ? JSON.parse(JSON.stringify(save)) : null;
 let previous=save.playerId===accountId?save:repaired;
 if(!previous){try{previous=JSON.parse(localStorage.getItem(SAVE_KEY+'_backup_'+accountId)||'null');}catch(e){}}
 const legacySnapshot=options.importLegacy && sourceSave ? legacyBuildSnapshot(sourceSave,accountId) : null;
 if(legacySnapshot){
   try{localStorage.setItem(LEGACY_CLOUD_IMPORT_KEY,JSON.stringify(legacySnapshot));}
   catch(e){console.warn('Could not stage legacy score import',e);}
 }
 const records=legacyMergeRecords(previous?.records,sourceSave,accountId,{
   playerName:p.playerName,playerTitle:p.playerTitle,avatarMascot:p.avatarMascot,scores:b.scores||[]
 });
 const progress=legacyMergeProgress(sourceSave||{},previous||{});
 legacyRemapRoomPlayer(sourceSave?.playerId,accountId,p);
 clearTimeout(syncTimer);syncTimer=null;
 save={playerId:accountId,playerName:p.playerName,playerTitle:p.playerTitle,avatarMascot:p.avatarMascot,onlineRegistered:true,onlineSecret:b.secret,accountUsername:b.username,games:progress.games,collections:progress.collections,records};
 onlineRecords=[];onlineReady=false;rankingCache.clear();
 persist();
}
function legacyFindBackupCandidates(){
 const candidates=[];
 const prefix=SAVE_KEY+'_backup_';
 for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i);
   if(!key || !key.startsWith(prefix))continue;
   let data;
   try{data=JSON.parse(localStorage.getItem(key)||'null');}catch(e){continue;}
   if(!data?.playerId || data.playerId===save.playerId)continue;

   // Skip only completed imports. Older account-linked backups are included
   // and shown for explicit user confirmation instead of being silently ignored.
   const marker=localStorage.getItem(legacyImportMarker(data.playerId,save.playerId));
   if(marker)continue;

   const snapshot=legacyBuildSnapshot(data,save.playerId);
   if(snapshot){
     candidates.push({
       key,
       data,
       snapshot,
       marker,
       accountUsername:String(data.accountUsername||'')
     });
   }
 }
 return candidates.sort((a,b)=>
   Number(b.data.updatedAt||b.data.date||0)-Number(a.data.updatedAt||a.data.date||0)
 );
}

let legacyRecoveryScanBusy=false;
let legacyRecoveryScanDone=false;

async function recoverLegacyBackupIfAvailable(options={}){
 if(legacyRecoveryScanBusy)return {found:false,complete:false,busy:true};
 if(!save?.onlineRegistered || !save?.accountUsername || !save?.onlineSecret){
   return {found:false,complete:false,reason:'not_signed_in'};
 }

 legacyRecoveryScanBusy=true;
 try{
   // Resume a staged legacy import first. Never discard a partially uploaded snapshot.
   const pending=await resumeLegacyCloudImport({silent:true});
   if(pending.found){
     if(pending.complete){
       if(!options.silent)alert(`กู้คะแนนเก่าขึ้นออนไลน์สำเร็จ\nเกมเดี่ยว ${pending.snapshot.soloScores.length} รายการ\nคะแนนห้อง ${pending.snapshot.roomMascotScores.length} รายการ`);
     }else if(!legacyRecoveryScanDone && !options.silent){
       alert('พบข้อมูลคะแนนเก่าที่รอส่งขึ้นออนไลน์ แต่ส่งไม่สำเร็จ ข้อมูลยังเก็บอยู่ในเครื่อง ระบบจะลองใหม่อีกครั้ง');
     }
     return pending;
   }

   const candidates=legacyFindBackupCandidates();

   // No separate *_backup_* file does NOT mean this browser has no local scores.
   // Upload the active profile's local solo and Room Battle scores instead.
   if(!candidates.length){
     const soloCount=(save.records||[]).filter(r=>
       r?.playerId===save.playerId &&
       legacyValidSoloScore(r.mascotId,Number(r.score))
     ).length;
     const room=legacyReadRoomState();
     const roomCount=Object.values(room.teamMascotScores||{}).reduce(
       (sum,rows)=>sum+Object.values(rows||{}).filter(v=>Number(v)>0).length,0
     );

     let soloOK=true, roomOK=true;
     if(soloCount){
       soloOK=await syncOnline();
     }
     if(window.TeamBattle?.syncCloudRoomState){
       const roomSyncResult=await window.TeamBattle.syncCloudRoomState(true);
       // Team Battle retains this key whenever an upload is pending/failed.
       roomOK=!!roomSyncResult && !localStorage.getItem('mascot2048_room_pending_cloud_v1');
     }

     if(soloOK && roomOK){
       legacyRecoveryScanDone=true;
       // Automatic recovery stays silent so it never interrupts gameplay.
       return {found:!!(soloCount||roomCount),complete:true,reason:'active_device_synced',
         snapshot:{soloScores:Array(soloCount),roomMascotScores:Array(roomCount),roomPlayerScores:[]}};
     }

     // Keep the scan eligible for retry, without showing an automatic popup.
     legacyRecoveryScanDone=false;
     return {found:!!(soloCount||roomCount),complete:false,reason:'upload_failed'};
   }

   let selected=null;

   if(candidates.length===1){
     selected=candidates[0];
     const snap=selected.snapshot;
     const profileName=[selected.data.playerTitle,selected.data.playerName].filter(Boolean).join('')||'ไม่ทราบชื่อ';
     const accountLine=selected.accountUsername?`\nบัญชีเดิม: ${selected.accountUsername}`:'';
     const message=
       `พบข้อมูลสำรองคะแนนเก่า\nโปรไฟล์: ${profileName}${accountLine}\n`+
       `เกมเดี่ยว ${snap.soloScores.length} รายการ\n`+
       `คะแนนห้อง ${snap.roomMascotScores.length} รายการ\n`+
       `อันดับผู้เล่น ${snap.roomPlayerScores.length} รายการ\n\n`+
       'ต้องการนำคะแนนจากโปรไฟล์นี้ไปรวมกับบัญชีที่กำลังเข้าสู่ระบบหรือไม่?';
     if(!confirm(message)){
       localStorage.setItem(legacyImportMarker(selected.data.playerId,save.playerId),'declined:'+Date.now());
       legacyRecoveryScanDone=true;
       return {found:true,complete:false,declined:true};
     }
   }else{
     const lines=candidates.map((c,i)=>{
       const s=c.snapshot;
       const name=[c.data.playerTitle,c.data.playerName].filter(Boolean).join('')||'ไม่ทราบชื่อ';
       const account=c.accountUsername?` | บัญชี ${c.accountUsername}`:'';
       return `${i+1}. ${name}${account} | เดี่ยว ${s.soloScores.length} | ห้อง ${s.roomMascotScores.length}`;
     });
     const answer=prompt(
       'พบไฟล์สำรองหลายโปรไฟล์ กรุณาเลือกเฉพาะโปรไฟล์ของคุณ\n\n'+
       lines.join('\n')+
       '\n\nพิมพ์หมายเลขที่ต้องการกู้ (กดยกเลิกเพื่อยังไม่กู้)'
     );
     if(answer===null || !/^\d+$/.test(answer) ||
        Number(answer)<1 || Number(answer)>candidates.length){
       legacyRecoveryScanDone=true;
       return {found:true,complete:false,declined:true};
     }
     selected=candidates[Number(answer)-1];
   }

   const snap=selected.snapshot;
   localStorage.setItem(LEGACY_CLOUD_IMPORT_KEY,JSON.stringify(snap));

   const profile={
     playerName:save.playerName,
     playerTitle:save.playerTitle,
     avatarMascot:save.avatarMascot
   };
   const records=legacyMergeRecords(save.records,selected.data,save.playerId,profile);
   const progress=legacyMergeProgress(selected.data,save);
   legacyRemapRoomPlayer(selected.data.playerId,save.playerId,profile);

   save.records=records;
   save.games=progress.games;
   save.collections=progress.collections;
   persist();

   const result=await resumeLegacyCloudImport({silent:true});
   if(result.complete){
     localStorage.setItem(legacyImportMarker(selected.data.playerId,save.playerId),String(Date.now()));
     legacyRecoveryScanDone=true;
     alert(
       `กู้คะแนนเก่าขึ้นออนไลน์สำเร็จ\n`+
       `เกมเดี่ยว ${snap.soloScores.length} รายการ\n`+
       `คะแนนห้อง ${snap.roomMascotScores.length} รายการ\n`+
       `อันดับผู้เล่น ${snap.roomPlayerScores.length} รายการ`
     );
   }else{
     alert(
       'พบคะแนนเก่าแล้ว แต่ส่งขึ้น Cloudflare ไม่สำเร็จ\n'+
       'ข้อมูลยังเก็บอยู่ในเครื่องและจะไม่ถูกลบ\n\n'+
       `สาเหตุ: ${result.error||'ตรวจสอบ API / Session / D1'}`
     );
   }
   return result;
 }catch(error){
   console.error('Legacy score recovery failed:',error);
   alert('ระบบกู้คะแนนพบข้อผิดพลาด: '+(error?.message||'unknown error')+'\nข้อมูลในเครื่องยังไม่ถูกลบ');
   return {found:false,complete:false,error:error?.message||'recovery_failed'};
 }finally{
   legacyRecoveryScanBusy=false;
 }
}
function signOutAccount(){
  // Do not block sign-out merely because a score upload is in progress.
  if(accountBusy || profileBusy){
    alert(accountText('กรุณารอให้ระบบบัญชีดำเนินการเสร็จก่อน','Please wait for the account operation to finish.'));
    return;
  }

  if(!save?.accountUsername){
    renderAccount();
    return;
  }

  if(!confirm(accountText(
    'ออกจากระบบบนอุปกรณ์นี้? คะแนนออนไลน์และข้อมูลสำรองจะยังคงอยู่',
    'Sign out on this device? Online scores and the local backup will be retained.'
  ))) return;

  try{
    // Preserve the signed-in profile and its local scores for a later sign-in.
    archiveAccountSave();

    // Stop only this browser's delayed upload timer.
    if(syncTimer){
      clearTimeout(syncTimer);
      syncTimer=null;
    }

    // Switch this browser to a fresh guest profile.
    // Keep the archived account backup; do not revoke other devices' sessions.
    save={
      playerId:createId(),
      playerName:'',
      playerTitle:'',
      avatarMascot:'polcasan',
      games:{},
      records:[],
      collections:{}
    };

    persist();
    location.reload();
  }catch(e){
    console.error('Sign out failed:',e);
    alert(accountText('ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง','Sign out failed. Please try again.'));
  }
}
$('accountForm').addEventListener('submit',async e=>{
 e.preventDefault();if(accountBusy||profileBusy||onlineBusy)return;
 const username=$('accountUser').value.trim().normalize('NFKC').toLowerCase();
 if(!/^[a-z0-9_.]{4,30}$/.test(username)){$('accountError').textContent=accountText('ชื่อผู้ใช้ต้องมี 4–30 ตัว','Username must contain 4–30 valid characters.');return;}
 if(accountAction==='recover'&&$('accountPass').value!==$('accountRecovery').value){$('accountError').textContent=accountText('รหัสผ่านไม่ตรงกัน','Passwords do not match');return;}
 if(accountAction==='login'){const localRoom=legacyReadRoomState();const hasLocal=!save.accountUsername&&((save.records||[]).some(r=>r.playerId===save.playerId&&Number(r.score)>0)||Object.keys(localRoom.teamMascotScores||{}).length>0||Object.values(localRoom.mvp||{}).some(players=>Number(players?.[save.playerId]?.best)>0));const prompt=hasLocal?accountText('ต้องการเข้าสู่ระบบและนำคะแนนเก่าจากอุปกรณ์นี้ไปรวมกับบัญชีนี้หรือไม่?','Sign in and import the old scores stored on this device into this account?'):accountText('เปลี่ยนไปใช้บัญชีนี้หรือไม่? ข้อมูลจากบัญชีอื่นที่เคยเข้าสู่ระบบจะไม่ถูกรวม','Switch to this account? Data from another signed-in account will not be merged.');if(!confirm(prompt))return;}
 accountBusy=true;$('accountSubmit').disabled=true;$('accountCancel').disabled=true;$('accountError').textContent='';
 try{
  if(accountAction!=='register')archiveAccountSave();
  const response=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:accountAction,username,password:$('accountPass').value,id:save.playerId,secret:onlineSecret()})});
  const b=await response.json();if(!response.ok||!b.ok)throw Error(b.error||'server');
  let legacyImportResult=null;if(accountAction==='register'){save.accountUsername=b.username;persist();}else{installAccount(b,{importLegacy:accountAction==='login'});if(accountAction==='login')legacyImportResult=await resumeLegacyCloudImport({silent:true});}
  $('accountForm').reset();renderProfile();
  if(legacyImportResult?.found&&!legacyImportResult.complete)alert(accountText('เข้าสู่ระบบสำเร็จ แต่การกู้คะแนนเก่ายังส่งขึ้นออนไลน์ไม่ครบ ระบบเก็บข้อมูลไว้และจะลองใหม่อัตโนมัติ ('+String(legacyImportResult.error||'upload_failed')+')','Signed in, but the old scores could not all be uploaded. They are safely saved and will be retried automatically.'));
  else if(legacyImportResult?.complete)alert(`กู้คะแนนเก่าขึ้นออนไลน์สำเร็จ\nเกมเดี่ยว ${legacyImportResult.snapshot.soloScores.length} รายการ\nคะแนนห้อง ${legacyImportResult.snapshot.roomMascotScores.length} รายการ`);
  if(accountAction==='recover')alert(accountText('เปลี่ยนรหัสผ่านแล้ว','Password changed'));
  closeModal('accountModal');location.reload();
 }catch(err){const messages={invalid_account_response:['ข้อมูลบัญชีจากเซิร์ฟเวอร์ไม่ครบ กรุณาลองเข้าสู่ระบบใหม่','Incomplete account response. Please sign in again.'],too_many_attempts:['ลองหลายครั้งเกินไป กรุณารอสักครู่','Too many attempts. Try again later.'],wrongCredentials:['ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง','Incorrect username or password'],duplicateAccount:['ชื่อผู้ใช้นี้ถูกใช้แล้ว','Username already taken'],alreadyRegistered:['โปรไฟล์นี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ','This profile already has an account. Please sign in.'],rateLimit:['ลองหลายครั้งเกินไป กรุณารอ 15 นาที','Too many attempts. Wait 15 minutes.'],wrongRecoveryCode:['รหัสกู้คืนไม่ถูกต้อง','Incorrect recovery code'],auth:['กรุณาใช้เครื่องที่ยังเข้าถึงบัญชีนี้ได้','Use a device that still has access to this account.']};const m=messages[err.message]||['ดำเนินการไม่สำเร็จ กรุณาลองใหม่','Unable to complete request. Try again.'];$('accountError').textContent=accountText(...m);}
 finally{accountBusy=false;$('accountSubmit').disabled=false;$('accountCancel').disabled=false;}
});

applyStaticLanguage();

renderHome();

// Unified online sync: solo leaderboard + room leaderboard + MVP + daily Joker missions.
// Delayed one task so the TeamBattle module below is available before first sync.
setTimeout(()=>void syncAllCloudData(true),0);
let lastScheduledCloudRefresh = 0;
function refreshVisibleCloudData(){
  if(document.hidden || Date.now()-lastScheduledCloudRefresh < 300000)return;
  lastScheduledCloudRefresh=Date.now();
  void syncAllCloudData(false);
}
setInterval(()=>{
  if(document.hidden)return;
  lastScheduledCloudRefresh=Date.now();
  void syncAllCloudData(false);
},300000);
document.addEventListener('visibilitychange',refreshVisibleCloudData);
window.addEventListener('focus',refreshVisibleCloudData);
window.addEventListener('pageshow',refreshVisibleCloudData);
reportActivity('visit');
setInterval(()=>{if(!document.hidden) reportActivity('heartbeat');},300000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden) reportActivity('heartbeat');});
window.addEventListener('online',()=>reportActivity('heartbeat'));

persist();

if (!save.playerName || !save.playerTitle || !save.onlineRegistered) {

  openProfileModal();

}

</script>

<script>
function applyDarkMode(mode) {
 document.documentElement.dataset.mode=mode;
 if(typeof updateScoreContrast==='function') updateScoreContrast();
 const dark=mode==='dark';
 document.querySelectorAll('.dark-toggle').forEach(b=>{
 b.setAttribute('aria-pressed',String(dark));
 b.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/></svg>';
 });
 document.querySelector('meta[name="theme-color"]').content=dark?'#20252d':'#edf5ff';
}
function toggleDarkMode(){const mode=document.documentElement.dataset.mode==='dark'?'light':'dark';applyDarkMode(mode);try{localStorage.setItem('mascot2048_mode',mode)}catch(e){}}
let savedMode='light';try{savedMode=localStorage.getItem('mascot2048_mode')==='dark'?'dark':'light'}catch(e){}applyDarkMode(savedMode);
</script>


<style>
/* Room Battle refinement: smoother board, clearer banner and rankings */
.tb-home-card{position:relative;overflow:hidden;margin:20px 0 14px;padding:18px 16px;border:2px solid #fff;border-radius:24px;background:linear-gradient(115deg,#d9edff 0%,#f4e6f5 52%,#fff0ce 100%);box-shadow:0 6px 0 #d5e2f0,0 12px 24px #a7bdd31f;color:#486b91;transition:transform .16s ease,box-shadow .16s ease}
.tb-home-card:active{transform:translateY(3px);box-shadow:0 2px 0 #d5e2f0}
.tb-home-card:before{content:"";position:absolute;width:150px;height:150px;right:-38px;top:-78px;border-radius:50%;background:#ffffff55}
.tb-home-card .tb-home-row{position:relative;z-index:1;gap:13px}
.tb-home-card .tb-home-icon{width:58px;height:58px;flex:0 0 58px;border-radius:19px;background:#ffffffd9;box-shadow:0 3px 0 #d5e4f2}
.tb-home-kicker{display:block;font-size:9px;letter-spacing:1.2px;font-weight:900;color:#8a9db7;margin-bottom:3px}
.tb-home-card .tb-home-title{display:block;font-size:19px;line-height:1.2;font-weight:950;color:#527eac}
.tb-home-card .tb-home-sub{display:block;font-size:11px;line-height:1.45;color:#7188a4;margin-top:5px}
.tb-home-cta{display:flex;align-items:center;gap:4px;flex:0 0 auto;padding:8px 10px;border-radius:13px;background:#ffffffd9;color:#648bb5;font-size:11px;font-weight:900;box-shadow:0 3px 0 #dce7f3}
.tb-home-cta b{font-size:18px;line-height:12px}
.tb-joker-description{font-size:10px;line-height:1.55;color:#8c7990;margin-top:5px}
.tb-game-topline{display:flex;align-items:center;gap:10px;margin:2px 0 8px}
.tb-game-banner{position:relative;height:clamp(112px,30vw,148px);width:100%;overflow:hidden;border:3px solid #fff;border-radius:22px;box-shadow:0 5px 0 #dce7f3,0 10px 22px #7e9bb31f;background:linear-gradient(120deg,var(--tb-c1),var(--tb-c2),var(--tb-c3),var(--tb-c4))}
.tb-game-cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;border-radius:0;filter:saturate(1.04)}
.tb-game-banner-shade{position:absolute;inset:0;background:linear-gradient(90deg,#23384fbd 0%,#23384f4f 55%,#23384f08 100%),linear-gradient(0deg,#23384f55,transparent 55%)}
.tb-game-banner-copy{position:absolute;left:16px;bottom:13px;z-index:2;max-width:75%;text-shadow:0 2px 8px #17283b66}
.tb-game-banner-copy .tb-eyebrow{color:#fff;font-size:10px;letter-spacing:1.6px}
.tb-game-name{font-size:22px;font-weight:950;line-height:1.2;color:#fff;overflow-wrap:anywhere}
.tb-game-banner .tb-charm{position:absolute;right:13px;top:12px;z-index:2;width:55px;filter:drop-shadow(0 2px 5px #20364c55)}
.tb-stats{margin-top:11px}
.tb-board{margin-top:12px;gap:6px;padding:8px;will-change:contents}
.tb-tile{display:grid;place-items:center;overflow:hidden;isolation:isolate}
.tb-piece{position:absolute;inset:0;display:block;transform:translate(0,0);will-change:transform,opacity}
.tb-piece img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.tb-piece span{position:absolute;right:3px;bottom:3px;background:#ffffffed;padding:2px 5px;border-radius:5px;font-size:10px;font-weight:900;color:#52677e;z-index:2}



to{transform:scale(1);opacity:1}}
65%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
.tb-actions{padding-top:40px;padding-bottom:5px;margin:10px 0 8px;gap:10px}
.tb-actions .mascot-decoration{top:-49px;height:65px}
.tb-actions .mascot-decoration svg{height:65px;max-width:90px}
.tb-actions .cute-btn{height:73px}
.tb-actions .cute-btn:disabled{opacity:.48}
.tb-ranking-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:18px 0 10px;color:#527eac;font-size:14px}
.tb-ranking-heading span{font-size:10px;color:#91a2b7;font-weight:500}
.tb-top-team{padding:14px;border:2px solid #fff;border-radius:20px;background:linear-gradient(120deg,#fff3d6,#f7e8f2,#e5f1ff);box-shadow:0 4px 0 #dce7f3;margin:4px 0 15px}
.tb-top-team-inner{display:flex;align-items:center;gap:12px}
.tb-top-team img{width:86px;height:70px;object-fit:cover;border-radius:13px;border:2px solid #fff}
.tb-top-team .tb-top-label{font-size:10px;font-weight:900;letter-spacing:1px;color:#a17d38}
.tb-top-team .tb-top-name{font-size:18px;font-weight:950;color:#527eac}
.tb-top-team .tb-top-score{font-size:23px;font-weight:950;color:#a17d38}
.tb-ranking{cursor:pointer;border:2px solid #fff;transition:transform .14s ease}
.tb-ranking:active{transform:scale(.985)}
.tb-ranking .tb-ranking-meta{font-size:10px;color:#91a2b7;margin-top:2px}
.tb-ranking-foot{font-size:10px;color:#91a2b7;text-align:center;margin:13px 0 4px}
.tb-player-note{display:inline-flex;align-items:center;gap:9px;padding:8px 12px;margin:5px 0 13px;background:linear-gradient(120deg,#fff4d9,#f6eafa);border:2px solid #fff;border-radius:14px;color:#987a43;font-weight:900;box-shadow:0 3px 0 #e8dfd1}
.tb-player-note svg{width:32px;height:32px;flex:0 0 32px}
.tb-mvp-tag{display:inline-flex;align-items:center;gap:4px;background:#fff0c9;color:#9a7a39}
.tb-mvp-tag:before{content:"✦";font-size:11px}
@media(max-width:370px){.tb-game-name{font-size:19px}.tb-game-banner{height:112px}.tb-home-card .tb-home-title{font-size:17px}.tb-home-cta{padding:7px 8px}}
@media(prefers-reduced-motion:reduce){.tb-piece,.tb-piece-slide,.tb-piece-spawn,.tb-piece-merge{animation:none!important;transition:none!important}}
.tb-instructions{margin:8px 0 12px;padding:9px 12px;background:#ffffffb8;border:1px solid #e2ebf5;border-radius:13px;color:#8396ad;font-size:11px;line-height:1.65}
.tb-instructions summary{cursor:pointer;font-weight:850;color:#648bb5;list-style:none}
.tb-instructions summary::-webkit-details-marker{display:none}
.tb-instructions summary:after{content:"＋";float:right;font-size:14px}
.tb-instructions[open] summary:after{content:"−"}
.tb-instructions div{padding-top:7px}
.tb-ranking{width:100%;text-align:left;color:inherit;font:inherit}

/* Room Battle polish v4 */
.tb-home-card{margin:13px 0 10px;padding:17px 16px;border-radius:23px;background:linear-gradient(112deg,#dceeff 0%,#f4e6f5 48%,#fff0d4 100%);box-shadow:0 5px 0 #d5e2f0,0 10px 22px #a7bdd326}
.tb-home-card .tb-home-icon{background:linear-gradient(145deg,#fff,#f8f2ff);border:2px solid #fff;box-shadow:0 4px 0 #d5e4f2}
.tb-home-kicker{letter-spacing:1.4px;color:#8b91ad}
.tb-home-card .tb-home-title{font-size:20px;letter-spacing:-.2px}
.tb-home-card .tb-home-sub{font-size:11px;color:#667e9b}
.tb-game-topline{margin:0 0 6px}
.tb-game-banner{display:flex;align-items:stretch;height:clamp(108px,29vw,136px);border:3px solid #fff;border-radius:23px;box-shadow:0 5px 0 #dce7f3,0 10px 22px #7e9bb326;background:linear-gradient(115deg,color-mix(in srgb,var(--tb-c1) 76%,white),color-mix(in srgb,var(--tb-c2) 76%,white),color-mix(in srgb,var(--tb-c3) 76%,white),color-mix(in srgb,var(--tb-c4) 76%,white))}
.tb-game-cover{position:relative;inset:auto;width:42%;height:100%;flex:0 0 42%;object-fit:cover;border:0;border-right:3px solid #fff;border-radius:0;filter:saturate(1.08)}
.tb-game-banner-copy{position:relative;left:auto;bottom:auto;z-index:2;display:flex;flex:1;min-width:0;max-width:none;flex-direction:column;justify-content:center;padding:10px 12px 9px;text-shadow:none}
.tb-banner-kicker{font-size:8px;line-height:1.2;letter-spacing:1px;font-weight:900;color:#657e98;margin-bottom:6px}
.tb-banner-team{font-size:13px;font-weight:950;color:#527eac;line-height:1.15}
.tb-game-banner-copy .tb-game-name{font-size:clamp(17px,4.8vw,23px);line-height:1.15;color:#354b65;text-shadow:none;margin-top:4px;overflow-wrap:anywhere}
.tb-banner-sparkle{font-size:10px;letter-spacing:2px;color:#fff;opacity:.95;margin-top:6px;text-shadow:0 1px 2px #8da6c0}
.tb-game-banner .tb-charm{right:7px;top:5px;width:38px;opacity:.9;filter:drop-shadow(0 2px 4px #20364c33)}
.tb-game-banner-copy{padding-right:42px}
.tb-actions{padding-top:30px;padding-bottom:3px;margin:3px 0 6px;gap:8px}
.tb-actions .mascot-decoration{top:-39px;height:55px}
.tb-actions .mascot-decoration svg{height:55px;max-width:86px}
.tb-actions .cute-btn{height:72px}
.tb-ranking-heading{margin:13px 0 9px}
.tb-top-team{position:relative;overflow:hidden;padding:15px;border-radius:22px;background:linear-gradient(120deg,#fff0cf 0%,#f7e7f1 48%,#e4f1ff 100%);box-shadow:0 5px 0 #dce7f3;margin:4px 0 13px}
.tb-top-team:after{content:"✦  ✧  ✦";position:absolute;right:12px;top:7px;color:#d7b66f;letter-spacing:5px;font-size:13px;opacity:.85}
.tb-top-team-inner{position:relative;z-index:1}
.tb-top-team img{width:94px;height:76px;border-radius:15px;box-shadow:0 3px 0 #dce7f3}
.tb-top-team .tb-top-label{font-size:9px;letter-spacing:1.1px;color:#a17d38}
.tb-top-team .tb-top-name{font-size:20px}
.tb-top-team .tb-top-score{font-size:22px}
.tb-ranking{padding:10px;border-radius:17px;gap:10px}
.tb-ranking .tb-ranking-meta{display:none}
.tb-player-note{display:none!important}
.tb-player-info small{display:none}
.tb-player-row{padding:10px;margin-bottom:8px}
.tb-mvp-emblem{width:66px;height:66px;flex:0 0 66px;display:grid;place-items:center;border-radius:21px;background:linear-gradient(145deg,#fff,#fff0d2 55%,#f7e6f3);border:2px solid #fff;box-shadow:0 4px 0 #e7d9c3;color:#a17d38}
.tb-mvp-emblem svg{width:49px;height:49px;filter:drop-shadow(0 2px 1px #c9b48b55)}
.tb-mvp-tag{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:99px;background:#fff0c9;color:#9a7a39;font-size:9px;font-weight:900}
.tb-mvp-tag svg{width:12px;height:12px}
.tb-player-rank.is-mvp{width:34px;height:34px;display:grid;place-items:center;border-radius:12px;background:#fff0ce;color:#a17d38}
.tb-joker-description{padding:9px 10px;margin-top:7px;border-radius:11px;background:#fff9fd;border:1px solid #f1deeb;color:#816d83;font-size:10px;line-height:1.65}
.tb-joker-description b{color:#986b86}
.tb-joker-description b:last-child{display:block;margin-top:4px}
.tb-piece{transform:translate3d(0,0,0);backface-visibility:hidden;will-change:transform,opacity}



.tb-board{contain:layout paint;will-change:transform}
.tb-tile{contain:layout paint}
@media(max-width:370px){.tb-game-banner{height:108px}.tb-game-cover{width:40%;flex-basis:40%}.tb-banner-kicker{font-size:7px}.tb-game-banner-copy{padding-left:9px;padding-right:35px}.tb-actions{padding-top:28px}.tb-actions .mascot-decoration{top:-36px}}
@media(prefers-reduced-motion:reduce){.tb-game-banner,.tb-ranking,.tb-home-card{transition:none!important}}

/* Room Battle V6: profile-first, daily missions, dark mode and compact controls */
.ranking-mode-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:4px 0 14px;padding:5px;border-radius:15px;background:#eaf0f7}
.ranking-mode-tabs button{border:0;border-radius:11px;padding:10px 12px;background:transparent;color:#71839a;font:inherit;font-weight:850;cursor:pointer}
.ranking-mode-tabs button.active{background:#fff;color:#527eac;box-shadow:0 2px 7px #7d91a51f}
.tb-home-icon{overflow:hidden}
.tb-home-card .tb-home-icon svg{width:48px;height:48px;filter:drop-shadow(0 2px 2px #7895b322)}
.tb-mvp{gap:13px}
.tb-mvp-avatar-wrap{position:relative;width:76px;height:76px;flex:0 0 76px}
.tb-mvp-avatar{width:76px;height:76px;object-fit:cover;border-radius:21px;border:3px solid #fff;box-shadow:0 3px 0 #e3d8c8}
.tb-mvp-corner{position:absolute;right:-5px;bottom:-5px;width:27px;height:27px;display:grid;place-items:center;border-radius:50%;background:#fff4cf;border:2px solid #fff;box-shadow:0 2px 4px #8b775033}
.tb-mvp-corner svg{width:17px;height:17px}
.tb-mvp-kicker{color:#9a7a39!important;font-weight:900}
.tb-mvp-caption{color:#8b91a0!important}
.tb-joker-panel{padding:12px;background:linear-gradient(120deg,#fff3fa,#f4eafa,#f9f1dd);border:2px solid #fff;border-radius:19px;box-shadow:0 4px 0 #eadde8;margin-top:17px}
.tb-joker{margin:0;background:transparent;padding:2px 1px 10px}
.tb-joker-title{font-size:17px;color:#875d83}
.tb-joker-special{font-size:11px;line-height:1.5;color:#8d6488;margin-top:4px;font-weight:850}
.tb-joker-multiplier{flex:0 0 auto;padding:7px 9px;border-radius:11px;background:#fff;color:#9b6c91;font-size:16px;font-weight:950;box-shadow:0 2px 0 #e8d2e3}
.tb-joker-button{margin-top:2px}
.tb-daily-card{margin-top:13px;padding:14px;border:1px solid #e5eaf1;border-radius:17px;background:#fff}
.tb-daily-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:9px;color:#527eac}
.tb-daily-head b{font-size:15px}
.tb-daily-head span{font-size:10px;color:#91a2b7;white-space:nowrap}
.tb-daily-mission{padding:10px 0;border-top:1px solid #edf0f5}
.tb-daily-mission:first-child{border-top:0}
.tb-daily-mission-copy{display:flex;justify-content:space-between;gap:8px;align-items:center}
.tb-daily-mission-copy b{font-size:12px;color:#526b86}
.tb-daily-mission-copy small{font-size:10px;color:#91a2b7;text-align:right}
.tb-daily-progress-wrap{display:flex;align-items:center;gap:9px;margin-top:7px}
.tb-daily-progress{height:6px;flex:1;border-radius:99px;background:#edf1f6;overflow:hidden}
.tb-daily-progress i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#a8d8ca,#a8c9ef)}
.tb-daily-progress-wrap span{font-size:10px;color:#8092a8;min-width:90px;text-align:right}
.tb-daily-mission.done .tb-daily-mission-copy b{color:#5e9a78}
.tb-game-banner.tb-mascot-header{height:clamp(112px,34vw,160px);display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(120deg,color-mix(in srgb,var(--tb-c1) 50%,#fff),color-mix(in srgb,var(--tb-c2) 50%,#fff),color-mix(in srgb,var(--tb-c3) 50%,#fff),color-mix(in srgb,var(--tb-c4) 50%,#fff));}
.tb-game-banner.tb-mascot-header .tb-game-cover{position:relative;inset:auto;width:100%;height:100%;flex:1;object-fit:contain;border:0;border-radius:0;filter:drop-shadow(0 4px 8px #34445b33)}
.tb-actions{padding-top:25px!important;padding-bottom:8px!important;margin:4px 0 8px!important;gap:8px!important}
.tb-actions .mascot-decoration{top:-35px!important;height:51px!important}
.tb-actions .mascot-decoration svg{height:51px!important;max-width:82px!important}
.tb-actions .cute-btn{height:76px!important;min-height:76px!important;display:flex;align-items:flex-end;justify-content:center;padding:0 3px 10px!important;overflow:visible!important}
.tb-actions .cute-btn span{display:block;line-height:1.15;white-space:normal;text-align:center;font-size:clamp(10px,2.8vw,12px);transform:none!important;position:relative;top:0!important}
.tb-actions .cute-btn .mascot-decoration{pointer-events:none}
.tb-player-row{align-items:center}
.tb-player-info small{display:block!important;font-size:10px;color:#91a2b7;margin-top:4px}
.tb-player-score-wrap{min-width:68px;text-align:right}
.tb-player-score-wrap small{display:block;font-size:9px;color:#91a2b7}
.tb-player-score-wrap strong{font-size:17px;color:#527eac;font-variant-numeric:tabular-nums}
.tb-rank-mvp-star{font-size:18px;color:#b48b3d}
.tb-main-leader{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px;margin:2px 0 13px;border:2px solid #fff;border-radius:19px;background:linear-gradient(120deg,#fff1d5,#f5e8f5,#e4f1ff);box-shadow:0 4px 0 #dce7f3}
.tb-main-leader-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.tb-main-leader-copy small{font-size:9px;letter-spacing:1px;color:#9a7a39;font-weight:900}
.tb-main-leader-copy b{font-size:17px;color:#527eac;line-height:1.25}
.tb-main-leader-copy span{font-size:12px;color:#8b7892}
.tb-main-leader img{width:94px;height:72px;object-fit:cover;border:2px solid #fff;border-radius:13px;flex:0 0 94px}
.tb-main-team-row{display:flex;align-items:center;gap:10px;width:100%;padding:10px;margin:0 0 9px;border:2px solid #fff;border-radius:16px;background:#fff;box-shadow:0 3px 0 #dce7f3;text-align:left;color:#526b86;font:inherit;cursor:pointer}
.tb-main-team-row.first{background:#fff8e8}
.tb-main-rank{width:25px;text-align:center;color:#527eac}
.tb-main-team-row img{width:55px;height:55px;object-fit:cover;border-radius:11px}
.tb-main-team-info{display:flex;flex-direction:column;flex:1;min-width:0;gap:3px}
.tb-main-team-info b{font-size:13px}
.tb-main-team-info strong{font-size:12px;color:#527eac}
.tb-main-team-info i{height:5px;border-radius:99px;background:#edf1f6;overflow:hidden}
.tb-main-team-info em{display:block;height:100%;border-radius:99px;background:#9fc4e8}
.tb-main-chevron{font-size:22px;color:#91a2b7}
.tb-main-locked{display:flex;flex-direction:column;align-items:center;gap:8px;padding:25px 16px;border:2px solid #fff;border-radius:18px;background:#fff;box-shadow:0 4px 0 #dce7f3;text-align:center;color:#527eac}
.tb-main-locked span{font-size:12px;color:#91a2b7}
.tb-main-locked button{padding:10px 15px;border:0;border-radius:12px;background:#82b1e4;color:#fff;font-weight:850}
html[data-mode="dark"] .ranking-mode-tabs{background:#282f39}
html[data-mode="dark"] .ranking-mode-tabs button{color:#b4bfce}
html[data-mode="dark"] .ranking-mode-tabs button.active{background:#3a4655;color:#f1f4f8;box-shadow:none}
html[data-mode="dark"] .tb-home-card{background:linear-gradient(115deg,#283b50,#3a3043,#48402f)!important;border-color:#4a5665!important;color:#eaf0f7!important;box-shadow:0 5px 0 #1a2028!important}
html[data-mode="dark"] .tb-home-card .tb-home-title,html[data-mode="dark"] .tb-home-card .tb-home-sub,html[data-mode="dark"] .tb-home-card .tb-home-kicker{color:#edf2f8!important}
html[data-mode="dark"] #teamPage .tb-shell{color:#e8edf4}
html[data-mode="dark"] #teamPage .tb-title,html[data-mode="dark"] #teamPage .tb-section{color:#c4d9ef}
html[data-mode="dark"] #teamPage .tb-subtitle,html[data-mode="dark"] #teamPage .tb-muted,html[data-mode="dark"] #teamPage .tb-small{color:#aeb9c8}
html[data-mode="dark"] #teamPage .tb-back,html[data-mode="dark"] #teamPage .tb-team-card,html[data-mode="dark"] #teamPage .tb-member,html[data-mode="dark"] #teamPage .tb-daily-card,html[data-mode="dark"] #teamPage .tb-ranking,html[data-mode="dark"] #teamPage .tb-player-row,html[data-mode="dark"] #teamPage .tb-gameover{background:#303844!important;color:#edf2f8!important;border-color:#4a5665!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-mvp{background:linear-gradient(120deg,#403b34,#403543,#303d4a)!important;border-color:#4a5665!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-mvp-name,html[data-mode="dark"] #teamPage .tb-player-info b,html[data-mode="dark"] #teamPage .tb-daily-mission-copy b{color:#edf2f8!important}
html[data-mode="dark"] #teamPage .tb-total{background:#403c31!important;color:#f2dfad!important}
html[data-mode="dark"] #teamPage .tb-joker-panel{background:linear-gradient(120deg,#403443,#363348,#3d3740)!important;border-color:#4d4657!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-joker{background:transparent!important}
html[data-mode="dark"] #teamPage .tb-joker-title,html[data-mode="dark"] #teamPage .tb-joker-special{color:#e8cbe4!important}
html[data-mode="dark"] #teamPage .tb-joker-multiplier{background:#4a3c4c!important;color:#f3d8ec!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-daily-mission{border-color:#46515f}
html[data-mode="dark"] #teamPage .tb-daily-progress{background:#242b35}
html[data-mode="dark"] #teamPage .tb-player-score-wrap strong,html[data-mode="dark"] #teamPage .tb-main-team-info strong{color:#c6ddf4}
html[data-mode="dark"] #teamPage .tb-player-rank,html[data-mode="dark"] #teamPage .tb-main-team-row{color:#edf2f8}
html[data-mode="dark"] #teamPage .tb-main-team-row{background:#303844!important;border-color:#4a5665!important;box-shadow:none!important}
html[data-mode="dark"] #teamPage .tb-main-team-row.first,html[data-mode="dark"] .tb-main-leader{background:linear-gradient(120deg,#403c31,#3b3442,#303d4a)!important;border-color:#4a5665!important;box-shadow:none!important}
html[data-mode="dark"] .tb-main-leader-copy b,html[data-mode="dark"] .tb-main-leader-copy span{color:#edf2f8}
html[data-mode="dark"] .tb-gate-card{background:#303844!important;color:#edf2f8!important;border-color:#4a5665!important}
html[data-mode="dark"] .tb-gate-title{color:#d2e5f8}
html[data-mode="dark"] .tb-gate-copy{color:#b4bfce}
html[data-mode="dark"] .tb-gate-input{background:#242b35;color:#edf2f8;border-color:#526173}
html[data-mode="dark"] .tb-toast{background:#dce7f3;color:#26384b}
html[data-mode="dark"] .tb-main-team-row{background:#303844!important;color:#edf2f8!important;border-color:#4a5665!important;box-shadow:none!important}
html[data-mode="dark"] .tb-main-team-row.first{background:#403c31!important}
html[data-mode="dark"] .tb-main-team-info b,html[data-mode="dark"] .tb-main-team-info strong{color:#edf2f8!important}
html[data-mode="dark"] .tb-main-locked{background:#303844!important;border-color:#4a5665!important;color:#edf2f8!important;box-shadow:none!important}

/* Room Battle buttons stay still while the board is being played. */
#teamPage .tb-actions .cute-btn.character-play .mascot-decoration,
#teamPage .tb-actions .cute-btn.character-play .mascot-decoration svg{animation:none!important;transform:none!important}
@media(max-width:370px){.tb-actions .cute-btn{height:72px!important;min-height:72px!important}.tb-actions{padding-top:22px!important}.tb-mvp-avatar-wrap,.tb-mvp-avatar{width:66px;height:66px}.tb-mvp-avatar-wrap{flex-basis:66px}}


/* Room Battle V7 corrections */
.tb-solo-exit{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:8px 12px;border:1px solid #dce7f3;border-radius:12px;background:#fff;color:#6484a7;font-size:11px;font-weight:850;white-space:nowrap;box-shadow:0 2px 0 #dce7f3}
.tb-solo-exit:active{transform:translateY(1px)}
.tb-game-topline{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 9px}
.tb-game-banner.tb-team-cover-only{display:block;width:100%;height:clamp(112px,32vw,154px);overflow:hidden;border:3px solid #fff;border-radius:20px;background:#e9eff6;box-shadow:0 4px 0 #dce7f3,0 8px 18px #7e9bb31c}
.tb-game-banner.tb-team-cover-only .tb-game-cover{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:center;border:0;border-radius:0;filter:none}
.tb-daily-summary{display:flex;justify-content:space-between;align-items:center;padding:7px 0 10px;color:#8d6488;font-size:11px;font-weight:850}
.tb-daily-mission-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #edf0f5}
.tb-daily-mission-row:first-child{border-top:0}
.tb-daily-mission-avatar{width:43px;height:43px;flex:0 0 43px;border-radius:11px;object-fit:cover;background:#edf3f9}
.tb-daily-mission-row .tb-daily-copy{flex:1;min-width:0}
.tb-daily-mission-row .tb-daily-copy b{display:block;font-size:12px;color:#526b86}
.tb-daily-mission-row .tb-daily-copy small{display:block;font-size:10px;line-height:1.45;color:#91a2b7;margin-top:3px}
.tb-daily-mission-status{flex:0 0 auto;font-size:10px;font-weight:850;color:#91a2b7}
.tb-daily-mission-row.done .tb-daily-mission-status{color:#5e9a78}
.tb-daily-mission-row.done .tb-daily-mission-avatar{outline:2px solid #9bc9a8;outline-offset:1px}
html[data-mode="dark"] #teamPage .tb-solo-exit{background:#303844;color:#e3edf8;border-color:#4a5665;box-shadow:none}
html[data-mode="dark"] #teamPage .tb-daily-summary{color:#e8cbe4}
html[data-mode="dark"] #teamPage .tb-daily-mission-row{border-color:#46515f}
html[data-mode="dark"] #teamPage .tb-daily-mission-row .tb-daily-copy b{color:#e6edf6}
html[data-mode="dark"] #teamPage .tb-daily-mission-row .tb-daily-copy small{color:#aab7c8}
html[data-mode="dark"] #teamPage .tb-game-banner.tb-team-cover-only{border-color:#46505d;box-shadow:none;background:#252c36}
@media(max-width:370px){.tb-solo-exit{padding:7px 9px;font-size:10px}.tb-game-banner.tb-team-cover-only{height:108px}}


/* V9 hard stop: Room Battle board never blinks or animates. */
#teamPage #tbGameScreen,
#teamPage #tbGameScreen.active,
#teamPage #tbGameScreen .tb-board,
#teamPage #tbGameScreen .tb-board *,
#teamPage #tbGameScreen .tb-board *::before,
#teamPage #tbGameScreen .tb-board *::after{
  animation:none!important;
  transition:none!important;
  transform:none!important;
  opacity:1!important;
  filter:none!important;
  will-change:auto!important;
  backface-visibility:visible!important;
  -webkit-backface-visibility:visible!important;
}
#teamPage #tbGameScreen .tb-board{
  contain:none!important;
  will-change:auto!important;
}
#teamPage #tbGameScreen .tb-piece,
#teamPage #tbGameScreen .tb-piece img{
  position:absolute!important;
  inset:0!important;
  transform:none!important;
  opacity:1!important;
  animation:none!important;
  transition:none!important;
  will-change:auto!important;
}
#teamPage #tbGameScreen .tb-piece img{
  width:100%!important;
  height:100%!important;
  object-fit:cover!important;
}
/* Solo undo counter */
.game-actions .cute-undo .mascot-decoration{height:58px!important;flex-basis:58px!important}
.game-actions .cute-undo .mascot-decoration svg{height:58px!important}
.game-actions .cute-undo .undo-count{
  display:block!important;
  margin-top:-3px!important;
  font-size:9px!important;
  line-height:1!important;
  font-weight:800!important;
  opacity:.72!important;
  text-align:center!important;
}


/* Keep tile transforms active so the board moves like solo 2048. */
#teamPage #tbBoard .tb-piece,
#teamPage #tbBoard .tb-piece img,
#teamPage #tbBoard .tb-piece span{
  animation:none!important;
  opacity:1!important;
  filter:none!important;
}
#teamPage #tbBoard .tb-piece{will-change:transform!important;backface-visibility:hidden!important;}
</style>

<div id="tbToast" class="tb-toast" role="status" aria-live="polite"></div>


<script>
/* =====================================================
   ROOM BATTLE — isolated state, separate from solo scores
===================================================== */
(function(){
  'use strict';
  const TB_CFG = {"mascots":{"lykyou":{"id":"lykyou","name":"ไลค์ยู","en":"LYKYOU","birthday":"12 September 2024","images":{"2":"IMG_6871.jpeg","4":"IMG_6872.jpeg","8":"IMG_6869.jpeg","16":"IMG_6865.jpeg","32":"IMG_6862.jpeg","64":"IMG_6867.jpeg","128":"IMG_6866.jpeg","256":"IMG_6863.jpeg","512":"IMG_6868.jpeg","1024":"IMG_6864.jpeg","2048":"IMG_6870.jpeg","profile":"IMG_6860.jpeg","student":"IMG_6861.jpeg","cover":"IMG_6873.jpeg"},"color":"#94CEE8"},"paody":{"id":"paody","name":"เปาดี้","en":"PAODY","birthday":"15 September 2024","images":{"2":"IMG_6908.jpeg","4":"IMG_6906.jpeg","8":"IMG_6895.jpeg","16":"IMG_6898.jpeg","32":"IMG_6901.jpeg","64":"IMG_6896.jpeg","128":"IMG_6903.jpeg","256":"IMG_6907.jpeg","512":"IMG_6905.jpeg","1024":"IMG_6904.jpeg","2048":"IMG_6902.jpeg","profile":"IMG_6899.jpeg","student":"IMG_6897.jpeg","cover":"IMG_6900.jpeg"},"color":"#E85B60"},"rexxa":{"id":"rexxa","name":"เร็กซ่า","en":"REXXA","birthday":"6 April 2026","images":{"2":"IMG_7371.jpeg","4":"IMG_7364.jpeg","8":"IMG_7370.jpeg","16":"IMG_7369.jpeg","32":"IMG_7365.jpeg","64":"IMG_7362.jpeg","128":"IMG_7361.jpeg","256":"IMG_7368.jpeg","512":"IMG_7367.jpeg","1024":"IMG_7366.jpeg","2048":"IMG_7360.jpeg","profile":"IMG_7358.jpeg","student":"IMG_7363.jpeg","cover":"IMG_7359.jpeg"},"color":"#69432E"},"momo":{"id":"momo","name":"โมโม่","en":"MOMO","birthday":"30 May 2025","images":{"2":"IMG_7259.jpeg","4":"IMG_7257.jpeg","8":"IMG_7252.jpeg","16":"IMG_7256.jpeg","32":"IMG_7255.jpeg","64":"IMG_7251.jpeg","128":"IMG_7254.jpeg","256":"IMG_7258.jpeg","512":"IMG_7248.jpeg","1024":"IMG_7249.jpeg","2048":"IMG_7250.jpeg","profile":"IMG_7246.jpeg","student":"IMG_7253.jpeg","cover":"IMG_7247.jpeg"},"color":"#443C87"},"avocean":{"id":"avocean","name":"อะโวเชี่ยน","en":"Avocean","birthday":"22 February 2024","images":{"2":"IMG_6624.jpeg","4":"IMG_6623.jpeg","8":"IMG_6619.jpeg","16":"IMG_6618.jpeg","32":"IMG_6622.jpeg","64":"IMG_6646.jpeg","128":"IMG_6648.jpeg","256":"IMG_6649.jpeg","512":"IMG_6621.jpeg","1024":"IMG_6625.jpeg","2048":"IMG_6620.jpeg","profile":"IMG_6616.jpeg","student":"IMG_6647.jpeg","cover":"IMG_6617.jpeg"},"color":"#A8CD8B"},"ponpon":{"id":"ponpon","name":"ป้อนป้อน","en":"PONPON","birthday":"10 June 2026","images":{"2":"IMG_7483.jpeg","4":"IMG_7487.jpeg","8":"IMG_7480.jpeg","16":"IMG_7481.jpeg","32":"IMG_7486.jpeg","64":"IMG_7479.jpeg","128":"IMG_7482.jpeg","256":"IMG_7484.jpeg","512":"IMG_7475.jpeg","1024":"IMG_7477.jpeg","2048":"IMG_7476.jpeg","profile":"IMG_7488.jpeg","student":"IMG_7478.jpeg","cover":"IMG_7485.jpeg"},"color":"#A65D2C"},"any":{"id":"any","name":"เอนี่","en":"ANY","birthday":"14 March 2025","images":{"2":"S__38846528_0.jpg","4":"S__38846527_0.jpg","8":"S__38846537_0.jpg","16":"S__38846538_0.jpg","32":"S__38846539_0.jpg","64":"S__38846532_0.jpg","128":"S__38846530_0.jpg","256":"S__38846534_0.jpg","512":"S__38846533_0.jpg","1024":"S__38846529_0.jpg","2048":"S__38846531_0.jpg","profile":"S__38846525_0.jpg","student":"S__38846536_0.jpg","cover":"S__38846526_0.jpg"},"color":"#F6AD72"},"smyle":{"id":"smyle","name":"สไมล์","en":"SMYLE","birthday":"3 February 2025","images":{"2":"IMG_7062.jpeg","4":"IMG_7058.jpeg","8":"IMG_7052.jpeg","16":"IMG_7054.jpeg","32":"IMG_7061.jpeg","64":"IMG_7059.jpeg","128":"IMG_7056.jpeg","256":"IMG_7053.jpeg","512":"IMG_7060.jpeg","1024":"IMG_7051.jpeg","2048":"IMG_7055.jpeg","profile":"IMG_7049.jpeg","student":"IMG_7057.jpeg","cover":"IMG_7050.jpeg"},"color":"#92C9EF"},"tomafox":{"id":"tomafox","name":"โทมะฟ้อก","en":"Tomafox","birthday":"17 August 2023","images":{"2":"IMG_6581.jpeg","4":"IMG_6585.jpeg","8":"IMG_6586.jpeg","16":"IMG_6584.jpeg","32":"IMG_6582.jpeg","64":"IMG_6591.jpeg","128":"IMG_6583.jpeg","256":"IMG_6590.jpeg","512":"IMG_6588.jpeg","1024":"IMG_6580.jpeg","2048":"IMG_6587.jpeg","profile":"IMG_6578.jpeg","student":"IMG_6589.jpeg","cover":"IMG_6579.jpeg"},"color":"#E84C42"},"neona":{"id":"neona","name":"นีออนน่า","en":"NEONA","birthday":"3 February 2025","images":{"2":"IMG_7025.jpeg","4":"IMG_7027.jpeg","8":"IMG_7017.jpeg","16":"IMG_7020.jpeg","32":"IMG_7022.jpeg","64":"IMG_7024.jpeg","128":"IMG_7026.jpeg","256":"IMG_7021.jpeg","512":"IMG_7018.jpeg","1024":"IMG_7014.jpeg","2048":"IMG_7019.jpeg","profile":"IMG_7015.jpeg","student":"IMG_7023.jpeg","cover":"IMG_7016.jpeg"},"color":"#F18EB8"},"muvmuv":{"id":"muvmuv","name":"เมิฟเมิฟ","en":"Muv Muv","birthday":"24 May 2024","images":{"2":"IMG_6828.jpeg","4":"IMG_6836.jpeg","8":"IMG_6838.jpeg","16":"IMG_6835.jpeg","32":"IMG_6831.jpeg","64":"IMG_6827.jpeg","128":"IMG_6830.jpeg","256":"IMG_6832.jpeg","512":"IMG_6834.jpeg","1024":"C1F24EBD-08AE-41D4-B854-C218F961E752.jpeg","2048":"IMG_6829.jpeg","profile":"IMG_6825.jpeg","student":"IMG_6837.jpeg","cover":"IMG_6826.jpeg"},"color":"#F3B4CB"},"babii":{"id":"babii","name":"เบบี๋","en":"Babii","birthday":"28 February 2024","images":{"2":"IMG_6681.jpeg","4":"IMG_6680.jpeg","8":"IMG_6679.jpeg","16":"IMG_6670.jpeg","32":"IMG_6673.jpeg","64":"IMG_6668.jpeg","128":"IMG_6672.jpeg","256":"IMG_6677.jpeg","512":"IMG_6676.jpeg","1024":"IMG_6678.jpeg","2048":"IMG_6671.jpeg","profile":"IMG_6674.jpeg","student":"IMG_6669.jpeg","cover":"IMG_6675.jpeg"},"color":"#91CB65"},"polcasan":{"id":"polcasan","name":"โพก้าซัง","en":"Polcasan","birthday":"06 March 2024","images":{"2":"IMG_6310.jpeg","4":"IMG_6309.jpeg","8":"IMG_6311.jpeg","16":"IMG_6313.jpeg","32":"IMG_6317.jpeg","64":"IMG_6319.jpeg","128":"IMG_6322.jpeg","256":"IMG_6320.jpeg","512":"IMG_6324.jpeg","1024":"IMG_6321.jpeg","2048":"IMG_6323.jpeg","cover":"IMG_6308.jpeg","profile":"07C074C9-5D0F-40F8-8200-B285C5A7CA1E.jpeg","student":"IMG_6316.jpeg"},"color":"#a9d5f4"},"samruay":{"id":"samruay","name":"สำรวย","en":"Samruay","birthday":"27 March 2024","images":{"2":"IMG_6755.jpeg","4":"IMG_6756.jpeg","8":"IMG_6751.jpeg","16":"IMG_6747.jpeg","32":"IMG_6746.jpeg","64":"IMG_6750.jpeg","128":"IMG_6754.jpeg","256":"IMG_6757.jpeg","512":"IMG_6752.jpeg","1024":"IMG_6753.jpeg","2048":"IMG_6749.jpeg","profile":"IMG_6744.jpeg","student":"IMG_6748.jpeg","cover":"IMG_6745.jpeg"},"color":"#E7BD60"},"renjin":{"id":"renjin","name":"เร็นจิน","en":"RENJIN","birthday":"9 September 2026","images":{"2":"IMG_7552.jpeg","4":"IMG_7560.jpeg","8":"IMG_7551.jpeg","16":"IMG_7558.jpeg","32":"IMG_7554.jpeg","64":"IMG_7561.jpeg","128":"IMG_7562.jpeg","256":"IMG_7557.jpeg","512":"IMG_7556.jpeg","1024":"IMG_7559.jpeg","2048":"IMG_7553.jpeg","profile":"IMG_7550.jpeg","student":"IMG_7555.jpeg","cover":"IMG_7549.jpeg"},"color":"#303D78"},"nongnooong":{"id":"nongnooong","name":"น้องนุ่ง","en":"Nong Nooong","birthday":"27 September 2024","images":{"2":"A2B10DE6-91E6-4F29-A126-76785E1C64FD.jpeg","4":"@r07qxo  - R⤓Download.jpeg","8":"38D3C542-0FED-40B2-A8CE-4C7F7CE191AD.jpeg","16":"0DE6E1C1-4681-4F92-8250-1C9A0647659C.jpeg","32":"2620E19D-7D86-4CC5-AFC6-66C7D415F83A.jpeg","64":"3603CED4-94FB-4DA8-AE0E-D0BA491930FB.jpeg","128":"383539A7-B16E-4EF4-9794-056625AD9CC3.jpeg","256":"C3D3E22D-7934-4E9D-B3C9-4869D7D41A7E.jpeg","512":"0940C9FD-A5C1-48D7-B00D-6EB28465D879.jpeg","1024":"351C0DF5-4614-49B5-959E-3E579F70D9F7.jpeg","2048":"5925AC8C-E29A-4FD3-9AE6-0715C327C023.jpeg","cover":"IMG_6370.jpeg","profile":"8E76EA06-B457-4335-8E43-E1ABA82B7A88.jpeg","student":"7412DC28-9952-438D-A646-7C460E9AC0E6.jpeg"},"color":"#efa96d"},"kingman":{"id":"kingman","name":"คิงแมน","en":"King Man","birthday":"1 May 2024","images":{"2":"IMG_6780.jpeg","4":"IMG_6781.jpeg","8":"IMG_6784.jpeg","16":"IMG_6787.jpeg","32":"IMG_6789.jpeg","64":"IMG_6788.jpeg","128":"IMG_6790.jpeg","256":"IMG_6791.jpeg","512":"IMG_6785.jpeg","1024":"IMG_6786.jpeg","2048":"IMG_6782.jpeg","profile":"IMG_6778.jpeg","student":"IMG_6783.jpeg","cover":"IMG_6779.jpeg"},"color":"#A3BD77"},"lunar":{"id":"lunar","name":"ลูน่า","en":"LUNAR","birthday":"7 December 2024","images":{"2":"IMG_6937.jpeg","4":"IMG_6947.jpeg","8":"IMG_6945.jpeg","16":"IMG_6946.jpeg","32":"IMG_6944.jpeg","64":"IMG_6943.jpeg","128":"IMG_6941.jpeg","256":"IMG_6942.jpeg","512":"IMG_6939.jpeg","1024":"IMG_6940.jpeg","2048":"IMG_6938.jpeg","profile":"IMG_6935.jpeg","student":"IMG_6948.jpeg","cover":"IMG_6936.jpeg"},"color":"#A6C9EF"},"flarey":{"id":"flarey","name":"แฟลรี่","en":"FLAERY","birthday":"18 June 2026","images":{"2":"IMG_7517.jpeg","4":"IMG_7519.jpeg","8":"IMG_7508.jpeg","16":"IMG_7511.jpeg","32":"IMG_7521.jpeg","64":"IMG_7510.jpeg","128":"IMG_7512.jpeg","256":"IMG_7518.jpeg","512":"IMG_7516.jpeg","1024":"IMG_7513.jpeg","2048":"IMG_7522.jpeg","profile":"IMG_7509.jpeg","student":"38E81542-6659-4EBE-9FA6-59B17744C042.jpeg","cover":"IMG_7514.jpeg"},"color":"#24232E"},"wesley":{"id":"wesley","name":"เวสลีย์","en":"WESLEY","birthday":"17 February 2025","images":{"2":"S__38846506_0.jpg","4":"S__38846501_0.jpg","8":"S__38846505_0.jpg","16":"S__38846502_0.jpg","32":"S__38846500_0.jpg","64":"S__38846495_0.jpg","128":"S__38846503.jpg","256":"S__38846507_0.jpg","512":"S__38846497_0.jpg","1024":"S__38846499_0.jpg","2048":"S__38846498_0.jpg","profile":"S__38846493_0.jpg","student":"S__38846496_0.jpg","cover":"S__38846494_0.jpg"},"color":"#648EC1"},"jummo":{"id":"jummo","name":"จัมโม่","en":"JUMMO","birthday":"16 March 2025","images":{"2":"IMG_7181.jpeg","4":"IMG_7177.jpeg","8":"IMG_7170.jpeg","16":"IMG_7175.jpeg","32":"IMG_7179.jpeg","64":"IMG_7182.jpeg","128":"IMG_7174.jpeg","256":"IMG_7172.jpeg","512":"IMG_7178.jpeg","1024":"IMG_7180.jpeg","2048":"IMG_7171.jpeg","4096":"IMG_7173.jpeg","profile":"IMG_7169.jpeg","student":"IMG_7176.jpeg","cover":"IMG_7168.jpeg"},"color":"#294A91"},"jewel":{"id":"jewel","name":"เจเวล","en":"JEWEL","birthday":"25 May 2026","images":{"2":"IMG_7439.jpeg","4":"IMG_7440.jpeg","8":"IMG_7441.jpeg","16":"IMG_7447.jpeg","32":"IMG_7452.jpeg","64":"IMG_7448.jpeg","128":"IMG_7444.jpeg","256":"IMG_7449.jpeg","512":"IMG_7442.jpeg","1024":"IMG_7450.jpeg","2048":"IMG_7443.jpeg","profile":"IMG_7455.jpeg","student":"IMG_7445.jpeg","cover":"IMG_7451.jpeg"},"color":"#D71930"},"ceri":{"id":"ceri","name":"เซรี่","en":"CERI","birthday":"27 June 2025","images":{"2":"IMG_7287.jpeg","4":"IMG_7293.jpeg","8":"IMG_7291.jpeg","16":"IMG_7290.jpeg","32":"IMG_7292.jpeg","64":"IMG_7295.jpeg","128":"IMG_7294.jpeg","256":"IMG_7288.jpeg","512":"IMG_7289.jpeg","1024":"IMG_7300.jpeg","2048":"IMG_7285.jpeg","profile":"IMG_7282.jpeg","student":"IMG_7296.jpeg","cover":"IMG_7283.jpeg"},"color":"#9251A0"},"metaa":{"id":"metaa","name":"เมต้า","en":"METAA","birthday":"4 March 2025","images":{"2":"S__38846521_0.jpg","4":"S__38846514_0.jpg","8":"S__38846515_0.jpg","16":"S__38846522_0.jpg","32":"S__38846513_0.jpg","64":"S__38846517_0.jpg","128":"S__38846516_0.jpg","256":"S__38846523_0.jpg","512":"S__38846520_0.jpg","1024":"S__38846512_0.jpg","2048":"S__38846511_0.jpg","profile":"S__38846509_0.jpg","student":"S__38846518_0.jpg","cover":"S__38846510_0.jpg"},"color":"#98DFCB"},"domaii":{"id":"domaii","name":"โดเมี่ย","en":"DOMIIA","birthday":"12 January 2025","images":{"2":"IMG_6976.jpeg","4":"IMG_6985.jpeg","8":"IMG_6979.jpeg","16":"IMG_6977.jpeg","32":"IMG_6978.jpeg","64":"IMG_6980.jpeg","128":"IMG_6984.jpeg","256":"IMG_6986.jpeg","512":"IMG_6982.jpeg","1024":"IMG_6983.jpeg","2048":"IMG_6981.jpeg","profile":"IMG_6975.jpeg","cover":"IMG_6987.jpeg","student":"IMG_6988.jpeg"},"color":"#D93640"},"guinzly":{"id":"guinzly","name":"กวินซ์ลี่","en":"GUINZLY","birthday":"21 May 2025","images":{"2":"IMG_7214.jpeg","4":"IMG_7225.jpeg","8":"IMG_7217.jpeg","16":"IMG_7216.jpeg","32":"IMG_7218.jpeg","64":"IMG_7221.jpeg","128":"IMG_7223.jpeg","256":"IMG_7222.jpeg","512":"IMG_7219.jpeg","1024":"IMG_7215.jpeg","2048":"IMG_7220.jpeg","profile":"IMG_7213.jpeg","student":"IMG_7224.jpeg","cover":"IMG_7212.jpeg"},"color":"#A67C58"},"vimmy":{"id":"vimmy","name":"วิมมี่","en":"VIMMY","birthday":"18 May 2026","images":{"2":"IMG_7400.jpeg","4":"IMG_7406.jpeg","8":"IMG_7401.jpeg","16":"IMG_7399.jpeg","32":"IMG_7407.jpeg","64":"IMG_7409.jpeg","128":"IMG_7405.jpeg","256":"IMG_7408.jpeg","512":"IMG_7404.jpeg","1024":"IMG_7403.jpeg","2048":"IMG_7402.jpeg","profile":"IMG_7396.jpeg","student":"IMG_7398.jpeg","cover":"IMG_7397.jpeg"},"color":"#896B55"},"mrsaturnworld":{"id":"mrsaturnworld","name":"มิสเตอร์แซรทรัลเวิร์ด","en":"MR. SATURNWORLD","birthday":"14 August 2023","images":{"2":"IMG_6394.jpeg","4":"IMG_6400.jpeg","8":"IMG_6397.jpeg","16":"IMG_6398.jpeg","32":"IMG_6392.jpeg","64":"IMG_6399.jpeg","128":"IMG_6396.jpeg","256":"IMG_6406.jpeg","512":"IMG_6402.jpeg","1024":"IMG_6403.jpeg","2048":"IMG_6404.jpeg","cover":"IMG_6401.jpeg","profile":"IMG_6405.jpeg","student":"IMG_6395.jpeg"},"color":"#B5E0EE"},"permpoon":{"id":"permpoon","name":"เพิ่มพูน","en":"Permpoon","birthday":"15 August 2023","images":{"2":"IMG_6466.jpeg","4":"IMG_6468.jpeg","8":"IMG_6467.jpeg","16":"IMG_6463.jpeg","32":"IMG_6459.jpeg","64":"IMG_6470.jpeg","128":"IMG_6458.jpeg","256":"IMG_6465.jpeg","512":"IMG_6471.jpeg","1024":"IMG_6461.jpeg","2048":"E71BA51F-42E7-42EF-B334-3F2C0FE41EBF.jpeg","cover":"IMG_6456.jpeg","student":"IMG_6462.jpeg","profile":"63517158-92D0-44A9-8B18-A6231AC2F71B.jpeg"},"color":"#83D5D3"},"jaidee":{"id":"jaidee","name":"ใจดี","en":"Jaidee","birthday":"17 August 2023","images":{"2":"IMG_6550.jpeg","4":"IMG_6549.jpeg","8":"IMG_6546.jpeg","16":"IMG_6541.jpeg","32":"IMG_6540.jpeg","64":"IMG_6539.jpeg","128":"IMG_6542.jpeg","256":"IMG_6552.jpeg","512":"IMG_6544.jpeg","1024":"IMG_6543.jpeg","2048":"IMG_6548.jpeg","profile":"IMG_6551.jpeg","student":"IMG_6547.jpeg","cover":"IMG_6545.jpeg"},"color":"#F8D34F"},"nilknhake":{"id":"nilknhake","name":"นิ้ลเน็ค","en":"NILKNHAKE","birthday":"28 June 2025","images":{"2":"IMG_7325.jpeg","4":"IMG_7332.jpeg","8":"IMG_7333.jpeg","16":"IMG_7334.jpeg","32":"IMG_7335.jpeg","64":"IMG_7336.jpeg","128":"IMG_7337.jpeg","256":"IMG_7338.jpeg","512":"IMG_7326.jpeg","1024":"IMG_7327.jpeg","2048":"IMG_7328.jpeg","profile":"IMG_7330.jpeg","student":"IMG_7331.jpeg","cover":"IMG_7329.jpeg"},"color":"#24294F"},"yuzumumu":{"id":"yuzumumu","name":"ยูซุมุมุ","en":"Yuzu Mumu","birthday":"16 August 2023","images":{"2":"IMG_6504.jpeg","4":"IMG_6501.jpeg","8":"IMG_6507.jpeg","16":"IMG_6500.jpeg","32":"IMG_6494.jpeg","64":"IMG_6496.jpeg","128":"IMG_6497.jpeg","256":"IMG_6498.jpeg","512":"IMG_6505.jpeg","1024":"IMG_6503.jpeg","2048":"IMG_6495.jpeg","profile":"IMG_6506.jpeg","cover":"IMG_6499.jpeg","student":"IMG_6502.jpeg"},"color":"#F49A43"}},"teams":[{"id":"team1","name":"ห้อง 1","members":["lykyou","paody","rexxa","momo"]},{"id":"team2","name":"ห้อง 2","members":["avocean","ponpon","any","smyle"]},{"id":"team3","name":"ห้อง 3","members":["tomafox","neona","muvmuv","babii"]},{"id":"team4","name":"ห้อง 4","members":["polcasan","samruay","renjin","nongnooong"]},{"id":"team5","name":"ห้อง 5","members":["kingman","lunar","flarey","wesley"]},{"id":"team6","name":"ห้อง 6","members":["jummo","jewel","ceri","metaa"]},{"id":"team7","name":"ห้อง 7","members":["domaii","guinzly","vimmy","mrsaturnworld"]},{"id":"team8","name":"ห้อง 8","members":["permpoon","jaidee","nilknhake","yuzumumu"]}],"teamCovers":{"team1":"images/Team/IMG_8071.jpeg","team2":"images/Team/IMG_8075.jpeg","team3":"images/Team/IMG_8070.jpeg","team4":"images/Team/IMG_8074.jpeg","team5":"images/Team/IMG_8069.jpeg","team6":"images/Team/IMG_8073.jpeg","team7":"images/Team/IMG_8068.jpeg","team8":"images/Team/IMG_8072.jpeg"},"gameCovers":{"team1":"images/Team/8D5CB043-6BD2-45D5-85EC-53CA172F09B3.jpeg","team2":"images/Team/2971E214-F026-4E25-BD81-9B8D681A200E.jpeg","team3":"images/Team/DF562A43-610E-4907-9781-976DBF79E6E1.jpeg","team4":"images/Team/228BDEAB-730A-4975-8968-11CE5FA1FD41.jpeg","team5":"images/Team/795C086A-82A0-459F-ACD3-96F70F3A6B64.jpeg","team6":"images/Team/F7CD62AD-5747-436D-BA08-5193310E80AD.jpeg","team7":"images/Team/3E52FA1B-01AE-4411-9DBE-9719B8532B38.jpeg","team8":"images/Team/D889D782-376E-4354-9395-769675A14F07.jpeg"},"portraits":{"muvmuv":"images/Team/4CA03E76-F8C8-4F1C-A115-F44868301B44.jpeg","nongnooong":"images/Team/IMG_8076.jpeg","lykyou":"images/Team/IMG_8077.jpeg","guinzly":"images/Team/IMG_8078.jpeg","momo":"images/Team/IMG_8079.jpeg","metaa":"images/Team/IMG_8080.jpeg","rexxa":"images/Team/IMG_8081.jpeg","jewel":"images/Team/IMG_8082.jpeg","vimmy":"images/Team/IMG_8083.jpeg","ponpon":"images/Team/IMG_8084.jpeg","flarey":"images/Team/IMG_8085.jpeg","renjin":"images/Team/IMG_8086.jpeg","permpoon":"images/Team/IMG_8087.jpeg","tomafox":"images/Team/CCB0214B-83D9-4B12-B7B0-8FD447A8C3FA.jpeg","mrsaturnworld":"images/Team/1470CEED-8376-4FBC-A29E-946273D2FB3A.jpeg","yuzumumu":"images/Team/95C88678-397F-4E08-83E7-060278A582A9.jpeg","babii":"images/Team/IMG_8091.jpeg","kingman":"images/Team/IMG_8092.jpeg","ceri":"images/Team/IMG_8093.jpeg","jummo":"images/Team/IMG_8094.jpeg","wesley":"images/Team/IMG_8095.jpeg","nilknhake":"images/Team/IMG_8096.jpeg","polcasan":"images/Team/IMG_8097.jpeg","lunar":"images/Team/IMG_8098.jpeg","neona":"images/Team/IMG_8099.jpeg","smyle":"images/Team/IMG_8100.jpeg","jaidee":"images/Team/IMG_8101.jpeg","paody":"images/Team/IMG_8102.jpeg","samruay":"images/Team/IMG_8103.jpeg","avocean":"images/Team/IMG_8104.jpeg","domaii":"images/Team/IMG_8105.jpeg","any":"images/Team/IMG_8106.jpeg"},"newLevels":{"polcasan":["images/Team/IMG_8463.jpeg","images/Team/IMG_8461.jpeg","images/Team/IMG_8462.jpeg"],"renjin":["images/Team/IMG_8465.jpeg","images/Team/IMG_8467.jpeg","images/Team/IMG_8466.jpeg"],"flarey":["images/Team/IMG_8468.jpeg","images/Team/IMG_8470.jpeg","images/Team/IMG_8469.jpeg"],"ponpon":["images/Team/IMG_8471.jpeg","images/Team/IMG_8472.jpeg","images/Team/IMG_8473.jpeg"],"vimmy":["images/Team/IMG_8475.jpeg","images/Team/IMG_8476.jpeg","images/Team/IMG_8474.jpeg"],"jewel":["images/Team/IMG_8477.jpeg","images/Team/IMG_8478.jpeg","images/Team/IMG_8479.jpeg"],"rexxa":["images/Team/IMG_8480.jpeg","images/Team/IMG_8481.jpeg","images/Team/8EC90CB4-CCCE-4BD5-9443-36755BBE1630.jpeg"],"lykyou":["images/Team/IMG_8483.jpeg","images/Team/IMG_8484.jpeg","images/Team/IMG_8482.jpeg"],"metaa":["images/Team/IMG_8485.jpeg","images/Team/IMG_8486.jpeg","images/Team/IMG_8487.jpeg"],"jummo":["images/Team/IMG_8489.jpeg","images/Team/IMG_8490.jpeg","images/Team/IMG_8488.jpeg"],"guinzly":["images/Team/IMG_8491.jpeg","images/Team/IMG_8492.jpeg","images/Team/IMG_8493.jpeg"],"nongnooong":["images/Team/IMG_8494.jpeg","images/Team/IMG_8495.jpeg","images/Team/IMG_8496.jpeg"],"ceri":["images/Team/IMG_8498.jpeg","images/Team/IMG_8499.jpeg","images/Team/IMG_8497.jpeg"],"momo":["images/Team/IMG_8501.jpeg","images/Team/IMG_8502.jpeg","images/Team/IMG_8500.jpeg"],"nilknhake":["images/Team/IMG_8503.jpeg","images/Team/IMG_8505.jpeg","images/Team/IMG_8504.jpeg"],"muvmuv":["images/Team/IMG_8506.jpeg","images/Team/IMG_8508.jpeg","images/Team/IMG_8507.jpeg"],"any":["images/Team/IMG_8509.jpeg","images/Team/IMG_8511.jpeg","images/Team/IMG_8510.jpeg"],"lunar":["images/Team/IMG_8512.jpeg","images/Team/IMG_8514.jpeg","images/Team/IMG_8513.jpeg"],"neona":["images/Team/IMG_8515.jpeg","images/Team/IMG_8516.jpeg","images/Team/IMG_8517.jpeg"],"smyle":["images/Team/IMG_8518.jpeg","images/Team/IMG_8520.jpeg","images/Team/IMG_8519.jpeg"],"jaidee":["images/Team/IMG_8521.jpeg","images/Team/IMG_8523.jpeg","images/Team/IMG_8522.jpeg"],"paody":["images/Team/IMG_8525.jpeg","images/Team/IMG_8526.jpeg","images/Team/IMG_8524.jpeg"],"samruay":["images/Team/IMG_8527.jpeg","images/Team/IMG_8528.jpeg","images/Team/622232CE-DA8A-43DA-803E-E67B5936E19A.jpeg"],"avocean":["images/Team/IMG_8529.jpeg","images/Team/IMG_8530.jpeg","images/Team/IMG_8531.jpeg"],"domaii":["images/Team/IMG_8533.jpeg","images/Team/IMG_8534.jpeg","images/Team/IMG_8532.jpeg"],"wesley":["images/Team/IMG_8537.jpeg","images/Team/IMG_8536.jpeg","images/Team/IMG_8535.jpeg"],"permpoon":["images/Team/IMG_8539.jpeg","images/Team/IMG_8540.jpeg","images/Team/IMG_8538.jpeg"],"tomafox":["images/Team/IMG_8542.jpeg","images/Team/IMG_8541.jpeg",""],"mrsaturnworld":["images/Team/IMG_8544.jpeg","","images/Team/IMG_8543.jpeg"],"yuzumumu":["images/Team/IMG_8546.jpeg","","images/Team/IMG_8545.jpeg"],"babii":["images/Team/IMG_8548.jpeg","images/Team/7F86DEB2-DD1E-4702-BA5B-57387242E27E.jpeg","images/Team/IMG_8547.jpeg"],"kingman":["images/Team/IMG_8550.jpeg","images/Team/IMG_8551.jpeg","images/Team/IMG_8549.jpeg"]}};
  const TB_STORAGE_KEY = 'mascot2048_team_battle_v1';
  const TB_END_KEY = 'mascot2048_team_battle_end_v1';
  const $tb = id => document.getElementById(id);
  const tbFmt = n => Number(n||0).toLocaleString('en-US');
  const tbEsc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let tbUnlocked = true;
  let tbScreen = 'select';
  let tbTeam = null;
  let tbSelected = null;
  let tbIsJoker = false;
  let tbBoard = Array(16).fill(0);
  let tbScore = 0;
  let tbHighest = 0;
  let tbUndoHistory = [];
  let tbUndoUsed = 0;
  let tbMoveCount = 0;
  let tbMergeCount = 0;
  let tbHadDouble256 = false;
  let tbHadDouble512 = false;
  const TB_SLIDE_MS = 110;
  const TB_MAX_QUEUE = 2;
  let tbAnimating = false;
  let tbMoveQueue = [];
  let tbQueueFrame = null;
  let tbGameSession = 0;
  let tbMergeGhosts = new Map();
  let tbFinishHandled = false;
  let tbAnimationTimer = null;
  let tbGameEnded = false;
  let tbSubmitted = false;
  let tbStartX = 0, tbStartY = 0;
  let tbToastTimer = null;
  let tbTileIds = Array(16).fill(null);
  let tbNextTileId = 1;
  let tbCreditedScore = 0;
  let tbJokerMultiplier = 1;
  let tbState = {};
  let tbLastRoomReport = null;
  let tbRoomReportView = null;
  let tbFireworksFrame = 0;
  try { tbState = JSON.parse(localStorage.getItem(TB_STORAGE_KEY)||'{}')||{}; } catch(e) { tbState = {}; }
  tbState.teamScores ||= {}; tbState.teamMascotScores ||= {}; tbState.mvp ||= {}; tbState.missions ||= {}; tbState.personalBest ||= {}; tbState.dailyMissions ||= {}; tbState.jokerDaily ||= {}; tbState.jokerPlayDaily ||= {}; tbState.sessions ||= {}; tbState.missionNotified ||= {};
  const TB_JOKER_RESET_VERSION = '2026-12-02-day1-reset-v3';
  const TB_JOKER_RESET_AT = Date.parse('2026-12-02T20:45:00+07:00');
  try {
    if (localStorage.getItem('mascot2048_joker_reset_version') !== TB_JOKER_RESET_VERSION) {
      tbState.jokerDaily = {};
      tbState.jokerPlayDaily = {};
      tbState.missionNotified = {};
      localStorage.setItem('mascot2048_joker_reset_version', TB_JOKER_RESET_VERSION);
      localStorage.setItem(TB_STORAGE_KEY, JSON.stringify(tbState));
    }
  } catch(e) { tbState.jokerDaily = {}; tbState.jokerPlayDaily = {}; }
  const TB_COMPETITION_END_AT = Date.parse('2026-12-11T23:59:59+07:00');
  let tbEndAt = TB_COMPETITION_END_AT;
  try { localStorage.setItem(TB_END_KEY, String(TB_COMPETITION_END_AT)); } catch(e) {}
  function tbSave(){try{localStorage.setItem(TB_STORAGE_KEY,JSON.stringify(tbState));}catch(e){console.warn('Room Battle save unavailable',e);}}
  let tbCloudSyncBusy = false;
  let tbCloudLastSync = 0;

  function tbCloudAllowedMascot(roomId, mascotId){
    const room=TB_CFG.teams.find(x=>x.id===roomId);
    return !!room && (mascotId==='lookkhunnoo' || room.members.includes(mascotId));
  }

  async function tbGetCloudRoomState(){
    const response=await fetch('/api/leaderboard?scope=rooms&_='+Date.now(),{cache:'no-store',headers:{'Cache-Control':'no-cache'}});
    if(!response.ok)throw Error('room_leaderboard_unavailable');
    const data=await response.json();
    if(!data || typeof data.teamMascotScores!=='object' || typeof data.mvp!=='object' || typeof data.jokerMissions!=='object'){
      throw Error('room_leaderboard_invalid');
    }
    return data;
  }

  function tbBuildCloudRoomPayload(remote){
    const remoteMascots=remote?.teamMascotScores||{};
    const remoteMvp=remote?.mvp||{};
    const mascotScores=[];
    const playerScores=[];
    const missionCompletions=[];
    const pid=tbPlayerId();
    const today=tbTodayKey();

    for(const [roomId,scores] of Object.entries(tbState.teamMascotScores||{})){
      for(const [mascotId,rawScore] of Object.entries(scores||{})){
        const score=Math.floor(Number(rawScore)||0);
        const cloudScore=Math.floor(Number(remoteMascots?.[roomId]?.[mascotId])||0);
        if(score>cloudScore && tbCloudAllowedMascot(roomId,mascotId) && score>0){
          mascotScores.push({roomId,mascotId,score});
        }
      }
    }

    // Only sync this authenticated account's personal-best rows.
    for(const [roomId,players] of Object.entries(tbState.mvp||{})){
      const row=players?.[pid];
      if(!row)continue;
      const score=Math.floor(Number(row.best)||0);
      const cloudBest=Math.floor(Number(remoteMvp?.[roomId]?.[pid]?.best)||0);
      if(score>cloudBest && score>0 && tbCloudAllowedMascot(roomId,row.mascotId)){
        playerScores.push({roomId,mascotId:row.mascotId,score});
      }
    }

    // Share each mascot's daily mission completion with the whole room.
    // The server accepts only the first completion for each room/day/mascot.
    for(const [roomId,daily] of Object.entries(tbState.jokerDaily||{})){
      if(daily?.date!==today || !TB_CFG.teams.some(team=>team.id===roomId))continue;
      const remoteDaily=remote?.jokerMissions?.[roomId];
      for(const [mascotId,record] of Object.entries(daily.completed||{})){
        if(!tbCloudAllowedMascot(roomId,mascotId))continue;
        if(remoteDaily?.date===today && Number(remoteDaily?.completed?.[mascotId]?.completedAt||0)>=TB_JOKER_RESET_AT)continue;
        missionCompletions.push({
          roomId,mascotId,
          missionName:String(record?.name||'ภารกิจประจำวัน').slice(0,100),
          score:Math.max(0,Math.floor(Number(record?.score)||0)),
          highest:Math.max(0,Math.floor(Number(record?.highest)||0)),
          completedAt:Math.max(0,Math.floor(Number(record?.completedAt)||Date.now()))
        });
      }
    }

    return {
      mascotScores:mascotScores.slice(0,40),
      playerScores:playerScores.slice(0,8),
      missionCompletions:missionCompletions.slice(0,32)
    };
  }

  function tbMergeCloudRoomState(remote){
    // Merge local and online scores by MAX. A new/empty cloud response
    // must never wipe higher scores already stored on this device.
    const localMascots=tbState.teamMascotScores||{};
    const cloudMascots=remote?.teamMascotScores||{};
    const localMvp=tbState.mvp||{};
    const cloudMvp=remote?.mvp||{};
    const nextMascots={};
    const nextTeamScores={};
    const nextMvp={};
    const allowedMascot=(roomId,mascotId)=>{
      const room=TB_CFG.teams.find(team=>team.id===roomId);
      return !!room && (mascotId==='lookkhunnoo'||room.members.includes(mascotId));
    };

    for(const team of TB_CFG.teams){
      const roomId=team.id;
      nextMascots[roomId]={};
      for(const mascotId of [...team.members,'lookkhunnoo']){
        const localScore=Math.max(0,Number(localMascots?.[roomId]?.[mascotId])||0);
        const cloudScore=Math.max(0,Number(cloudMascots?.[roomId]?.[mascotId])||0);
        const best=Math.max(localScore,cloudScore);
        if(best>0)nextMascots[roomId][mascotId]=best;
      }
      nextTeamScores[roomId]=[...team.members,'lookkhunnoo'].reduce(
        (sum,id)=>sum+Math.max(0,Number(nextMascots[roomId][id])||0),0
      );

      // MVP is one best score per player across every character,
      // including the special character.
      nextMvp[roomId]={};
      const localPlayers=localMvp[roomId]||{};
      const cloudPlayers=cloudMvp[roomId]||{};
      const playerIds=new Set([
        ...Object.keys(localPlayers),
        ...Object.keys(cloudPlayers)
      ]);
      for(const playerId of playerIds){
        const localRow=localPlayers[playerId]||null;
        const cloudRow=cloudPlayers[playerId]||null;
        const localBest=Math.max(0,Number(localRow?.best)||0);
        const cloudBest=Math.max(0,Number(cloudRow?.best)||0);
        const preferred=cloudBest>localBest?cloudRow:(localRow||cloudRow);
        if(!preferred)continue;
        nextMvp[roomId][playerId]={
          ...(cloudRow||{}),
          ...(localRow||{}),
          ...preferred,
          playerId,
          best:Math.max(localBest,cloudBest),
          games:Math.max(0,Number(localRow?.games)||0,Number(cloudRow?.games)||0)
        };
      }
    }

    tbState.teamMascotScores=nextMascots;
    tbState.teamScores=nextTeamScores;
    tbState.mvp=nextMvp;

    // Preserve today's local mission completions while merging online
    // completions. Local progress remains visible if the network is down.
    const today=tbTodayKey();
    const localDaily=tbState.jokerDaily||{};
    const cloudDaily=remote?.jokerMissions||{};
    const nextDaily={};
    for(const team of TB_CFG.teams){
      const roomId=team.id;
      const local=localDaily[roomId]?.date===today
        ? (localDaily[roomId].completed||{}) : {};
      const rawCloud=cloudDaily[roomId]?.date===today
        ? (cloudDaily[roomId].completed||{}) : {};
      const cloud=Object.fromEntries(Object.entries(rawCloud).filter(([,record])=>Number(record?.completedAt||0)>=TB_JOKER_RESET_AT));
      const completed={};
      for(const mascotId of [...team.members]){
        const localRecord=local[mascotId]||null;
        const cloudRecord=cloud[mascotId]||null;
        const record=cloudRecord||localRecord;
        if(!record)continue;
        completed[mascotId]={
          ...localRecord,
          ...cloudRecord,
          name:String(record.name||'ภารกิจสำเร็จ'),
          completedAt:Number(record.completedAt)||Date.now(),
          score:Number(record.score)||0,
          highest:Number(record.highest)||0,
          shared:!!cloudRecord
        };
      }
      if(Object.keys(completed).length){
        nextDaily[roomId]={date:today,completed};
      }
    }
    tbState.jokerDaily=nextDaily;
    tbSave();
    return true;
  }

  let tbLastRoomViewSignature = '';
  function tbRefreshCloudRoomViews(){
    if($tb('teamPage')?.classList.contains('active')){
      // Only replace card/list DOM when the actual displayed data changes.
      // Rebuilding identical markup on every cloud poll caused the team page to blink.
      const signature = JSON.stringify({
        screen: tbScreen,
        teams: tbState.teamScores,
        mascotScores: tbState.teamMascotScores,
        mvp: tbState.mvp,
        missions: tbState.jokerDaily,
        selectedTeam: tbTeam?.id || null
      });
      if(signature !== tbLastRoomViewSignature){
        tbLastRoomViewSignature = signature;
        if(tbScreen==='select'){tbRenderTeams();tbRenderSelectRanking();}
        else if(tbScreen==='detail')tbRenderDetail();
        else if(tbScreen==='ranking')tbRenderRanking();
        else if(tbScreen==='playerRanking')tbRenderPlayerRanking();
      }
    }
    if(typeof currentPage!=='undefined' && currentPage==='ranking' &&
       typeof rankingMode!=='undefined' && rankingMode==='team'){
      renderMainRanking('rankingList',true);
    }
  }

  async function tbSyncCloudRoomState(force=false){
    if(tbCloudSyncBusy)return false;
    if(!force && Date.now()-tbCloudLastSync<15000)return true;
    tbCloudSyncBusy=true;
    const pendingKey='mascot2048_room_pending_cloud_v1';
    try{
      // READ FIRST: room leaderboard is public and must render for every browser,
      // even when a signed-in device has an expired/legacy write session.
      let remote=await tbGetCloudRoomState();

      // Prepare pending local uploads BEFORE replacing the local snapshot.
      let payload={mascotScores:[],playerScores:[],missionCompletions:[]};
      const canWrite=!!(save?.onlineRegistered && save?.playerId && save?.onlineSecret);
      if(canWrite){
        const current=tbBuildCloudRoomPayload(remote);
        let pending={};
        try{pending=JSON.parse(localStorage.getItem(pendingKey)||'{}')||{};}catch(e){}
        const mergeRows=(oldRows,newRows,keyOf,scoreField)=>{
          const map=new Map();
          for(const row of [...(oldRows||[]),...(newRows||[])]){
            const key=keyOf(row);
            if(!key)continue;
            const previous=map.get(key);
            if(!previous || Number(row[scoreField]||0)>Number(previous[scoreField]||0))map.set(key,row);
          }
          return [...map.values()];
        };
        payload.mascotScores=mergeRows(pending.mascotScores,current.mascotScores,r=>`${r.roomId}|${r.mascotId}`,'score').slice(0,40);
        payload.playerScores=mergeRows(pending.playerScores,current.playerScores,r=>`${r.roomId}`,'score').slice(0,8);
        payload.missionCompletions=mergeRows(pending.missionCompletions,current.missionCompletions,r=>`${r.roomId}|${r.mascotId}`,'completedAt').slice(0,32);
        if(payload.mascotScores.length||payload.playerScores.length||payload.missionCompletions.length){
          try{localStorage.setItem(pendingKey,JSON.stringify(payload));}catch(e){}
        }
      }

      // Always apply the cloud snapshot after a successful GET.
      // A failed POST must never prevent this browser from reading online scores.
      tbMergeCloudRoomState(remote);
      tbCloudLastSync=Date.now();
      tbRefreshCloudRoomViews();

      if(canWrite && (
        payload.mascotScores.length ||
        payload.playerScores.length ||
        payload.missionCompletions.length
      )){
        try{
          await onlinePost('roomSync',{
            ...payload,
            playerName:tbPlayerName()
          });
          try{localStorage.removeItem(pendingKey);}catch(e){}

          // Re-read after successful write so this device displays the canonical
          // server result, including concurrent updates from other players.
          remote=await tbGetCloudRoomState();
          tbMergeCloudRoomState(remote);
          tbCloudLastSync=Date.now();
          tbRefreshCloudRoomViews();
        }catch(writeError){
          // Keep cloud READ available even if this device's write session is stale.
          // Pending uploads remain on this device for a later successful sync.
          console.warn('Room Battle cloud write failed; cloud read remains active:',writeError?.message||writeError);
        }
      }

      return true;
    }catch(readError){
      console.warn('Room Battle cloud read failed:',readError?.message||readError);
      return false;
    }finally{
      tbCloudSyncBusy=false;
    }
  }
  function tbMigrateBestPerMascotScoring(){
    // V3 preserves the pre-existing per-mascot score map before rebuilding.
    // Each room has five score contributors: four members + Look Khun Noo.
    if(Number(tbState.roomScoringVersion)>=3)return;
    const previous=tbState.teamMascotScores||{};
    const rebuilt={};
    const allowed=(roomId,mascotId)=>{
      const room=TB_CFG.teams.find(team=>team.id===roomId);
      return !!room && (mascotId==='lookkhunnoo'||room.members.includes(mascotId));
    };
    const addBest=(roomId,mascotId,score)=>{
      const value=Math.floor(Number(score)||0);
      if(!allowed(roomId,mascotId)||!Number.isSafeInteger(value)||value<=0||value>100000000)return;
      rebuilt[roomId] ||= {};
      rebuilt[roomId][mascotId]=Math.max(Number(rebuilt[roomId][mascotId])||0,value);
    };
    // Preserve all old mascot highs first; do not erase scores from the previous version.
    for(const [roomId,scores] of Object.entries(previous)){
      for(const [mascotId,score] of Object.entries(scores||{})){
        addBest(roomId,mascotId,score);
      }
    }
    // Recover any higher value from saved player MVP records.
    for(const [roomId,players] of Object.entries(tbState.mvp||{})){
      for(const row of Object.values(players||{})){
        addBest(roomId,row?.mascotId,row?.best);
      }
    }
    // Recover scores from games that were still in progress.
    for(const session of Object.values(tbState.sessions||{})){
      addBest(session?.teamId,session?.isJoker?'lookkhunnoo':session?.selected,session?.score);
    }
    tbState.teamMascotScores=rebuilt;
    tbState.teamScores={};
    for(const team of TB_CFG.teams){
      const scores=rebuilt[team.id]||{};
      tbState.teamScores[team.id]=[
        ...team.members,
        'lookkhunnoo'
      ].reduce((sum,id)=>sum+Math.max(0,Number(scores[id])||0),0);
    }
    tbState.roomScoringVersion=3;
    tbSave();
  }
  tbMigrateBestPerMascotScoring();
  const TB_MISSION_RESET_KEY = 'mascot2048_joker_mission_reset_20261201_v1';
  if (localStorage.getItem(TB_MISSION_RESET_KEY) !== 'done') {
    tbState.jokerDaily = {};
    try { localStorage.setItem(TB_MISSION_RESET_KEY, 'done'); } catch(e) {}
    try { localStorage.setItem(TB_STORAGE_KEY, JSON.stringify(tbState)); } catch(e) {}
  }


  function tbSessionKey(joker=tbIsJoker){
    if(!tbTeam)return '';
    return `${tbTeam.id}|${tbPlayerId()}|${joker?'joker':(tbSelected||'none')}`;
  }
  function tbPersistSession(){
    if(!tbTeam || !tbBoard || tbBoard.length!==16)return;
    tbState.sessions ||= {};
    const key=tbSessionKey();
    if(!key)return;
    tbState.sessions[key]={
      teamId:tbTeam.id,playerId:tbPlayerId(),selected:tbSelected,isJoker:tbIsJoker,jokerMultiplier:tbJokerMultiplier,
      board:tbBoard.slice(),tileIds:tbTileIds.slice(),nextTileId:tbNextTileId,
      score:tbScore,creditedScore:tbCreditedScore,highest:tbHighest,moveCount:tbMoveCount,mergeCount:tbMergeCount,
      hadDouble256:tbHadDouble256,hadDouble512:tbHadDouble512,
      undoHistory:tbUndoHistory.map(x=>({...x,board:x.board.slice(),tileIds:(x.tileIds||[]).slice()})),
      undoUsed:tbUndoUsed,gameEnded:tbGameEnded,updatedAt:Date.now()
    };
    tbSave();
  }
  function tbRestoreSession(joker){
    const key=tbSessionKey(joker);
    const saved=tbState.sessions?.[key];
    if(!saved || !Array.isArray(saved.board) || saved.board.length!==16 || saved.board.every(v=>!Number(v)))return false;
    tbIsJoker=!!saved.isJoker;
    tbJokerMultiplier=tbIsJoker?(Number(saved.jokerMultiplier)||1.5):1;
    tbBoard=saved.board.map(v=>Number(v)||0);
    tbTileIds=Array.isArray(saved.tileIds)&&saved.tileIds.length===16?saved.tileIds.slice():tbBoard.map((v,i)=>v?`legacy-${i}-${v}`:null);
    tbNextTileId=Math.max(Number(saved.nextTileId)||1,...tbTileIds.filter(Boolean).map(x=>Number(String(x).replace(/\D/g,''))||0))+1;
    tbScore=Number(saved.score)||0;
    tbCreditedScore=Math.min(tbScore,Math.max(0,Number(saved.creditedScore)||0));
    tbHighest=Math.max(Number(saved.highest)||0,...tbBoard);
    tbMoveCount=Number(saved.moveCount)||0;
    tbMergeCount=Number(saved.mergeCount)||0;
    tbHadDouble256=!!saved.hadDouble256;
    tbHadDouble512=!!saved.hadDouble512;
    tbUndoHistory=Array.isArray(saved.undoHistory)?saved.undoHistory.slice(-5).map(x=>({
      board:Array.isArray(x.board)?x.board.slice():Array(16).fill(0),
      tileIds:Array.isArray(x.tileIds)?x.tileIds.slice():Array(16).fill(null),
      score:Number(x.score)||0,moveCount:Number(x.moveCount)||0,mergeCount:Number(x.mergeCount)||0,
      highest:Number(x.highest)||0,hadDouble256:!!x.hadDouble256,hadDouble512:!!x.hadDouble512
    })):[];
    tbUndoUsed=Math.max(0,Math.min(5,Number(saved.undoUsed)||0));
    tbGameEnded=!!saved.gameEnded;
    tbSubmitted=false;
    return true;
  }
  function tbClearSession(joker=tbIsJoker){
    const key=tbSessionKey(joker);
    if(key && tbState.sessions?.[key]){
      delete tbState.sessions[key];
      tbSave();
    }
  }

  const TB_NEW1 = {
    tomafox: 'images/Team/IMG_8088.jpeg',
    mrsaturnworld: 'images/Team/IMG_8089.jpeg',
    yuzumumu: 'images/Team/IMG_8090.jpeg'
  };
  function tbNew1(id){return TB_NEW1[id]||TB_CFG.portraits[id]||tbImg(id,'profile');}
  function tbMascot(id){return TB_CFG.mascots[id]||null;}
  function tbName(id){const m=tbMascot(id);if(!m)return id;return currentLanguage==='en'?(m.en||m.name):m.name;}
  function tbPlayerId(){return save?.playerId||'local-player';}
  function tbPlayerName(){return (typeof playerDisplayName==='function'&&playerDisplayName())||'ผู้เล่น';}
  function tbPlayerAvatarPath(record){const id=record?.avatarMascot||save?.avatarMascot||'polcasan';return imagePath(id,'profile');}
  function tbImg(id,type){const m=tbMascot(id);const file=m?.images?.[type];if(!file)return '';const folder=({metaa:'meta',guinzly:'guinzy',flarey:'flaery'}[id]||id);return id==='yuzumumu'?'images/'+file:'images/'+folder+'/'+file;}
  function tbPortrait(id){if(id==='lookkhunnoo')return 'images/Team/IMG_8596.jpeg';return tbNew1(id);}
  function tbNewImage(id,index){return (TB_CFG.newLevels[id]||[])[index]||tbPortrait(id);}
  // Expose the already-configured new portraits and New 2–4 images to the original solo album.
  window.getRoomAlbumPhotos = function(mascotId){
    const photos=[];
    const first=tbNew1(mascotId);
    if(first)photos.push({key:'new1',label:'NEW 1',src:first,unlockAt:32});
    // Each extra image unlocks only when its matching room-game tile
    // has actually appeared on the board.
    const unlockAt=[512,1024,2048];
    (TB_CFG.newLevels[mascotId]||[]).forEach((src,index)=>{
      if(src)photos.push({key:'new'+(index+2),label:'NEW '+(index+2),src,unlockAt:unlockAt[index]});
    });
    return photos;
  };
  function tbOrdered(team){return team.members.slice().sort((a,b)=>{const da=Date.parse(tbMascot(a)?.birthday||'')||0;const db=Date.parse(tbMascot(b)?.birthday||'')||0;return da-db;});}
  function tbRoomScoreMascots(roomId){
    const room=TB_CFG.teams.find(team=>team.id===roomId);
    return room?[...room.members,'lookkhunnoo']:[];
  }
  function tbTeamScore(id){
    const scores=tbState.teamMascotScores?.[id]||{};
    const total=tbRoomScoreMascots(id).reduce(
      (sum,mascotId)=>sum+Math.max(0,Number(scores[mascotId])||0),0
    );
    tbState.teamScores ||= {};
    tbState.teamScores[id]=total;
    return total;
  }
  function tbProjectedTeamScore(){
    if(!tbTeam)return 0;
    const scores={...(tbState.teamMascotScores?.[tbTeam.id]||{})};
    const mascotId=tbIsJoker?'lookkhunnoo':tbSelected;
    if(mascotId)scores[mascotId]=Math.max(Number(scores[mascotId])||0,Number(tbScore)||0);
    return tbRoomScoreMascots(tbTeam.id).reduce(
      (sum,id)=>sum+Math.max(0,Number(scores[id])||0),0
    );
  }
  function tbMvpRows(id){return Object.values(tbState.mvp[id]||{}).map(x=>({...x})).sort((a,b)=>(Number(b.best)||0)-(Number(a.best)||0)||String(a.name).localeCompare(String(b.name),'th'));}
  function tbPersonalBestKey(){return tbTeam.id+'|'+tbPlayerId();}
  function tbShowToast(message){const el=$tb('tbToast');el.textContent=message;el.style.display='block';clearTimeout(tbToastTimer);tbToastTimer=setTimeout(()=>el.style.display='none',2200);}
  function tbShowScreen(screen){tbScreen=screen;document.querySelectorAll('#teamPage .tb-screen').forEach(el=>el.classList.toggle('active',el.id==='tb'+screen.charAt(0).toUpperCase()+screen.slice(1)+'Screen'));if(screen==='game')$tb('bottomNav').classList.add('hidden');else $tb('bottomNav').classList.remove('hidden');if(screen==='select'){tbRenderTeams();tbRenderSelectRanking();tbUpdateClock();}if(screen==='detail')tbRenderDetail();if(screen==='ranking')tbRenderRanking();if(screen==='playerRanking')tbRenderPlayerRanking();if(screen==='game')tbDraw();if(['select','detail','ranking','playerRanking'].includes(screen))void syncAllCloudData(true);window.scrollTo(0,0);}
  function tbEnter(){showPage('team');tbShowScreen('select');tbUpdateClock();}
  // Temporary Room Battle maintenance announcement.
  // Existing players already inside a live game are not interrupted.
  // Public Room Battle entry: no access-code or maintenance gate.
  function openGate(){
    tbUnlocked=true;
    tbEnter();
  }
  function closeGate(){
    const gate=document.getElementById('tbMaintenanceGate');
    if(gate)gate.hidden=true;
  }
  async function checkCode(event){
    if(event)event.preventDefault();
    tbUnlocked=true;
    closeGate();
    tbEnter();
    return false;
  }
  function close(){if(tbScreen==='game'){if(tbGameEnded){tbCommitScore();tbClearSession();void tbSyncCloudRoomState(true);}else tbCommitPartialScore();}$tb('bottomNav').classList.remove('hidden');tbUnlocked=true;showPage('home');}
  function tbRenderTeams(){$tb('tbTeamGrid').innerHTML=TB_CFG.teams.map(t=>`<button type="button" class="tb-team-card" onclick="TeamBattle.choose('${t.id}')"><img src="${TB_CFG.teamCovers[t.id]}" alt="${tbEsc(t.name)}" onerror="this.style.opacity='.25'"><b>${tbEsc(t.name)}</b><small>คะแนนสะสม ${tbFmt(tbTeamScore(t.id))}</small></button>`).join('');tbRenderSelectRanking();}
  function tbAwardSvg(rank){
    if(rank===1)return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 9h28v13c0 13-6 20-14 20S18 35 18 22V9Z" fill="#f4cf70" stroke="#b58a3e" stroke-width="2"/><path d="M18 15H8v7c0 9 5 14 13 14M46 15h10v7c0 9-5 14-13 14" fill="none" stroke="#d9b45f" stroke-width="5" stroke-linecap="round"/><path d="M27 42h10v9H27zM21 52h22v6H21z" fill="#d5a84d"/><path d="m32 14 3.3 6.5 7.2 1-5.2 5.1 1.2 7.2-6.5-3.4-6.5 3.4 1.2-7.2-5.2-5.1 7.2-1L32 14Z" fill="#fff4cb"/></svg>';
    if(rank===2)return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="27" r="19" fill="#dce5ef" stroke="#94a7bb" stroke-width="3"/><path d="M32 15 36 23 45 24 38.5 30.5 40 40 32 35.5 24 40 25.5 30.5 19 24 28 23Z" fill="#fff"/></svg>';
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="27" r="19" fill="#e9b28d" stroke="#b97851" stroke-width="3"/><path d="M32 15 36 23 45 24 38.5 30.5 40 40 32 35.5 24 40 25.5 30.5 19 24 28 23Z" fill="#fff1e5"/></svg>';
  }
  function tbPodiumCard(room,rank,action){
    if(!room)return '';
    const tag=rank===1?'CHAMPION':rank===2?'SILVER AWARD':'BRONZE AWARD';
    const reward=rank===1?'รางวัลชนะเลิศ':rank===2?'รางวัลรองชนะเลิศอันดับ 1':'รางวัลรองชนะเลิศอันดับ 2';
    const cover=TB_CFG.gameCovers[room.id]||TB_CFG.teamCovers[room.id];
    const body=`<span class="tb-podium-award">${tbAwardSvg(rank)}<small>${tag}</small></span><img class="tb-podium-cover" src="${cover}" alt="รูปปก${tbEsc(room.name)}" loading="eager"><b class="tb-podium-room">${tbEsc(room.name)}</b><strong class="tb-podium-score">${tbFmt(tbTeamScore(room.id))} คะแนน</strong><small class="tb-podium-reward">${reward}</small>`;
    if(action==='players')return `<button type="button" class="tb-podium-card rank-${rank}" onclick="TeamBattle.openTeamPlayers('${room.id}')">${body}</button>`;
    if(action==='main')return `<button type="button" class="tb-podium-card rank-${rank}" onclick="TeamBattle.openMainTeamPlayers('${room.id}')">${body}</button>`;
    return `<div class="tb-podium-card rank-${rank}">${body}</div>`;
  }
  function tbPodiumHTML(sorted,action=''){
    const top=sorted.slice(0,3);
    if(!top.length)return '<div class="tb-empty">ยังไม่มีคะแนนสะสม</div>';
    return `<div class="tb-podium"><div class="tb-podium-first-wrap">${tbPodiumCard(top[0],1,action)}</div><div class="tb-podium-lower">${tbPodiumCard(top[1],2,action)}${tbPodiumCard(top[2],3,action)}</div></div>`;
  }
  function tbRenderSelectRanking(){
    const sorted=TB_CFG.teams.slice().sort((a,b)=>tbTeamScore(b.id)-tbTeamScore(a.id));
    const host=$tb('tbSelectRankingList');
    if(host)host.innerHTML=tbPodiumHTML(sorted);
    const leader=sorted[0];
    const bannerImg=document.getElementById('tbHomeLeaderCover');
    const bannerName=document.getElementById('tbHomeLeaderName');
    if(leader&&bannerImg){
      const src=TB_CFG.gameCovers[leader.id]||TB_CFG.teamCovers[leader.id];
      if(bannerImg.getAttribute('src')!==src)bannerImg.setAttribute('src',src);
      bannerImg.alt=`รูปปก ${leader.name} อันดับ 1`;
    }
    if(leader&&bannerName)bannerName.textContent=`อันดับ 1 ตอนนี้ · ${leader.name} · ${tbFmt(tbTeamScore(leader.id))} คะแนน`;
  }
  function choose(id){tbTeam=TB_CFG.teams.find(t=>t.id===id)||null;tbSelected=null;if(tbTeam)tbShowScreen('detail');}
  function tbMvpIcon(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2 14.5 8l5.3.8-3.8 3.7.9 5.3-4.9-2.6-4.9 2.6.9-5.3-3.8-3.7L9.5 8 12 3.2Z" fill="#f6d98c" stroke="#b58b43"/><path d="M8.2 17.1 7 22l5-2.5 5 2.5-1.2-4.9" fill="#a9cce8" stroke="#789fbe"/></svg>'; }
  function tbRenderMvp(){
    const top=tbMvpRows(tbTeam.id)[0];
    const avatar=top?tbPlayerAvatarPath(top):imagePath(save?.avatarMascot||'polcasan','profile');
    $tb('tbMvpHero').innerHTML=`<div class="tb-mvp-avatar-wrap"><img class="tb-mvp-avatar" src="${avatar}" alt="รูปโปรไฟล์ MVP" onerror="this.style.opacity='.2'"><span class="tb-mvp-corner">${tbMvpIcon()}</span></div><div class="tb-grow"><div class="tb-small tb-mvp-kicker">ROOM MVP · อันดับ 1</div><div class="tb-mvp-name">${top?tbEsc(top.name):'รอผู้คว้า MVP คนแรก'}</div><div class="tb-mvp-score">${top?tbFmt(top.best):'—'}</div><div class="tb-small tb-mvp-caption">${top?'คะแนนสูงสุดจากเกมเดียว':'เล่นเพื่อชิงตำแหน่ง MVP'}</div></div>`;
  }
  function tbTodayKey(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const v={};parts.forEach(p=>v[p.type]=p.value);return `${v.year}-${v.month}-${v.day}`;}
  function tbEnsureJokerPlayDaily(){
    tbState.jokerPlayDaily ||= {};
    const playerId=tbPlayerId();
    const today=tbTodayKey();
    let usage=tbState.jokerPlayDaily[playerId];
    if(!usage||usage.date!==today){
      usage={date:today,plays:0};
      tbState.jokerPlayDaily[playerId]=usage;
      tbSave();
    }
    usage.plays=Math.max(0,Number(usage.plays)||0);
    return usage;
  }
  function tbBeginJokerPlay(){
    const usage=tbEnsureJokerPlayDaily();
    usage.plays+=1;
    const multiplier=usage.plays<=5?1.5:1;
    tbSave();
    return multiplier;
  }
  function tbUpdateJokerPlayStatus(){
    const el=$tb('tbJokerPlayStatus');
    if(!el)return;
    const usage=tbEnsureJokerPlayDaily();
    const bonusUsed=Math.min(5,usage.plays);
    const bonusLeft=Math.max(0,5-usage.plays);
    el.textContent=bonusLeft>0
      ? `วันนี้เล่นแล้ว ${usage.plays} รอบ · เหลือโบนัส ×1.5 อีก ${bonusLeft}/5 รอบ`
      : `ใช้โบนัส ×1.5 ครบ 5 รอบแล้ว · รอบที่ 6 เป็นต้นไปได้ ×1.0 (เล่นต่อได้ไม่จำกัด)`;
  }
  function tbEnsureDaily(teamId){tbState.dailyMissions ||= {};let d=tbState.dailyMissions[teamId];const today=tbTodayKey();if(!d||d.date!==today){d={date:today,games:0,score:0,maxTile:0};tbState.dailyMissions[teamId]=d;tbSave();}return d;}
  const TB_JOKER_WEEK = [
    [
      {type:'tile',target:512,title:'พิชิตไทล์ 512',detail:'สร้างช่อง 512 ขึ้นไปภายในเกมเดียว'},
      {type:'score',target:4000,title:'นักล่าคะแนน',detail:'ทำคะแนนอย่างน้อย 4,000 แต้มในเกมเดียว'},
      {type:'merges',target:20,title:'นักรวมตัวเลข',detail:'รวมไทล์อย่างน้อย 20 ครั้งในเกมเดียว'},
      {type:'tileNoUndo',target:512,title:'มือโปรไม่ย้อน',detail:'สร้างไทล์ 512 โดยไม่ใช้สิทธิ์ย้อนกลับ'}
    ],
    [
      {type:'tile',target:1024,title:'ก้าวสู่ 1024',detail:'สร้างช่อง 1024 ขึ้นไปในเกมเดียว'},
      {type:'tileNoUndo',target:512,title:'512 แบบไม่ถอย',detail:'สร้างไทล์ 512 โดยไม่ย้อนกลับเลย'},
      {type:'score',target:5000,title:'คะแนนทะลุเป้า',detail:'ทำคะแนนอย่างน้อย 5,000 แต้มในเกมเดียว'},
      {type:'merges',target:25,title:'คอมโบ 25 ครั้ง',detail:'รวมไทล์สำเร็จ 25 ครั้งในเกมเดียว'}
    ],
    [
      {type:'tileNoUndo',target:1024,title:'1024 ไร้การย้อน',detail:'สร้างไทล์ 1024 โดยไม่ใช้ย้อนกลับ'},
      {type:'tileMoves',target:512,moves:35,title:'สปีด 512',detail:'สร้างไทล์ 512 ภายในไม่เกิน 35 ตาที่เดินสำเร็จ'},
      {type:'score',target:5500,title:'คะแนน 5,500',detail:'ทำคะแนนอย่างน้อย 5,500 แต้มในเกมเดียว'},
      {type:'double256',title:'คู่แฝด 256',detail:'ทำให้มีไทล์ 256 อยู่บนกระดานพร้อมกัน 2 ช่อง'}
    ],
    [
      {type:'tile',target:1024,title:'พิชิต 1024',detail:'สร้างช่อง 1024 ขึ้นไปในเกมเดียว'},
      {type:'score',target:6000,title:'นักล่าคะแนนทอง',detail:'ทำคะแนนอย่างน้อย 6,000 แต้มในเกมเดียว'},
      {type:'merges',target:30,title:'รวมพลัง 30 ครั้ง',detail:'รวมไทล์สำเร็จอย่างน้อย 30 ครั้ง'},
      {type:'tileMoves',target:512,moves:30,title:'สปีด 512 ขั้นสูง',detail:'สร้างไทล์ 512 ภายในไม่เกิน 30 ตาที่เดินสำเร็จ'}
    ],
    [
      {type:'tileNoUndo',target:1024,title:'1024 ไม่ถอยหลัง',detail:'สร้างไทล์ 1024 โดยไม่ใช้ย้อนกลับ'},
      {type:'double512',title:'คู่แฝด 512',detail:'ทำให้มีไทล์ 512 อยู่บนกระดานพร้อมกัน 2 ช่อง'},
      {type:'score',target:7000,title:'คะแนน 7,000',detail:'ทำคะแนนอย่างน้อย 7,000 แต้มในเกมเดียว'},
      {type:'tileNoUndoMerges',target:512,merges:20,title:'สายโหด 512',detail:'สร้าง 512 โดยไม่ย้อนกลับและรวมไทล์อย่างน้อย 20 ครั้ง'}
    ],
    [
      {type:'tileScore',target:1024,score:6000,title:'ดับเบิลเป้าหมาย',detail:'สร้าง 1024 และทำคะแนนอย่างน้อย 6,000 แต้มในเกมเดียว'},
      {type:'tileNoUndo',target:1024,title:'1024 ไร้ตัวช่วย',detail:'สร้างไทล์ 1024 โดยไม่ใช้ย้อนกลับ'},
      {type:'merges',target:35,title:'นักรวมระดับมาราธอน',detail:'รวมไทล์สำเร็จ 35 ครั้งในเกมเดียว'},
      {type:'tileMoves',target:512,moves:25,title:'สปีดรัน 512',detail:'สร้างไทล์ 512 ภายในไม่เกิน 25 ตาที่เดินสำเร็จ'}
    ],
    [
      {type:'tile',target:2048,title:'พิชิต 2048',detail:'สร้างช่อง 2048 ให้สำเร็จในเกมเดียว'},
      {type:'tileNoUndo',target:1024,title:'1024 ไม่ย้อนแม้แต่ครั้งเดียว',detail:'สร้างไทล์ 1024 โดยไม่ใช้ย้อนกลับ'},
      {type:'score',target:8000,title:'คะแนน 8,000',detail:'ทำคะแนนอย่างน้อย 8,000 แต้มในเกมเดียว'},
      {type:'tileMoves',target:1024,moves:50,title:'ภารกิจจับเวลา',detail:'สร้างไทล์ 1024 ภายในไม่เกิน 50 ตาที่เดินสำเร็จ'}
    ],
    [
      {type:'tile',target:1024,title:'ภารกิจยอดนักวางแผน',detail:'สร้างไทล์ 1024 ในเกมเดียว'},
      {type:'merges',target:40,title:'นักรวมมือทอง',detail:'รวมไทล์อย่างน้อย 40 ครั้ง'},
      {type:'score',target:9000,title:'คะแนน 9,000',detail:'ทำคะแนนอย่างน้อย 9,000 แต้ม'},
      {type:'double512',title:'สองพลัง 512',detail:'มีไทล์ 512 พร้อมกัน 2 ช่อง'}
    ],
    [
      {type:'tileNoUndo',target:2048,title:'2048 ไร้ตัวช่วย',detail:'สร้างไทล์ 2048 โดยไม่ใช้ย้อนกลับ'},
      {type:'score',target:10000,title:'นักล่าคะแนน 10,000',detail:'ทำคะแนนอย่างน้อย 10,000 แต้ม'},
      {type:'merges',target:45,title:'คอมโบขั้นสุด',detail:'รวมไทล์อย่างน้อย 45 ครั้ง'},
      {type:'tileMoves',target:1024,moves:40,title:'สปีดรัน 1024',detail:'สร้างไทล์ 1024 ไม่เกิน 40 ตาที่เดินสำเร็จ'}
    ],
    [
      {type:'tile',target:2048,title:'ภารกิจพิชิต 2048',detail:'สร้างไทล์ 2048 ในเกมเดียว'},
      {type:'tileScore',target:1024,score:10000,title:'คะแนนดับเบิลแชมป์',detail:'สร้างไทล์ 1024 และทำคะแนน 10,000 แต้มในเกมเดียว'},
      {type:'merges',target:50,title:'รวมพลังครั้งสุดท้าย',detail:'รวมไทล์อย่างน้อย 50 ครั้ง'},
      {type:'tileNoUndo',target:1024,title:'แชมป์ไม่ย้อนกลับ',detail:'สร้างไทล์ 1024 โดยไม่ใช้ย้อนกลับ'}
    ]
  ];
  function tbMissionDayIndex(){
    // Campaign day 1 starts on 2 Dec 2026 in Bangkok time.
    // Convert both calendar dates to UTC day numbers to avoid timezone drift.
    const campaignStartDay = Date.UTC(2026, 11, 2) / 86400000;
    const today = tbTodayKey().split('-').map(Number);
    const todayDay = Date.UTC(today[0], today[1] - 1, today[2]) / 86400000;
    const elapsed = Math.floor(todayDay - campaignStartDay);
    return Math.max(0, Math.min(9, elapsed));
  }
  function tbCurrentJokerMissions(){return TB_JOKER_WEEK[tbMissionDayIndex()];}
  function tbEnsureJokerDaily(teamId){tbState.jokerDaily ||= {};tbState.missionNotified ||= {};let d=tbState.jokerDaily[teamId];const today=tbTodayKey();if(!d||d.date!==today){d={date:today,completed:{}};tbState.jokerDaily[teamId]=d;for(const key of Object.keys(tbState.missionNotified)){if(!key.startsWith(today+'|'))delete tbState.missionNotified[key];}tbSave();}d.completed ||= {};return d;}
  function tbJokerUnlocked(teamId){const team=TB_CFG.teams.find(t=>t.id===teamId);if(!team)return false;const d=tbEnsureJokerDaily(teamId);return team.members.every(id=>!!d.completed[id]);}
  function tbMissionSatisfied(m){switch(m.type){case'tile':return tbHighest>=m.target;case'score':return tbScore>=m.target;case'merges':return tbMergeCount>=m.target;case'tileNoUndo':return tbHighest>=m.target&&tbUndoUsed===0;case'tileMoves':return tbHighest>=m.target&&tbMoveCount<=m.moves;case'double256':return tbHadDouble256;case'double512':return tbHadDouble512;case'tileNoUndoMerges':return tbHighest>=m.target&&tbUndoUsed===0&&tbMergeCount>=m.merges;case'tileScore':return tbHighest>=m.target&&tbScore>=m.score;default:return false;}}
  function tbRecordJokerMission(){
    if(tbIsJoker||!tbTeam||!tbSelected)return false;
    const d=tbEnsureJokerDaily(tbTeam.id);
    if(d.completed[tbSelected])return false;
    const memberOrder=tbOrdered(tbTeam);
    const slot=memberOrder.indexOf(tbSelected);
    if(slot<0)return false;
    const mission=tbCurrentJokerMissions()[slot];
    if(!tbMissionSatisfied(mission))return false;
    d.completed[tbSelected]={name:mission.title,completedAt:Date.now(),score:tbScore,highest:tbHighest};
    tbSave();
    // Push the completion immediately; other players in this room receive it on their next sync.
    const completedRoomId=tbTeam.id;
    void tbSyncCloudRoomState(true).then(()=>{
      if(tbTeam?.id===completedRoomId && tbScreen==='detail')tbRenderDailyMissions();
    });
    const notifyKey=`${tbTodayKey()}|${tbPlayerId()}|${completedRoomId}|${tbSelected}`;
    tbState.missionNotified ||= {};
    if(!tbState.missionNotified[notifyKey]){
      tbState.missionNotified[notifyKey]=true;
      tbSave();
      if(tbTeam.members.every(id=>!!d.completed[id])){
        tbShowToast('ภารกิจครบทั้ง 4 หลานแล้ว · ปลดล็อกลูกคุณหนูให้ทั้งห้อง!');
      }else{
        tbShowToast(`ภารกิจ ${tbName(tbSelected)} สำเร็จแล้ว · แชร์ให้ทั้งห้องแล้ว`);
      }
    }
    return true;
  }
  function tbRenderDailyMissions(){const d=tbEnsureJokerDaily(tbTeam.id);const missions=tbCurrentJokerMissions();const members=tbOrdered(tbTeam);const done=members.filter(id=>!!d.completed[id]).length;const dayNames=['พุธ','พฤหัสบดี','ศุกร์','เสาร์','อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์'];$tb('tbDailyReset').textContent=`วันที่ ${tbMissionDayIndex()+1}/10 · รีเซ็ต 00:00 น.`;$tb('tbDailyMissionList').innerHTML=`<div class="tb-daily-summary"><b>ภารกิจวัน${dayNames[tbMissionDayIndex()]}</b><span>${done}/4 หลานสำเร็จ</span></div>`+members.map((id,i)=>{const m=missions[i],complete=!!d.completed[id];return `<div class="tb-daily-mission-row ${complete?'done':''}"><img class="tb-daily-mission-avatar" src="${tbPortrait(id)}" alt="${tbEsc(tbName(id))}" onerror="this.style.visibility='hidden'"><div class="tb-daily-copy"><b>${tbEsc(tbName(id))} · ${tbEsc(m.title)}</b><small>${tbEsc(m.detail)}</small></div><span class="tb-daily-mission-status">${complete?'สำเร็จ ✓':'รอทำ'}</span></div>`;}).join('');const unlocked=done===4;$tb('tbJokerStatus').textContent=unlocked?'ปลดล็อกแล้ว · เล่นได้ถึง 23:59 น.':`ทำสำเร็จ ${done}/4 คน · ต้องครบทั้งห้อง`;const button=$tb('tbJokerButton');button.disabled=!unlocked;button.textContent=unlocked?'เล่นลูกคุณหนู':'ล็อกอยู่ · ทำภารกิจให้ครบ';tbUpdateJokerPlayStatus();}

  function tbRenderDetail(){if(!tbTeam)return;$tb('tbTeamTitle').textContent=tbTeam.name;tbRenderMvp();$tb('tbTeamTotal').textContent=tbFmt(tbTeamScore(tbTeam.id));
    const members=tbOrdered(tbTeam);$tb('tbMemberGrid').innerHTML=members.map(id=>`<button type="button" class="tb-member" onclick="TeamBattle.pick('${id}')"><img src="${tbPortrait(id)}" alt="${tbEsc(tbName(id))}" onerror="this.style.opacity='.22'"><b>${tbEsc(tbName(id))}</b></button>`).join('');
    tbRenderDailyMissions();
  }
  function pick(id){tbSelected=id;start(false);}
  function tbApplyTheme(){if(!tbTeam)return;const colors=tbTeam.members.map(id=>tbMascot(id)?.color||'#9bb9d5');colors.forEach((c,i)=>document.documentElement.style.setProperty('--tb-c'+(i+1),c));}
  function personalBest(){return Number(tbState.personalBest[tbPersonalBestKey()]||0);}
  function start(joker,forceNew=false){
    if(!tbTeam)return;
    if(!joker&&!tbSelected)return tbShowToast('กรุณาเลือกหลานก่อน');
    if(joker&&!tbJokerUnlocked(tbTeam.id))return tbShowToast('ลูกคุณหนูยังล็อกอยู่ · ต้องทำภารกิจให้ครบทั้ง 4 หลานวันนี้');
    tbClearMoveQueue();tbGameSession++;tbMergeGhosts.clear();
    tbAnimating=false;tbFinishHandled=false;
    let resumed=false;
    if(!forceNew)resumed=tbRestoreSession(!!joker);
    if(!resumed){
      tbClearSession(!!joker);
      tbIsJoker=!!joker;
      tbJokerMultiplier=tbIsJoker?tbBeginJokerPlay():1;
      tbScore=0;tbCreditedScore=0;tbHighest=0;tbMoveCount=0;tbMergeCount=0;
      tbHadDouble256=false;tbHadDouble512=false;
      tbBoard=Array(16).fill(0);tbTileIds=Array(16).fill(null);tbNextTileId=1;
      tbUndoHistory=[];tbUndoUsed=0;tbGameEnded=false;tbSubmitted=false;
      // Spawn the two starting tiles required for a playable 2048 board.
      // Without these, the board is rendered as 16 empty cells on a fresh game.
      tbAddTile();tbAddTile();
    }
    tbApplyTheme();
    $tb('tbGameCover').src=TB_CFG.gameCovers[tbTeam.id]||TB_CFG.teamCovers[tbTeam.id];
    $tb('tbGameCover').alt=tbTeam.name+' · รูปปกห้อง';
    $tb('tbGameOver').style.display='none';
    $tb('tbBoard').innerHTML='';
    tbShowScreen('game');
    if(tbIsJoker&&!resumed)tbShowToast(`ลูกคุณหนูรอบนี้ได้คะแนน ×${tbJokerMultiplier.toFixed(1)}`);
    tbPersistSession();
    if(tbGameEnded)setTimeout(tbFinishGame,0);
  }
  function tbTileImage(v){const members=tbOrdered(tbTeam);if(tbIsJoker){if(v===2)return imagePath('lookkhunnoo','student');if([4,8,16,32].includes(v))return tbImg(members[[4,8,16,32].indexOf(v)],'student');if(v===64)return 'images/Team/IMG_8607.jpeg';if([128,256,512,1024].includes(v))return tbPortrait(members[[128,256,512,1024].indexOf(v)]);if(v===2048)return 'images/Team/IMG_8608.jpeg';if(v===4096)return 'images/Team/IMG_8609.jpeg';if(v>=8192)return 'images/Team/IMG_8610.jpeg';return '';}
    const others=members.filter(id=>id!==tbSelected);if(v===2)return tbImg(tbSelected,'student');if([4,8,16].includes(v))return tbImg(others[[4,8,16].indexOf(v)],'student');if(v===32)return tbNew1(tbSelected);if([64,128,256].includes(v))return tbPortrait(others[[64,128,256].indexOf(v)]);if(v===512)return tbNewImage(tbSelected,0);if(v===1024)return tbNewImage(tbSelected,1)||tbNewImage(tbSelected,0);if(v>=2048)return tbNewImage(tbSelected,2)||tbNewImage(tbSelected,1)||tbNewImage(tbSelected,0);return '';}
  function tbUpdateUndoButton(){const btn=$tb('tbUndoBtn');if(!btn)return;const remaining=Math.max(0,5-tbUndoUsed);btn.disabled=tbUndoHistory.length===0||tbUndoUsed>=5||tbSubmitted;btn.setAttribute('aria-label',`ย้อนกลับ ใช้แล้ว ${tbUndoUsed} จาก 5 ครั้ง`);btn.title=`ย้อนกลับได้อีก ${remaining} ครั้ง`;const count=$tb('tbUndoCount');if(count)count.textContent=remaining?`เหลือ ${remaining} ครั้ง`:'ใช้ครบแล้ว';}
  // Keep the original solo album in sync with the room game.
  // Exactly like updateCollection() in solo mode, record only tile values
  // that have actually appeared on this board. Each value unlocks its
  // matching album image; values not reached remain locked.
  function tbUpdateRoomCollection(){
    if(!tbTeam || !tbSelected || tbIsJoker || !Array.isArray(tbBoard))return;
    const mascotId=tbSelected;
    const old=save.collections[mascotId]||[];
    const unlocked=new Set(Array.isArray(old)?old:[]);
    let changed=false;
    tbBoard.forEach(value=>{
      const tileValue=Number(value)||0;
      if(tileValue>0 && !unlocked.has(tileValue)){
        unlocked.add(tileValue);
        changed=true;
      }
    });
    if(changed){
      save.collections[mascotId]=[...unlocked].sort((a,b)=>Number(a)-Number(b));
      persist();
    }
  }

  function tbDraw(animate=false){
    if(!tbTeam)return;
    tbHighest=Math.max(tbHighest,2,...tbBoard);
    tbUpdateRoomCollection();
    $tb('tbScore').textContent=tbFmt(tbScore);
    $tb('tbBest').textContent=tbFmt(Math.max(personalBest(),tbScore));
    $tb('tbTeamScore').textContent=tbFmt(tbSubmitted?tbTeamScore(tbTeam.id):tbProjectedTeamScore());

    const boardEl=$tb('tbBoard');
    let layer=boardEl.querySelector('.tb-piece-layer');
    if(!layer){
      boardEl.innerHTML=Array.from({length:16},()=>'<div class="tb-tile" aria-hidden="true"></div>').join('')+'<div class="tb-piece-layer"></div>';
      layer=boardEl.querySelector('.tb-piece-layer');
    }

    const gap=parseFloat(getComputedStyle(boardEl).gap)||7;
    const width=layer.clientWidth||boardEl.clientWidth-18;
    const height=layer.clientHeight||Math.max(1,boardEl.clientHeight-18);
    const cellW=(width-gap*3)/4;
    const cellH=(height-gap*3)/4;
    const alive=new Set([...tbTileIds.filter(Boolean).map(String),...tbMergeGhosts.keys()]);
    Array.from(layer.children).forEach(el=>{if(!alive.has(el.dataset.tileId))el.remove();});

    // Keep the board's transition state stable. Toggle no-motion only on a newly
    // inserted piece; changing a parent class on every frame caused Safari repaint flicker.

    tbBoard.forEach((value,index)=>{
      if(!value)return;
      const id=String(tbTileIds[index]||`tile-${index}-${value}`);
      let piece=layer.querySelector(`[data-tile-id="${id}"]`);
      const src=tbTileImage(value);
      const row=Math.floor(index/4),col=index%4;
      const x=col*(cellW+gap),y=row*(cellH+gap);
      if(!piece){
        piece=document.createElement('div');
        piece.className='tb-piece tb-no-motion';
        piece.dataset.tileId=id;
        const img=document.createElement('img');
        img.alt=String(value);img.loading='eager';img.decoding='async';img.draggable=false;
        img.onerror=()=>{img.style.visibility='hidden';};
        if(src){img.src=src;piece.dataset.imageSrc=src;}
        const number=document.createElement('span');number.textContent=String(value);
        piece.append(img,number);
        piece.style.width=`${cellW}px`;piece.style.height=`${cellH}px`;
        piece.style.setProperty('--tb-tile-x',`${x}px`);piece.style.setProperty('--tb-tile-y',`${y}px`);
        layer.appendChild(piece);
        // Commit the initial position before enabling movement transitions.
        void piece.offsetWidth;
        requestAnimationFrame(()=>{if(piece.isConnected)piece.classList.remove('tb-no-motion');});
      }else{
        const number=piece.querySelector('span');if(number&&!animate)number.textContent=String(value);
        const img=piece.querySelector('img');
        if(img&&src&&piece.dataset.imageSrc!==src){
          if(piece.dataset.pendingImageSrc===src&&piece.dataset.pendingImageLoaded==='1'&&!animate){
            img.src=src;img.style.visibility='visible';piece.dataset.imageSrc=src;
            delete piece.dataset.pendingImageSrc;delete piece.dataset.pendingImageLoaded;
          }else if(piece.dataset.pendingImageSrc!==src){
            piece.dataset.pendingImageSrc=src;delete piece.dataset.pendingImageLoaded;
            const preload=new Image();
            preload.onload=()=>{
              const currentIndex=tbTileIds.findIndex(tileId=>String(tileId)===id);
              if(!piece.isConnected||piece.dataset.tileId!==id||currentIndex<0||Number(tbBoard[currentIndex])!==value)return;
              piece.dataset.pendingImageLoaded='1';
              if(!tbAnimating){img.src=src;img.style.visibility='visible';piece.dataset.imageSrc=src;delete piece.dataset.pendingImageSrc;delete piece.dataset.pendingImageLoaded;}
            };
            preload.onerror=()=>{if(piece.dataset.pendingImageSrc===src){delete piece.dataset.pendingImageSrc;delete piece.dataset.pendingImageLoaded;}};
            preload.src=src;
          }
        }
        piece.style.width=`${cellW}px`;piece.style.height=`${cellH}px`;
        piece.style.setProperty('--tb-tile-x',`${x}px`);piece.style.setProperty('--tb-tile-y',`${y}px`);
      }
    });

    // The second tile in a merge is kept until both tiles have slid into the same cell.
    tbMergeGhosts.forEach((target,id)=>{
      const piece=layer.querySelector(`[data-tile-id="${id}"]`);if(!piece)return;
      const row=Math.floor(target/4),col=target%4;
      piece.style.width=`${cellW}px`;piece.style.height=`${cellH}px`;
      piece.style.setProperty('--tb-tile-x',`${col*(cellW+gap)}px`);
      piece.style.setProperty('--tb-tile-y',`${row*(cellH+gap)}px`);
    });

    tbAnimating=!!animate;
    tbUpdateUndoButton();
  }
  function tbAddTile(){const empty=tbBoard.map((v,i)=>v===0?i:-1).filter(i=>i>=0);if(!empty.length)return -1;const index=empty[Math.floor(Math.random()*empty.length)];tbBoard[index]=Math.random()<.9?2:4;tbTileIds[index]=`tb-${tbNextTileId++}`;return index;}
  function tbSlide(line){const a=line.filter(Boolean),out=[];let gain=0,merges=0;for(let i=0;i<a.length;i++){if(a[i]===a[i+1]){out.push(a[i]*2);gain+=a[i]*2;merges++;i++;}else out.push(a[i]);}while(out.length<4)out.push(0);return{out,gain,merges};}
  function tbCanMove(){if(tbBoard.includes(0))return true;for(let r=0;r<4;r++)for(let c=0;c<4;c++){const i=r*4+c;if(c<3&&tbBoard[i]===tbBoard[i+1])return true;if(r<3&&tbBoard[i]===tbBoard[i+4])return true;}return false;}
  function tbWait(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
  function tbClearMoveQueue(){
    tbMoveQueue.length=0;
    if(tbQueueFrame!==null){cancelAnimationFrame(tbQueueFrame);tbQueueFrame=null;}
  }
  function tbProcessMoveQueue(){
    if(tbAnimating||tbQueueFrame!==null)return;
    if(tbScreen!=='game'||tbGameEnded||tbSubmitted||!$tb('teamPage').classList.contains('active')){tbClearMoveQueue();return;}
    if(!tbMoveQueue.length)return;
    const session=tbGameSession;
    tbQueueFrame=requestAnimationFrame(()=>{
      tbQueueFrame=null;
      if(session!==tbGameSession)return;
      const next=tbMoveQueue.shift();
      if(next)requestMove(next);
    });
  }
  function requestMove(direction){
    if(tbScreen!=='game'||tbGameEnded||tbSubmitted||!$tb('teamPage').classList.contains('active'))return;
    if(tbAnimating){if(tbMoveQueue.length<TB_MAX_QUEUE)tbMoveQueue.push(direction);return;}
    performMove(direction);
  }
  async function performMove(dir){
    if(tbAnimating||tbGameEnded||tbSubmitted)return;
    const session=tbGameSession;
    const before=tbBoard.slice(),beforeIds=tbTileIds.slice(),oldScore=tbScore;
    // Same move-planning rules as solo planMove(): compact in movement order,
    // merge each equal pair once, keep the first tile identity as the survivor.
    const next=Array(16).fill(0),nextIds=Array(16).fill(null);
    const movements=[],mergedIds=new Set(),removedIds=new Set(),mergeGhosts=[];
    let gain=0,merges=0;
    const vertical=dir==='up'||dir==='down';
    const reverse=dir==='right'||dir==='down';
    for(let line=0;line<4;line++){
      const source=tbBoard.map((value,index)=>({value,id:tbTileIds[index],row:Math.floor(index/4),col:index%4}))
        .filter(tile=>tile.value&&(vertical?tile.col===line:tile.row===line))
        .sort((a,b)=>{const av=vertical?a.row:a.col,bv=vertical?b.row:b.col;return reverse?bv-av:av-bv;});
      let cursor=0,output=0;
      while(cursor<source.length){
        const first=source[cursor],second=source[cursor+1];
        const position=reverse?3-output:output;
        const row=vertical?position:line,col=vertical?line:position;
        movements.push({id:String(first.id),row,col});
        let value=first.value;
        if(second&&first.value===second.value){
          value*=2;gain+=value;merges++;
          mergedIds.add(String(first.id));removedIds.add(String(second.id));
          movements.push({id:String(second.id),row,col});
          mergeGhosts.push({id:String(second.id),target:row*4+col});
          cursor+=2;
        }else cursor++;
        const destination=row*4+col;
        next[destination]=value;nextIds[destination]=first.id;output++;
      }
    }
    if(next.every((v,i)=>v===tbBoard[i])){
      if(!tbCanMove())await tbFinishGame();
      tbProcessMoveQueue();
      return;
    }

    tbUndoHistory.push({
      board:before,tileIds:beforeIds,score:oldScore,moveCount:tbMoveCount,
      mergeCount:tbMergeCount,highest:tbHighest,hadDouble256:tbHadDouble256,hadDouble512:tbHadDouble512
    });
    if(tbUndoHistory.length>5)tbUndoHistory.shift();
    tbMoveCount++;tbMergeCount+=merges;
    tbBoard=next;tbTileIds=nextIds;
    tbScore+=tbIsJoker?Math.round(gain*tbJokerMultiplier):gain;
    tbMergeGhosts=new Map(mergeGhosts.map(x=>[x.id,x.target]));
    tbAddTile();
    tbHighest=Math.max(tbHighest,...tbBoard);
    tbHadDouble256=tbHadDouble256||tbBoard.filter(v=>v===256).length>=2;
    tbHadDouble512=tbHadDouble512||tbBoard.filter(v=>v===512).length>=2;
    // Mission checks happen during play, not only when the board ends.
    if(!tbIsJoker)tbRecordJokerMission();
    tbDraw(true);
    tbPersistSession();

    const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
    await tbWait(reducedMotion?0:TB_SLIDE_MS);
    if(session!==tbGameSession)return;

    tbMergeGhosts.clear();
    tbAnimating=false;
    tbDraw(false);
    tbPersistSession();

    if(!tbCanMove()){
      await tbFinishGame();
      return;
    }
    tbProcessMoveQueue();
  }
  function undoMove(){
    if(tbAnimating)return;
    if(tbUndoUsed>=5)return tbShowToast('ใช้สิทธิ์ย้อนกลับครบ 5 ครั้งแล้ว');
    if(!tbUndoHistory.length)return tbShowToast('ไม่มีตาที่สามารถย้อนกลับได้');
    tbClearMoveQueue();tbGameSession++;tbMergeGhosts.clear();
    const previous=tbUndoHistory.pop();
    tbBoard=previous.board.slice();
    tbTileIds=(previous.tileIds||Array(16).fill(null)).slice();
    tbScore=Number(previous.score)||0;
    tbMoveCount=Number(previous.moveCount)||0;
    tbMergeCount=Number(previous.mergeCount)||0;
    tbHighest=Number(previous.highest)||Math.max(2,...tbBoard);
    tbHadDouble256=!!previous.hadDouble256;
    tbHadDouble512=!!previous.hadDouble512;
    tbUndoUsed++;
    tbGameEnded=false;
    $tb('tbGameOver').style.display='none';
    tbDraw(false);
    tbPersistSession();
    tbShowToast(`ย้อนกลับแล้ว · เหลือสิทธิ์ ${5-tbUndoUsed} ครั้ง`);
  }
  function restart(){if(tbAnimating)return;if(!confirm('เริ่มเกมใหม่หรือไม่? คะแนนที่เล่นได้แล้วจะยังสะสมให้ห้อง จากนั้นจะเริ่มกระดานใหม่'))return;tbClearMoveQueue();tbGameSession++;tbCommitPartialScore();tbClearSession();start(tbIsJoker,true);}
  // Room score counts each mascot's single highest score only.
  // Replays can improve that mascot's contribution, but can never add another copy.
  function tbAddMascotScore(roomId,mascotId,score){
    const value=Math.floor(Number(score)||0);
    const allowed=tbRoomScoreMascots(roomId);
    if(!allowed.includes(mascotId)||!Number.isSafeInteger(value)||value<=0||value>100000000)return false;
    tbState.teamMascotScores ||= {};
    tbState.teamMascotScores[roomId] ||= {};
    const oldBest=Math.max(0,Number(tbState.teamMascotScores[roomId][mascotId])||0);
    if(value<=oldBest)return false;
    tbState.teamMascotScores[roomId][mascotId]=value;
    tbState.teamScores ||= {};
    tbState.teamScores[roomId]=tbRoomScoreMascots(roomId).reduce(
      (sum,id)=>sum+Math.max(0,Number(tbState.teamMascotScores[roomId][id])||0),0
    );
    return true;
  }
  function tbCommitPartialScore(){
    if(!tbTeam||tbSubmitted)return false;
    const mascotId=tbIsJoker?'lookkhunnoo':tbSelected;
    if(!mascotId||tbScore<=0){
      tbPersistSession();
      return false;
    }

    const roomId=tbTeam.id;
    const mascotImproved=tbAddMascotScore(roomId,mascotId,tbScore);
    const playerId=tbPlayerId();
    const avatar=save?.avatarMascot||'polcasan';
    tbState.mvp ||= {};
    tbState.mvp[roomId] ||= {};
    const old=tbState.mvp[roomId][playerId]||null;
    const oldBest=Math.max(0,Number(old?.best)||0);
    const playerImproved=tbScore>oldBest;

    if(!old){
      tbState.mvp[roomId][playerId]={
        playerId,
        name:tbPlayerName(),
        best:tbScore,
        games:1,
        mascotId,
        avatarMascot:avatar
      };
    }else{
      old.name=tbPlayerName();
      old.avatarMascot=avatar;
      old.games=Math.max(1,Number(old.games)||0);
      if(playerImproved){
        old.best=tbScore;
        old.mascotId=mascotId;
      }
    }

    const personalKey=tbPersonalBestKey();
    tbState.personalBest[personalKey]=Math.max(
      Number(tbState.personalBest[personalKey])||0,
      tbScore
    );
    tbCreditedScore=tbScore;

    const improved=mascotImproved||playerImproved;
    tbSave();
    tbRenderSelectRanking();
    if(tbScreen==='detail')tbRenderDetail();
    if(tbScreen==='playerRanking')tbRenderPlayerRanking();

    if(improved)void tbSyncCloudRoomState(true);
    tbPersistSession();
    return improved;
  }
  function tbRoomRank(roomId){
    const sorted=TB_CFG.teams.slice().sort((a,b)=>tbTeamScore(b.id)-tbTeamScore(a.id));
    return sorted.findIndex(r=>r.id===roomId)+1;
  }
  function tbMascotRoomRank(roomId,mascotId){
    const room=TB_CFG.teams.find(r=>r.id===roomId);if(!room||!mascotId)return '—';
    const ids=[...room.members,'lookkhunnoo'];
    const scores=tbState.teamMascotScores?.[roomId]||{};
    if(!ids.some(id=>Number(scores[id]||0)>0))return '—';
    ids.sort((a,b)=>Number(scores[b]||0)-Number(scores[a]||0));
    return ids.indexOf(mascotId)+1;
  }
  function tbGrandmaRoomRank(roomId,playerId){
    const rows=tbMvpRows(roomId);
    const index=rows.findIndex(r=>r.playerId===playerId);
    return index<0?'—':index+1;
  }
  function tbBuildRoomReport(data){
    const room=tbTeam;
    return {
      roomId:room.id,roomName:room.name,
      playerId:data.playerId,playerName:data.playerName,
      profileAvatar:data.profileAvatar,playedMascot:data.playedMascot,
      score:data.score,highest:data.highest,
      roomRank:tbRoomRank(room.id),
      mascotRank:tbMascotRoomRank(room.id,data.playedMascot),
      grandmaRank:tbGrandmaRoomRank(room.id,data.playerId),
      roomCover:TB_CFG.gameCovers[room.id]||TB_CFG.teamCovers[room.id],
      date:Date.now()
    };
  }
  function tbCommitScore(){
    if(tbSubmitted||tbScore<=0)return null;
    const pid=tbPlayerId(),oldTop=tbMvpRows(tbTeam.id)[0],old=tbState.mvp[tbTeam.id]?.[pid];
    const oldBest=Number(old?.best||0);
    const playedMascot=tbIsJoker?'lookkhunnoo':tbSelected;
    const profileAvatar=save?.avatarMascot||'polcasan';
    tbAddMascotScore(tbTeam.id,playedMascot,tbScore);
    tbCreditedScore=tbScore;
    tbSubmitted=true;
    tbState.mvp[tbTeam.id] ||= {};
    if(!old){
      tbState.mvp[tbTeam.id][pid]={playerId:pid,name:tbPlayerName(),best:tbScore,games:1,mascotId:playedMascot,avatarMascot:profileAvatar};
    }else{
      old.games=(old.games||1)+1;old.name=tbPlayerName();old.avatarMascot=profileAvatar;
      if(tbScore>Number(old.best||0)){old.best=tbScore;old.mascotId=playedMascot;}
    }
    const key=tbPersonalBestKey();
    tbState.personalBest[key]=Math.max(Number(tbState.personalBest[key]||0),tbScore);
    const daily=tbEnsureDaily(tbTeam.id);
    daily.games=(daily.games||0)+1;daily.score=(daily.score||0)+tbScore;
    daily.maxTile=Math.max(daily.maxTile||0,tbHighest||0);
    const missionCompleted=tbRecordJokerMission();
    tbClearSession();
    tbSave();
    tbRenderSelectRanking();
    tbRenderDetail();
    const newTop=tbMvpRows(tbTeam.id)[0];
    const wonMvp=!!(newTop&&newTop.playerId===pid&&tbScore>oldBest);
    const report=tbBuildRoomReport({playerId:pid,playerName:tbPlayerName(),profileAvatar,playedMascot,score:tbScore,highest:tbHighest});
    tbLastRoomReport=report;
    return {report,wonMvp,missionCompleted,previousMvp:oldTop?.playerId||null,previousBest:oldBest};
  }
  async function tbFinishGame(){
    if(tbFinishHandled||tbSubmitted)return;
    tbFinishHandled=true;tbGameEnded=true;tbClearMoveQueue();
    const result=tbCommitScore();
    const synced=await tbSyncCloudRoomState(true);
    if(!synced)tbShowToast('บันทึกคะแนนไว้ในเครื่องแล้ว · จะซิงก์เมื่อออนไลน์');
    const report=tbBuildRoomReport({
      playerId:tbPlayerId(),playerName:tbPlayerName(),profileAvatar:save?.avatarMascot||'polcasan',
      playedMascot:tbIsJoker?'lookkhunnoo':tbSelected,score:tbScore,highest:tbHighest
    });
    tbLastRoomReport=report;
    const newTop=tbMvpRows(tbTeam.id)[0];
    const wonMvp=!!(newTop&&newTop.playerId===tbPlayerId()&&tbScore>Number(result?.previousBest||0));
    $tb('tbGameOver').style.display='none';
    await tbOpenRoomReport(report,{wonMvp});
  }
  function backToTeam(){
    if(tbAnimating){tbShowToast('กำลังเลื่อนภาพ รอสักครู่นะคะ');return;}
    if(tbGameEnded){if(tbRoomReportView){tbShowScreen('game');return;}tbFinishGame();return;}
    tbCommitPartialScore();tbClearMoveQueue();tbGameSession++;tbShowScreen('detail');
  }
  function openPlayerRanking(){if(!tbTeam)return;tbPlayerRankingReturn='game';tbShowScreen('playerRanking');}
  function tbRenderPlayerRanking(){
    if(!tbTeam)return;
    $tb('tbPlayerRankingTitle').textContent=tbTeam.name;
    const rows=tbMvpRows(tbTeam.id);
    if(!tbSubmitted&&tbScore>0){
      const current=rows.find(r=>r.playerId===tbPlayerId());
      const avatarMascot=save?.avatarMascot||'polcasan';
      if(current){
        current.best=Math.max(Number(current.best)||0,tbScore);
        current.name=tbPlayerName();
        current.mascotId=tbIsJoker?'lookkhunnoo':tbSelected;
        current.avatarMascot=avatarMascot;
      }else{
        rows.push({playerId:tbPlayerId(),name:tbPlayerName(),best:tbScore,mascotId:tbIsJoker?'lookkhunnoo':tbSelected,avatarMascot,live:true});
      }
    }
    rows.sort((a,b)=>(Number(b.best)||0)-(Number(a.best)||0));
    if(!rows.length){
      $tb('tbPlayerRanking').innerHTML='<div class="tb-empty">ยังไม่มีคะแนนผู้เล่นในห้องนี้</div>';
      return;
    }
    $tb('tbPlayerRanking').innerHTML=rows.map((r,i)=>{
      const avatar=tbPlayerAvatarPath(r);
      return `<div class="tb-player-row ${i===0?'first':''}"><div class="tb-player-rank ${i===0?'is-mvp':''}">${i===0?'<span class="tb-rank-mvp-star">✦</span>':i+1}</div><img class="tb-player-avatar" src="${avatar}" alt="รูปโปรไฟล์ผู้เล่น" onerror="this.style.visibility='hidden'"><div class="tb-player-info"><b>${tbEsc(r.name||'ผู้เล่น')}</b><small>หลานที่เล่น: ${tbEsc(tbName(r.mascotId||tbTeam.members[0]))}</small>${i===0?'<div class="tb-mvp-tag">MVP</div>':''}</div><div class="tb-player-score-wrap"><small>คะแนน</small><strong>${tbFmt(r.best)}</strong></div></div>`;
    }).join('');
  }
  function backToGame(){if(tbPlayerRankingReturn==='mainRanking'){showPage('ranking');if(typeof setRankingMode==='function')setRankingMode('team');return;}if(tbPlayerRankingReturn==='ranking'){tbShowScreen('ranking');return;}tbShowScreen('game');tbDraw();}
  function tbRenderRanking(){
    const sorted=TB_CFG.teams.slice().sort((a,b)=>tbTeamScore(b.id)-tbTeamScore(a.id));
    $tb('tbTopTeam').innerHTML=tbPodiumHTML(sorted,'players');
    $tb('tbRankingList').innerHTML='';
    $tb('tbRankUpdated').textContent='อัปเดต '+new Date().toLocaleTimeString('th-TH');
  }
  function openRanking(){tbShowScreen('ranking');}
  let tbPlayerRankingReturn='game';
  function openTeamPlayers(id){tbTeam=TB_CFG.teams.find(t=>t.id===id)||tbTeam;tbPlayerRankingReturn='ranking';if(tbTeam)tbShowScreen('playerRanking');}
  function openMainTeamPlayers(id){tbTeam=TB_CFG.teams.find(t=>t.id===id)||tbTeam;tbPlayerRankingReturn='mainRanking';if(tbTeam){showPage('team');tbShowScreen('playerRanking');}}
  function openMainRankingGate(){showPage('ranking');if(typeof setRankingMode==='function')setRankingMode('team');}
  function renderMainRanking(targetId,skipCloudSync=false){
    const host=document.getElementById(targetId);if(!host)return;
    if(!skipCloudSync)void syncAllCloudData(true);
    const sorted=TB_CFG.teams.slice().sort((a,b)=>tbTeamScore(b.id)-tbTeamScore(a.id));
    if(!sorted.length){
      host.innerHTML='<div class="empty-state">ยังไม่มีอันดับห้อง</div>';
      return;
    }
    // Use the exact same row structure/classes as the solo leaderboard:
    // rank number, circular image, name/subtitle, and score on the right.
    host.innerHTML=sorted.map((room,index)=>{
      const score=tbTeamScore(room.id);
      const cover=TB_CFG.gameCovers[room.id]||TB_CFG.teamCovers[room.id]||'';
      const name=tbEsc(room.name);
      return `<button type="button" class="ranking-row room-ranking-row ${index===0?'top':''}" onclick="TeamBattle.openMainTeamPlayers('${room.id}')">
        <div class="rank-number">${index+1}</div>
        <div class="rank-avatar">
          <div class="photo room-rank-photo">
            <div class="photo-fallback">${index+1}</div>
            <img src="${cover}" alt="${name}" loading="lazy" draggable="false" onerror="this.style.opacity='.15'">
          </div>
        </div>
        <div class="rank-info">
          <div class="rank-name">${name}</div>
          <div class="rank-mascot">คะแนนสะสมของห้อง</div>
        </div>
        <div class="rank-score">${tbFmt(score)}</div>
      </button>`;
    }).join('');
  }
  function tbUpdateClock(){
    const ms=Math.max(0,tbEndAt-Date.now());
    const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
    $tb('tbDays').textContent=String(d).padStart(2,'0');
    $tb('tbHours').textContent=String(h).padStart(2,'0');
    $tb('tbMinutes').textContent=String(m).padStart(2,'0');
    $tb('tbSeconds').textContent=String(s).padStart(2,'0');
    $tb('tbEndDate').textContent=new Date(tbEndAt).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'});
  }
  function animateButton(id){return; /* Room Battle controls intentionally do not blink or animate on press. */}
  let tbPointerStart=null;
  function tbHandleSwipe(e,threshold){
    if(!tbPointerStart||tbPointerStart.id!==e.pointerId||tbPointerStart.fired)return;
    const dx=e.clientX-tbPointerStart.x,dy=e.clientY-tbPointerStart.y;
    if(Math.max(Math.abs(dx),Math.abs(dy))<threshold)return;
    tbPointerStart.fired=true;
    requestMove(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
  }
  function tbOnPointerDown(e){
    if(!e.isPrimary)return;
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(tbScreen!=='game'||tbGameEnded||tbSubmitted||$tb('tbRoomReportModal').classList.contains('open')||$tb('tbMvpCelebrate').classList.contains('open'))return;
    tbPointerStart={id:e.pointerId,x:e.clientX,y:e.clientY,fired:false};
    try{$tb('tbBoard').setPointerCapture(e.pointerId);}catch(_){}
  }
  function tbOnPointerMove(e){tbHandleSwipe(e,23);}
  function tbOnPointerUp(e){tbHandleSwipe(e,16);if(tbPointerStart?.id===e.pointerId)tbPointerStart=null;}
  function tbOnPointerCancel(){tbPointerStart=null;}
  const tbBoardInput=$tb('tbBoard');
  tbBoardInput.addEventListener('pointerdown',tbOnPointerDown,{passive:true});
  tbBoardInput.addEventListener('pointermove',tbOnPointerMove,{passive:true});
  tbBoardInput.addEventListener('pointerup',tbOnPointerUp,{passive:true});
  tbBoardInput.addEventListener('pointercancel',tbOnPointerCancel,{passive:true});
  tbBoardInput.addEventListener('lostpointercapture',tbOnPointerCancel,{passive:true});
  window.addEventListener('keydown',e=>{
    if(tbScreen!=='game'||!$tb('teamPage').classList.contains('active')||$tb('tbRoomReportModal').classList.contains('open')||e.target?.matches('input,textarea,select'))return;
    const map={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
    if(map[e.key]){e.preventDefault();if(e.repeat&&tbAnimating)return;requestMove(map[e.key]);}
  });
  tbRenderSelectRanking();
  setInterval(tbUpdateClock,1000);setInterval(()=>{if(!$tb('teamPage').classList.contains('active'))return;if(tbScreen==='detail')tbRenderDailyMissions();if(tbScreen==='ranking')tbRenderRanking();if(tbScreen==='select')tbRenderSelectRanking();},300000);
  // Room data is refreshed by the shared syncAllCloudData() scheduler.
  window.addEventListener('storage',e=>{if(e.key===TB_STORAGE_KEY){try{tbState=JSON.parse(e.newValue||'{}')||{};}catch(_){tbState={};}tbState.teamScores||={};tbState.teamMascotScores||={};tbState.mvp||={};tbState.missions||={};tbState.personalBest||={};tbState.dailyMissions||={};tbState.jokerPlayDaily||={};tbState.jokerDaily||={};if(!$tb('teamPage').classList.contains('active'))return;if(tbScreen==='select')tbRenderTeams();tbRenderSelectRanking();if(tbScreen==='detail')tbRenderDetail();if(tbScreen==='ranking')tbRenderRanking();if(tbScreen==='playerRanking')tbRenderPlayerRanking();}});

  function tbLoadImage(src){
    return new Promise(resolve=>{
      if(!src){resolve(null);return;}
      const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src;
    });
  }
  function tbRoundRect(c,x,y,w,h,r,fill,stroke){
    const rr=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+rr,y);c.arcTo(x+w,y,x+w,y+h,rr);c.arcTo(x+w,y+h,x,y+h,rr);c.arcTo(x,y+h,x,y,rr);c.arcTo(x,y,x+w,y,rr);c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke();}
  }
  function tbDrawCover(c,img,x,y,w,h,r){
    if(!img)return;const scale=Math.max(w/img.width,h/img.height),sw=w/scale,sh=h/scale,sx=(img.width-sw)/2,sy=(img.height-sh)/2;
    c.save();tbRoundRect(c,x,y,w,h,r,null,null);c.clip();c.drawImage(img,sx,sy,sw,sh,x,y,w,h);c.restore();
  }
  async function tbMakeRoomReportCanvas(data){
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1500;
    const c=canvas.getContext('2d');if(!c)throw Error('canvas unavailable');
    await document.fonts?.ready;
    const mascot=tbMascot(data.playedMascot),accent=mascot?.color||'#91bce5',ink='#263b51';
    const [roomImg,profileImg,mascotImg]=await Promise.all([
      tbLoadImage(data.roomCover),
      tbLoadImage(imagePath(data.profileAvatar||'polcasan','profile')),
      tbLoadImage(tbPortrait(data.playedMascot))
    ]);
    const font='Srinakharinwirot, sans-serif';
    const rr=(x,y,w,h,r,fill,stroke=null,lw=2)=>{
      c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
      if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
    };
    const txt=(value,x,y,size,color=ink,weight=700,align='center',max=900)=>{
      c.save();c.font=`${weight} ${size}px ${font}`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
      c.fillText(String(value??''),x,y,max);c.restore();
    };
    const shadow=(blur=18,alpha=.10)=>{c.shadowColor=`rgba(35,55,78,${alpha})`;c.shadowBlur=blur;c.shadowOffsetY=7;};
    const noShadow=()=>{c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;};
    const pill=(x,y,w,h,label,bg,fg='#fff')=>{rr(x,y,w,h,h/2,bg);txt(label,x+w/2,y+h/2,20,fg,800,'center',w-22);};
    const rankCard=(x,y,w,title,rank,sub,accentColor)=>{
      shadow(14,.07);rr(x,y,w,190,25,'#ffffff','#e6edf4',2);noShadow();
      rr(x+20,y+20,8,150,4,accentColor);
      txt(title,x+w/2+8,y+48,26,'#71849b',800,'center',w-55);
      txt(rank==='—'?'—':`#${rank}`,x+w/2+8,y+108,68,accentColor,900,'center',w-50);
      txt(sub,x+w/2+8,y+158,19,'#9aa8b8',600,'center',w-45);
    };

    // Soft, polished report background and decorative accents.
    const bg=c.createLinearGradient(0,0,1080,1500);bg.addColorStop(0,'#f5f9ff');bg.addColorStop(.52,'#fffdf9');bg.addColorStop(1,'#f7f2fb');
    c.fillStyle=bg;c.fillRect(0,0,1080,1500);
    c.globalAlpha=.22;c.fillStyle=accent;
    c.beginPath();c.arc(80,115,115,0,Math.PI*2);c.fill();c.beginPath();c.arc(1010,1380,150,0,Math.PI*2);c.fill();c.globalAlpha=1;
    shadow(24,.10);rr(28,26,1024,1448,38,'#ffffff','#e7edf4',3);noShadow();
    rr(28,26,1024,15,8,accent);

    // Brand heading.
    pill(365,62,350,42,'MY LITTLE GRANDKID 2048','#edf3fa','#627891');
    txt('ใบเกรดการแข่งขันประจำห้อง',540,137,48,ink,900,'center',930);
    txt('ROOM BATTLE  •  PERSONAL RESULT',540,181,22,'#8b9bb0',700,'center',900);

    // Room cover hero banner.
    shadow(18,.13);rr(70,220,940,300,30,'#dce5ef');noShadow();
    if(roomImg)tbDrawCover(c,roomImg,78,228,924,284,25);
    else {const fallback=c.createLinearGradient(78,228,1002,512);fallback.addColorStop(0,accent);fallback.addColorStop(1,'#7187a7');rr(78,228,924,284,25,fallback);}
    const overlay=c.createLinearGradient(0,360,0,512);overlay.addColorStop(0,'rgba(15,29,48,0)');overlay.addColorStop(1,'rgba(15,29,48,.72)');
    c.save();c.beginPath();c.roundRect(78,228,924,284,25);c.clip();c.fillStyle=overlay;c.fillRect(78,340,924,172);c.restore();
    pill(108,253,188,40,'ROOM PROFILE','rgba(255,255,255,.92)',ink);
    txt(data.roomName,540,458,48,'#ffffff',900,'center',850);
    txt('การแข่งขันสะสมคะแนน',540,492,21,'rgba(255,255,255,.88)',700,'center',850);

    // Player and selected grandkid.
    shadow(13,.07);rr(70,552,455,190,26,'#ffffff','#e7edf4',2);rr(555,552,455,190,26,'#ffffff','#e7edf4',2);noShadow();
    c.fillStyle=accent;c.globalAlpha=.13;rr(88,570,150,154,22,accent);c.globalAlpha=1;
    c.fillStyle='#edf2f8';rr(573,570,150,154,22,'#edf2f8');
    if(profileImg)tbDrawCover(c,profileImg,96,578,134,138,20);
    if(mascotImg)tbDrawCover(c,mascotImg,581,578,134,138,20);
    txt('ผู้เล่น / คุณยาย',258,605,22,'#8a9bb0',700,'left',245);
    txt(data.playerName||'ผู้เล่น',258,651,34,ink,900,'left',245);
    pill(258,681,150,34,'PLAYER','#edf3fa','#71849b');
    txt('หลานที่เลือกเล่น',743,605,22,'#8a9bb0',700,'left',245);
    txt(tbName(data.playedMascot),743,651,34,ink,900,'left',245);
    pill(743,681,150,34,'YOUR GRANDKID','#edf3fa','#71849b');

    // Prominent score panel.
    const scoreGrad=c.createLinearGradient(70,770,1010,960);scoreGrad.addColorStop(0,accent);scoreGrad.addColorStop(1,'#e8eef7');
    shadow(18,.10);rr(70,770,940,205,30,scoreGrad);noShadow();
    c.globalAlpha=.17;c.fillStyle='#ffffff';c.beginPath();c.arc(930,815,90,0,Math.PI*2);c.fill();c.beginPath();c.arc(135,940,65,0,Math.PI*2);c.fill();c.globalAlpha=1;
    txt('คะแนนที่ทำได้',540,814,27,'rgba(38,59,81,.82)',800,'center',850);
    txt(tbFmt(data.score),540,891,88,ink,900,'center',850);
    pill(410,925,260,36,`ไทล์สูงสุด  ${tbFmt(data.highest||2)}`,'rgba(255,255,255,.84)',ink);

    // Two main rankings.
    rankCard(70,1010,455,'อันดับห้องเรียน',data.roomRank,'จากทั้งหมด 8 ห้อง',accent);
    rankCard(555,1010,455,'อันดับหลานในห้อง',data.mascotRank,'คะแนนสะสมของหลาน',accent);

    // Grandma rank stamp and date footer.
    c.save();c.translate(825,1328);c.rotate(-.12);
    c.strokeStyle='#b84b55';c.lineWidth=9;c.beginPath();c.arc(0,0,112,0,Math.PI*2);c.stroke();
    c.lineWidth=3;c.beginPath();c.arc(0,0,98,0,Math.PI*2);c.stroke();
    c.fillStyle='#b84b55';c.textAlign='center';c.textBaseline='middle';
    c.font=`900 19px ${font}`;c.fillText('CLASSROOM STAMP',0,-52);
    c.font=`900 22px ${font}`;c.fillText('อันดับคุณยายในห้องเรียนหลาน',0,-12,175);
    c.font=`900 48px ${font}`;c.fillText(data.grandmaRank==='—'?'—':`#${data.grandmaRank}`,0,43);
    c.restore();
    rr(88,1260,485,130,22,'#f6f8fb','#e8edf3',2);
    txt('ผลการแข่งขันของคุณ',330,1302,24,'#71849b',800,'center',420);
    txt(new Date(data.date||Date.now()).toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'}),330,1347,29,ink,800,'center',430);
    txt('MY LITTLE GRANDKID 2048',540,1440,21,'#91a0b2',800,'center',850);
    txt('mascot2048.pages.dev',540,1464,17,'#aab5c2',600,'center',850);
    return canvas;
  }
  async function tbOpenRoomReport(data=tbLastRoomReport,options={}){
    if(!data)return;
    const modal=$tb('tbRoomReportModal'),preview=$tb('tbRoomReportPreview'),loading=$tb('tbRoomReportLoading'),share=$tb('tbShareRoomReportBtn');
    const congrats=$tb('tbRoomReportCongrats');
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');preview.replaceChildren();loading.hidden=false;share.disabled=true;$tb('tbRoomReportStatus').textContent='';
    congrats.hidden=!options.wonMvp;
    if(options.wonMvp)congrats.textContent=`ยินดีด้วย ${data.playerName||'คุณยาย'}! คว้า MVP ประจำ${data.roomName}แล้ว`;
    try{
      const canvas=await tbMakeRoomReportCanvas(data);
      if(!$tb('tbRoomReportModal').classList.contains('open'))return;
      preview.append(canvas);loading.hidden=true;
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      tbRoomReportView={canvas,blob,data};share.disabled=!blob;
      if(options.wonMvp)tbRunFireworks('tbReportFireworksCanvas','tbRoomReportModal');
    }catch(e){loading.textContent='ไม่สามารถสร้างใบเกรดได้ กรุณาลองอีกครั้ง';}
  }
  function tbCloseRoomReport(){
    const modal=$tb('tbRoomReportModal');modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
    cancelAnimationFrame(tbFireworksFrame);tbRoomReportView=null;
  }
  function tbPlayAgainFromReport(){
    const joker=tbIsJoker;tbCloseRoomReport();tbFinishHandled=false;start(joker,true);
  }
  function tbBackToRoomFromReport(){
    tbCloseRoomReport();tbClearMoveQueue();tbGameSession++;tbShowScreen('detail');
  }
  async function tbShareRoomReport(){
    const blob=tbRoomReportView?.blob;if(!blob)return;
    const file=new File([blob],'room-battle-report.png',{type:'image/png'});
    try{
      if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'My Little Grandkid 2048 · Room Report'});return;}
    }catch(e){if(e.name==='AbortError')return;}
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function tbRunFireworks(canvasId='tbFireworksCanvas',modalId='tbMvpCelebrate'){
    const canvas=$tb(canvasId);if(!canvas||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    cancelAnimationFrame(tbFireworksFrame);
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=w*dpr;canvas.height=h*dpr;const c=canvas.getContext('2d');if(!c)return;c.scale(dpr,dpr);
    const colors=['#f2c96f','#93c8ed','#e8a3bd','#b4a1e8','#ffffff','#a8d6b2'];
    const particles=[];
    for(const center of [{x:w*.2,y:h*.24},{x:w*.8,y:h*.2},{x:w*.5,y:h*.12},{x:w*.32,y:h*.4},{x:w*.7,y:h*.42}]){
      for(let i=0;i<34;i++){const a=Math.PI*2*i/34+Math.random()*.08,speed=1.2+Math.random()*3.1;particles.push({x:center.x,y:center.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*25,max:80,r:1.5+Math.random()*2.2,color:colors[Math.floor(Math.random()*colors.length)]});}
    }
    let frame=0;
    function draw(){
      c.clearRect(0,0,w,h);
      for(const p of particles){if(p.life<=0)continue;p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.992;p.life--;c.globalAlpha=Math.max(0,p.life/p.max);c.fillStyle=p.color;c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill();}
      c.globalAlpha=1;frame++;
      if(frame<82&&$tb(modalId).classList.contains('open'))tbFireworksFrame=requestAnimationFrame(draw);
      else c.clearRect(0,0,w,h);
    }
    tbFireworksFrame=requestAnimationFrame(draw);
  }
  function tbShowMvpCelebration(data){
    const modal=$tb('tbMvpCelebrate');
    $tb('tbMvpCelebrateTitle').textContent=`ยินดีด้วย ${data.playerName}!`;
    $tb('tbMvpCelebrateText').textContent=`คุณคว้า MVP ประจำ${data.roomName}แล้ว`;
    $tb('tbMvpCelebrateScore').textContent=`คะแนนสูงสุด ${tbFmt(data.score)} คะแนน`;
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');tbRunFireworks('tbFireworksCanvas','tbMvpCelebrate');
  }
  function tbCloseMvpCelebration(){
    const modal=$tb('tbMvpCelebrate');modal.classList.remove('open');modal.setAttribute('aria-hidden','true');cancelAnimationFrame(tbFireworksFrame);
  }
  function tbOpenRoomReportFromMvp(){tbCloseMvpCelebration();tbOpenRoomReport();}
  window.TeamBattle={openGate,openMainRankingGate,closeGate,openRoomReport:tbOpenRoomReport,closeRoomReport:tbCloseRoomReport,shareRoomReport:tbShareRoomReport,playAgainFromReport:tbPlayAgainFromReport,backToRoomFromReport:tbBackToRoomFromReport,openRoomReportFromMvp:tbOpenRoomReportFromMvp,closeMvpCelebration:tbCloseMvpCelebration,checkCode,close,show:tbShowScreen,choose,pick,start,undoMove,restart,backToTeam,openPlayerRanking,openTeamPlayers,openMainTeamPlayers,backToGame,renderRanking:tbRenderRanking,renderMainRanking,animateButton,openRanking,syncCloudRoomState:tbSyncCloudRoomState};
})();
</script>


<style id="room-battle-v14-final-cascade">
/* Match solo game's exact slide duration and easing after all legacy style blocks. */
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece{transition:transform 110ms cubic-bezier(.2,.65,.3,1)!important;will-change:transform!important;backface-visibility:hidden!important;-webkit-backface-visibility:hidden!important;transform:translate3d(var(--tb-tile-x,0px),var(--tb-tile-y,0px),0)!important}
#teamPage #tbGameScreen #tbBoard.tb-no-motion>.tb-piece-layer>.tb-piece,
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece.tb-no-motion{transition:none!important}
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece img,
#teamPage #tbGameScreen #tbBoard>.tb-piece-layer>.tb-piece span{transition:none!important;animation:none!important;opacity:1!important;filter:none!important}
</style>


</body>
</html>
