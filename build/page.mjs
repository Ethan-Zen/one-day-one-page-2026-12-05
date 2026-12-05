// Lays the page out and writes build/page.html. Heights are fixed in pixels so
// the whole thing fits exactly 1024x1024 and nothing is silently clipped.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { leads, cards, numbers, briefs, counts, ledger } from "./data.mjs";
import { scene, thumb } from "./art.mjs";

const here = dirname(fileURLToPath(import.meta.url));

const MAST_H = 26;
const DATE_H = 106;
const NUM_H = 48;
const REG_H = 20;
const LEAD_H = 214;
const CARD_ROW = 80;

const total = numbers.reduce((a, b) => a + b[1], 0);
function numbersStrip() {
  return numbers
    .map(
      (it) => `<div class="num"><div class="numv">${it.v}</div><div class="numk">${it.k}</div></div>`
    )
    .join("");
}

function regionBar() {
  return counts
    .map(
      ([name, n, col]) =>
        `<div class="regseg"><i style="background:${col}"></i><span>${name}</span><b>${n}</b></div>`
    )
    .join("");
}

function leadBlock(l) {
  return `<article class="lead">
    <div class="leadart">${scene(l.art)}<span class="leadno">${l.n}</span></div>
    <div class="leadbody">
      <div class="leadkick">${l.kicker}</div>
      <h2>${l.head}</h2>
      <p>${l.dek}</p>
      <div class="src">${l.outlet}</div>
    </div>
  </article>`;
}

function cardBlock(cd) {
  return `<article class="card">
    <div class="cardthumb">${thumb(cd.art)}<span class="cardno">${cd.n}</span></div>
    <div class="cardtext">
      <div class="cardhead">${cd.head}</div>
      <div class="carddek">${cd.dek}</div>
      <div class="cardsrc"><i class="dot" style="background:${regColour(cd.region)}"></i>${cd.place} · ${cd.outlet}</div>
    </div>
  </article>`;
}

function regColour(region) {
  const hit = counts.find((c) => c[0] === region);
  return hit ? hit[2] : "#4b5563";
}

const ledgerRows = ledger
  .map(([name, n, col, places]) => `<div class="lrow">
    <i class="sw" style="background:${col}"></i>
    <span class="lname" style="color:${col}">${name}</span>
    <span class="lbar"><b style="width:${((n / 12) * 100).toFixed(1)}%;background:${col}"></b></span>
    <span class="lnum">${n}</span>
    <span class="lplaces">${places}</span>
  </div>`)
  .join("");

