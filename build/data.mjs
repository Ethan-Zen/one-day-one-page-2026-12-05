// The day's dispatches, 5 December 2026. Every item was reported on the day and
// carries the outlet and region it came from. Kept as plain data so the page can
// be laid out from it without touching the markup.

export const leads = [
  {
    n: 1,
    kicker: "STRAIT OF HORMUZ",
    head: "A second sea drone sunk, then an F-16 goes down",
    dek: "CENTCOM said it destroyed an IRGC unmanned vessel caught laying mines, the second in a week. Hours earlier an F-16 crashed near the strait; its pilot was picked up by an unmanned boat and is well, Trump said. Iran says it is under joint US-Israeli attack.",
    art: "hormuz",
    pin: [56.5, 26.6],
    place: "Hormuz",
    outlet: "CENTCOM · Reuters",
  },
  {
    n: 2,
    kicker: "BALOCHISTAN, PAKISTAN",
    head: "Gunmen storm Reko Diq and take hostages",
    dek: "Militants attacked the camp at Barrick's copper-gold project near the Afghan and Iranian borders. The province's chief minister said a rescue operation is under way; a military official said three or four are held and no foreigner has been hurt.",
    art: "mine",
    pin: [62.0, 29.4],
    place: "Reko Diq",
    outlet: "Reuters · AFP",
  },
  {
    n: 3,
    kicker: "PAPUA, INDONESIA",
    head: "62 killed in a week of unrest, police say",
    dek: "A police spokesman in Jayapura said violence spread across the region from Tuesday and that troops and police are restoring order district by district. The toll, given at a press conference, is the highest of the year in the province.",
    art: "papua",
    pin: [138.0, -4.3],
    place: "Jayapura",
    outlet: "AP · Antara",
  },
];

export const cards = [
  {
    n: 4, region: "Middle East", place: "Riyadh",
    head: "Saudi coalition downs a Houthi missile aimed at Riyadh",
    dek: "The intercept came early on Saturday; the militia said it fired at the kingdom.",
    outlet: "Reuters", art: "missile", pin: [46.7, 24.7],
  },
  {
    n: 5, region: "Middle East", place: "Sanaa",
    head: "48 hours of strikes in Yemen kill 16, Houthi medics say",
    dek: "Eleven of the dead were children, the militia's health ministry said of raids on Sanaa, Saada, Taiz and Hodeida.",
    outlet: "Xinhua", art: "rubble", pin: [44.2, 15.4],
  },
  {
    n: 6, region: "Europe", place: "Sarov",
    head: "Five die at Russia's nuclear-arms research centre",
    dek: "A powder charge self-detonated in an assembly section at VNIIEF; the section was sealed and officials reported no release.",
    outlet: "Reuters", art: "blast", pin: [43.3, 54.9],
  },
  {
    n: 7, region: "Americas", place: "Santa Clara",
    head: "Nvidia delays its filing as directors probe the CEO",
    dek: "The chipmaker put off its quarterly report while the board examines Jensen Huang and export-control practice.",
    outlet: "Reuters", art: "chip", pin: [-122.0, 37.4],
  },
  {
    n: 8, region: "Europe", place: "Kyiv",
    head: "Ballistic missiles hit Kyiv; allies deny a 'delay' call",
    dek: "Klitschko reported the strike. London and Paris called a purported Burnham-Macron transcript disinformation.",
    outlet: "CCTV · Reuters", art: "city", pin: [30.5, 50.4],
  },
  {
    n: 9, region: "Middle East", place: "Jerusalem",
    head: "Eisenkot spurns Netanyahu's unity offer",
    dek: "Asked to form a government, the opposition leader called the offer 'a plot' and will put a 47-seat emergency cabinet to the Knesset.",
    outlet: "Xinhua", art: "knesset", pin: [35.2, 31.8],
  },
  {
    n: 10, region: "Middle East", place: "Fujairah",
    head: "Tanker fire off Fujairah injures crew members",
    dek: "Britain's maritime agency reported the blaze nine nautical miles east of the Emirati port.",
    outlet: "UKMTO", art: "tanker", pin: [56.4, 25.1],
  },
  {
    n: 11, region: "Asia-Pacific", place: "Semeru",
    head: "Semeru erupts, sending ash 1,300 metres up",
    dek: "The volcano in East Java erupted late on Friday; the ash column rose above the summit before dawn.",
    outlet: "Antara", art: "volcano", pin: [112.9, -8.1],
  },
  {
    n: 12, region: "Asia-Pacific", place: "Seoul",
    head: "Yoon's drone-case appeal ends in 23 years",
    dek: "An appellate court sentenced the former president over the 2024 flights over Pyongyang.",
    outlet: "Yonhap", art: "court", pin: [127.0, 37.6],
  },
  {
    n: 13, region: "Americas", place: "Washington",
    head: "Bolton sentenced to six months over classified papers",
    dek: "A former national security adviser is jailed in the documents case.",
    outlet: "Reuters", art: "gavel", pin: [-77.0, 38.9],
  },
  {
    n: 14, region: "Europe", place: "Geneva",
    head: "Lagarde elected to chair the World Economic Forum",
    dek: "The ECB president, who leaves on 7 February, was chosen unanimously and starts in the second half of March.",
    outlet: "WEF", art: "podium", pin: [6.1, 46.2],
  },
  {
    n: 15, region: "World", place: "Paris",
    head: "OECD lifts its 2026 growth call to 3.2%",
    dek: "Up 0.3 points on September, with 2027 and 2028 at 3.3% even as the forecast assumes dearer energy.",
    outlet: "OECD", art: "chart", pin: [2.3, 48.9],
  },
];