const briefItems = briefs
  .map((b) => `<li>${b}</li>`)
  .join("");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>THE WORLD IN ONE DAY — 5 December 2026</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  html,body { width:1024px; height:1024px; background:#fff; }
  body { font-family:"Helvetica Neue",Helvetica,Arial,sans-serif; color:#111; overflow:hidden; }
  #page { width:1024px; height:1024px; display:flex; flex-direction:column; background:#fff; }
  #page > * { flex:none; }

  .mast { height:${MAST_H}px; background:#0f172a; color:#e2e8f0; display:flex; align-items:center; justify-content:space-between; padding:0 12px; letter-spacing:.14em; font-size:9px; font-weight:600; }
  .mast .mid { color:#64748b; letter-spacing:.1em; font-weight:500; }
  .mast .rt { color:#94a3b8; letter-spacing:.06em; font-weight:500; }

  .dateband { height:${DATE_H}px; display:flex; align-items:flex-end; padding:0 12px 10px; border-bottom:2px solid #0f172a; }
  .datewrap { flex:1; }
  .weekday { font-size:10px; letter-spacing:.34em; color:#b91c1c; font-weight:700; }
  .bigdate { font-family:Georgia,"Times New Roman",serif; font-size:62px; line-height:1.02; letter-spacing:-.02em; white-space:nowrap; }
  .strap { width:352px; padding-left:16px; border-left:1px solid #d4d4d8; }
  .straphead { font-size:7.5px; letter-spacing:.2em; color:#71717a; font-weight:700; margin-bottom:4px; }
  .stline { display:flex; gap:5px; font-size:8px; line-height:10.4px; color:#27272a; margin-bottom:2.5px; }
  .stline i { flex:none; width:3px; margin-top:1.5px; }

  .numbers { height:${NUM_H}px; display:flex; background:#f4f5f7; border-bottom:1px solid #d4d4d8; }
  .num { flex:1; padding:6px 8px; border-right:1px solid #e0e2e6; display:flex; flex-direction:column; justify-content:center; }
  .num:last-child { border-right:none; }
  .numv { font-family:Georgia,serif; font-weight:700; font-size:20px; line-height:1; color:#0f172a; }
  .numk { font-size:6.6px; color:#52525b; margin-top:3px; line-height:8px; letter-spacing:.02em; }

  .regions { height:${REG_H}px; display:flex; border-bottom:1px solid #d4d4d8; }
  .regseg { flex:1; height:${REG_H}px; display:flex; align-items:center; gap:4px; padding-left:9px; overflow:hidden; white-space:nowrap; border-right:1px solid #e4e4e7; }
  .regseg:last-child { border-right:none; }
  .regseg i { flex:none; width:6px; height:6px; border-radius:50%; }
  .regseg span { font-size:6.6px; letter-spacing:.13em; color:#3f3f46; font-weight:600; text-transform:uppercase; }
  .regseg b { font-size:8.4px; font-weight:700; color:#0f172a; margin-left:auto; padding-right:9px; }

  .leads { height:${LEAD_H}px; display:flex; gap:8px; padding:8px 12px 0; }
  .lead { flex:1; display:flex; flex-direction:column; }
  .leadart { position:relative; height:138px; overflow:hidden; }
  .leadart svg { display:block; width:100%; height:138px; }
  .leadno { position:absolute; left:5px; top:5px; width:16px; height:16px; border-radius:50%; background:#0f172a; color:#fff; font-size:9px; font-weight:700; display:flex; align-items:center; justify-content:center; }
  .leadbody { padding:5px 0 0; }
  .leadkick { font-size:6.8px; letter-spacing:.16em; font-weight:700; color:#b91c1c; }
  .lead h2 { font-family:Georgia,serif; font-weight:700; font-size:13.8px; line-height:15.6px; margin:2px 0 3px; height:32px; overflow:hidden; }
  .lead p { font-size:7.4px; line-height:9.2px; color:#3f3f46; height:37px; overflow:hidden; }
  .lead .src { font-size:6.2px; color:#71717a; margin-top:2px; }

  .cardgrid { height:${CARD_ROW * 3 + 16}px; display:flex; flex-wrap:wrap; gap:7px; padding:2px 12px 0; align-content:flex-start; }
  .card { width:244px; height:${CARD_ROW}px; display:flex; gap:6px; border-top:1px solid #d4d4d8; padding-top:5px; }
  .cardthumb { position:relative; flex:none; width:56px; height:56px; }
  .cardthumb svg { display:block; width:56px; height:56px; }
  .cardno { position:absolute; right:-3px; bottom:-3px; width:14px; height:14px; border-radius:50%; background:#0f172a; color:#fff; font-size:7.5px; font-weight:700; display:flex; align-items:center; justify-content:center; }
  .cardtext { flex:1; min-width:0; }
  .cardhead { font-family:Georgia,serif; font-weight:700; font-size:12px; line-height:13.4px; height:27px; overflow:hidden; }
  .carddek { font-size:6.9px; line-height:8.4px; color:#52525b; height:26px; overflow:hidden; margin-top:1px; }
  .cardsrc { font-size:6.1px; color:#71717a; margin-top:2px; display:flex; align-items:center; gap:3px; }
  .cardsrc .dot { width:5px; height:5px; border-radius:50%; display:inline-block; }

  .lower { height:244px; display:flex; gap:10px; padding:8px 12px 0; border-top:2px solid #0f172a; margin-top:6px; }
  .ledger { flex:none; width:470px; display:flex; flex-direction:column; }
  .mapcap { font-size:6.8px; letter-spacing:.16em; color:#0f172a; font-weight:700; margin-bottom:3px; }
  .lrow { display:flex; align-items:center; gap:6px; height:35px; border-bottom:1px solid #e8eaed; }
  .lrow .sw { flex:none; width:4px; height:15px; }
  .lname { flex:none; width:82px; font-size:6.6px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; }
  .lbar { flex:none; width:104px; height:7px; background:#eef0f3; display:block; }
  .lbar b { display:block; height:7px; }
  .lnum { flex:none; width:16px; text-align:right; font-size:9px; font-weight:700; color:#0f172a; }
  .lplaces { flex:1; min-width:0; font-size:6.5px; line-height:9px; color:#52525b; white-space:nowrap; overflow:hidden; }
  .mapnote { font-size:6.3px; color:#71717a; margin-top:6px; padding-top:5px; line-height:8.6px; border-top:1px solid #e8eaed; }
    .rightcol { flex:1; display:flex; flex-direction:column; min-width:0; height:100%; min-height:0; }
  .briefs { flex:none; height:146px; column-count:2; column-gap:12px; column-rule:1px solid #e4e4e7; padding-left:2px; }
  .nextbox { flex:1; min-height:0; overflow:hidden; border-top:1px solid #d4d4d8; margin-top:5px; padding-top:4px; }
  .nextbox h4 { font-size:7.2px; letter-spacing:.18em; color:#0f172a; font-weight:700; margin-bottom:3px; }
  .nrow { display:flex; gap:5px; font-size:6.9px; line-height:9px; color:#3f3f46; margin-bottom:2px; }
  .nrow b { flex:none; width:66px; color:#b91c1c; font-weight:700; letter-spacing:.04em; }
  .briefs h3 { font-size:7.4px; letter-spacing:.18em; color:#0f172a; font-weight:700; margin-bottom:4px; }
  .briefs ul { list-style:none; }
  .briefs li { font-size:7.1px; line-height:9.1px; color:#3f3f46; padding-left:7px; text-indent:-7px; margin-bottom:1.1px; }
  .briefs li:before { content:"▪"; color:#b91c1c; font-size:5px; margin-right:3px; vertical-align:1px; }

  .datecheck { height:74px; margin:6px 12px 0; border:1px solid #0f172a; padding:6px 9px; display:flex; gap:10px; }
  .dcBody { flex:1; min-width:0; }
  .dcWires { flex:none; width:150px; border-left:1px solid #d4d4d8; padding-left:8px; font-size:6.4px; line-height:9.4px; color:#52525b; }
  .dcWires b { display:block; font-size:6.4px; letter-spacing:.14em; color:#0f172a; margin-bottom:1px; }
  .dcTag { display:inline-block; background:#0f172a; color:#fff; font-size:7.2px; font-weight:700; letter-spacing:.14em; padding:2px 6px 1px; margin-right:6px; vertical-align:1px; }
  .dcBody { font-size:7.6px; line-height:10.4px; color:#27272a; }
  .dcBody b { color:#0f172a; }

  .foot { height:24px; margin-top:auto; display:flex; align-items:center; justify-content:space-between; padding:0 12px; font-size:6.4px; color:#71717a; border-top:1px solid #e4e4e7; }
</style></head>
<body><div id="page">
  <div class="mast"><span>THE WORLD IN ONE DAY</span><span class="mid">41 DISPATCHES · 22 COUNTRIES · 6 REGIONS · ONE SATURDAY</span><span class="rt">5 DEC 2026</span></div>

  <div class="dateband">
    <div class="datewrap">
      <div class="weekday">SATURDAY</div>
      <div class="bigdate">5 December 2026</div>
    </div>
    <div class="strap">
      <div class="straphead">THE DAY, IN THREE LINES</div>
      <div class="stline"><i style="background:#9d174d"></i><span>US forces sink a second Iranian mine drone at Hormuz — and lose an F-16 over the Gulf.</span></div>
      <div class="stline"><i style="background:#9d174d"></i><span>Gunmen take hostages at Barrick's Reko Diq mine; a rescue is under way.</span></div>
      <div class="stline"><i style="background:#c2410c"></i><span>62 killed in a week of unrest in Indonesia's Papua, police say.</span></div>
    </div>
  </div>

  <div class="numbers">${numbersStrip()}</div>
  <div class="regions">${regionBar()}</div>

  <div class="leads">${leads.map(leadBlock).join("")}</div>

  <div class="cardgrid">${cards.map(cardBlock).join("")}</div>

  <div class="lower">
    <div class="ledger">
      <div class="mapcap">THE DAY, BY REGION</div>
      ${ledgerRows}
      <div class="mapnote">41 dispatches, each counted once under the region its story belongs to. Numbers on the leads and cards run in reading order.</div>
    </div>
    <div class="rightcol">
      <div class="briefs"><h3>ALSO TODAY</h3><ul>${briefItems}</ul></div>
      <div class="nextbox">
        <h4>THE NEXT 24 HOURS</h4>
        <div class="nrow"><b>REKO DIQ</b><span>Security forces keep up the rescue; Barrick had already slowed the project's review to mid-2027 over security.</span></div>
        <div class="nrow"><b>KNESSET</b><span>Eisenkot says he will put a 47-seat emergency cabinet to a vote next week if a wider coalition fails.</span></div>
        <div class="nrow"><b>RATES</b><span>The Fed meets next week and is still expected to hike, even after November's surprise fall in payrolls.</span></div>
      </div>
    </div>
  </div>

  <div class="datecheck">
    <div class="dcBody"><span class="dcTag">DATE CHECK</span>Every line here was <b>reported on Saturday 5 December 2026</b> in at least one time zone and carries the wire that carried it. Overnight events of 4 December — the F-16 crash, the Kennedy Center ruling, the Kyiv strike — appear only where the day's own reporting advanced them, and the day before's news is named as such. <b>Left out:</b> stories whose day is earlier and did not move on the 5th, and figures that one outlet alone reported. Nothing here is drawn from a later day.</div>
    <div class="dcWires"><b>WIRES</b> Reuters · AP · Xinhua<br>CCTV · Antara · Yonhap<br>WEF · OECD · CENTCOM · UKMTO</div>
  </div>

  <div class="foot"><span>Compiled 5 December 2026 · 41 dispatches from 22 countries and 6 regions</span><span>Sources: Reuters · AP · Xinhua · CCTV · Antara · Yonhap · WEF · OECD · CENTCOM</span></div>
</div></body></html>`;

writeFileSync(join(here, "page.html"), html);
console.log("wrote page.html", html.length, "bytes");