export const numbers = [
  { v: "62", k: "killed in Papua unrest" },
  { v: "5", k: "dead at Sarov" },
  { v: "16", k: "killed in Yemen in 48h" },
  { v: "3.2%", k: "OECD 2026 growth" },
  { v: "1,300 m", k: "Semeru ash column" },
  { v: "$100 bn", k: "TSMC's added US spend" },
];

export const briefs = [
  "Beijing backs \u201cAI + city governance\u201d projects to 2030.",
  "Shanghai delivers the first six-sail ro-ro car carrier.",
  "NDRC offers private firms 46 farm and utility projects.",
  "Interpol closes its 94th assembly in Hong Kong.",
  "Nanjing massacre archive adds 290 pieces of evidence.",
  "Ningbo finds a 10,000-year-old shell mound.",
  "TSMC adds $100 bn to its US build; Trump opens Arizona.",
  "FAO: food prices fell 1.3% in November, to 132.0.",
  "Canada starts a plan to cut emissions by two-thirds.",
  "Poland's Tusk to visit China on 7-9 December.",
  "Argentina sanctions four firms off the Malvinas.",
  "South Africa's DA threatens to leave the government.",
  "Sara Duterte faces her impeachment hearing at last.",
  "Dubai's airline resumes flights to Tel Aviv.",
  "WHO agency: cannabis smoking probably causes cancer.",
  "Bitcoin slides as quantum fears lift \u201csafe\u201d assets.",
  "Google and Mozilla move to drop a crypto standard.",
  "Exxon inspects a Venezuela project with CNPC in it.",
  "US payrolls fell; the Fed is still seen hiking.",
  "New York state reports a second measles death.",
  "Roche tightens security after a suspected cyber-attack.",
  "VW's union sees no deal this year as strikes loom.",
  "Trump Media moves $25 m to cover a margin call.",
  "NASA's VIPER rover lost a wheel; a contractor pleads.",
  "Israeli troops kill six gunmen in southern Syria.",
  "Belarus offers once more to host Ukraine talks.",
];

export const counts = [
  ["Asia-Pacific", 12, "#c2410c"],
  ["Middle East", 7, "#9d174d"],
  ["Americas", 9, "#1d4ed8"],
  ["Europe", 7, "#15803d"],
  ["Africa", 1, "#a16207"],
  ["World", 5, "#4b5563"],
];

export const ledger = [
  ["Asia-Pacific", 12, "#c2410c", "Jayapura \u00b7 Semeru \u00b7 Seoul \u00b7 Beijing \u00b7 Shanghai \u00b7 Nanjing \u00b7 Manila"],
  ["Middle East", 7, "#9d174d", "Hormuz \u00b7 Riyadh \u00b7 Sanaa \u00b7 Jerusalem \u00b7 Fujairah \u00b7 Damascus"],
  ["Americas", 9, "#1d4ed8", "Santa Clara \u00b7 Washington \u00b7 New York \u00b7 Ottawa \u00b7 Caracas"],
  ["Europe", 7, "#15803d", "Sarov \u00b7 Kyiv \u00b7 Geneva \u00b7 Paris \u00b7 Warsaw \u00b7 Wolfsburg \u00b7 Basel"],
  ["Africa", 1, "#a16207", "Pretoria"],
  ["World", 5, "#4b5563", "FAO \u00b7 WHO \u00b7 OECD \u00b7 crypto \u00b7 shipping"],
];
