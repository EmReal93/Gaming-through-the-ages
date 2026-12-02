// this is AI generated P5JS.
const W = 800,
  H = 500,
  HOR = 290,
  ERA_W = 1500,
  N = 6,
  WORLD = ERA_W * N,
  ZONE = 120;
let PX = 120,
  PY = 400,
  moving = false,
  state = "intro",
  camX = 0;

// Height of the rolling hills at position x (used by every era's scenery).
function mh(x, l) {
  return max(8, 60 + 40 * sin(x * 0.006 + l * 1.7) + 25 * sin(x * 0.017 + l * 3.1));
}
// Calls cb(x, height) for every tree that is on screen.
function trees(c, cb) {
  for (let i = floor(c / 110) - 1; i < floor((c + W) / 110) + 2; i++)
    cb(i * 110 + ((i * 37) % 50) - c, 36 + ((((i * 13) % 30) + 30) % 30));
}
// Draws a pixel-art picture from rows of letters, one colour per letter.
function sprite(rows, pal, x, y, k) {
  noStroke();
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (pal[ch]) {
        fill(pal[ch]);
        rect(x + i * k, y + j * k, k, k);
      }
    }),
  );
}

const SP3 = [
  "..RRRR..",
  ".RRRRRR.",
  ".RSSSSR.",
  ".RSSSSR.",
  "..SSSS..",
  ".BBBBBB.",
  "SBBBBBBS",
  ".BBBBBB.",
  "BBBBBBBB",
  "BBBBBBBB",
  "..S..S..",
  ".DD..DD.",
];
const PAL3 = { R: [200, 50, 35], S: [250, 190, 140], B: [40, 90, 220], D: [60, 40, 30] };
const SP4 = [
  "....RRRR....",
  "...RRRRRR...",
  "..RRRRRRRR..",
  "..RRSSSSRR..",
  "..RRSSSSRR..",
  "..RrSSSSrR..",
  "...rSSSSr...",
  "....ssss....",
  "...BBBBBB...",
  "..sBBBBBBs..",
  "..sBBBBBBs..",
  "...BBBBBB...",
  "..BBBBBBBB..",
  ".BBBBBBBBBB.",
  "...S....S...",
  "..DD....DD..",
];
const PAL4 = {
  R: [200, 60, 40],
  r: [150, 40, 28],
  S: [250, 200, 160],
  s: [215, 165, 125],
  B: [50, 110, 230],
  b: [30, 70, 170],
  D: [60, 40, 30],
};

/* ---------- one world, six ways of drawing it ---------- */
// ERA 1: vector lines (green lines on black).
function e1(c) {
  background(0);
  noFill();
  stroke(110, 255, 130);
  strokeWeight(1.5);
  for (let i = 0; i < 24; i++) point((i * 131) % W, (i * 53) % 270);
  for (const l of [0, 1]) {
    beginShape();
    for (let x = 0; x <= W; x += 10)
      vertex(x, HOR - mh(x + c * (0.3 + l * 0.2), l) * (1 - l * 0.4));
    endShape();
  }
  line(0, HOR, W, HOR);
  for (let k = 1; k < 8; k++) line(0, HOR + k * k * 3.4, W, HOR + k * k * 3.4);
  for (let x = -(c % 60); x < W + 60; x += 60) line(x, HOR, W / 2 + (x - W / 2) * 3, H);
  trees(c, (sx, h) => triangle(sx - 9, HOR + 12, sx + 9, HOR + 12, sx, HOR + 12 - h));
  layer(0);
  vec();
  const x = PX - c;
  triangle(x + 12, PY, x - 9, PY - 8, x - 9, PY + 8);
  if (moving) line(x - 11, PY, x - 18 - random(6), PY);
}
// ERA 2: text on a screen (the whole world is typed characters).
function e2(c) {
  background(0, 14, 0);
  noStroke();
  fill(90, 255, 110);
  textFont("monospace");
  textStyle(BOLD);
  textSize(14);
  textAlign(LEFT, TOP);
  const cw = 8.4,
    cols = ceil(W / cw) + 1,
    c0 = floor(c / cw),
    hr = floor(HOR / 16),
    pc = floor((PX - c) / cw),
    pr = floor(PY / 16);
  for (let r = 0; r < 32; r++) {
    let s = "";
    for (let q = 0; q < cols; q++) {
      const wc = c0 + q,
        mr = hr - floor(mh(wc * cw, 0) / 16);
      let ch = " ";
      if (r === mr) ch = "^";
      else if (r >= hr)
        ch = (wc * 7 + r * 13) % 11 < 2 ? "," : (wc * 5 + r * 3) % 9 === 0 ? "'" : ".";
      if (wc % 13 === 0) {
        if (r === hr - 2) ch = "A";
        else if (r === hr - 1) ch = "|";
      }
      if (r === pr && q === pc) ch = "@";
      s += ch;
    }
    text(s, 0, r * 16);
  }
  layer(1);
}
// ERA 3: 8-bit pixels.
function e3(c) {
  const K = 4,
    q = (v) => floor(v / K) * K;
  noStroke();
  background(92, 148, 252);
  fill(255);
  for (let i = 0; i < 4; i++) {
    const x = q((((i * 260 - c * 0.2) % (W + 120)) + W + 120) % (W + 120)) - 60,
      y = 40 + i * 30;
    rect(x, y, 64, 16);
    rect(x + 16, y - 8, 32, 8);
  }
  fill(0, 168, 0);
  for (let x = 0; x < W; x += K) {
    const h = q(mh(x + c * 0.5, 0) * 0.6);
    rect(x, HOR - h, K, h);
  }
  fill(200, 76, 12);
  rect(0, HOR, W, H - HOR);
  fill(0, 168, 0);
  rect(0, HOR, W, 8);
  fill(0, 0, 0, 70);
  for (let x = -(c % 32); x < W; x += 32) rect(x, HOR + 8, 2, H);
  for (let y = HOR + 32; y < H; y += 32) rect(0, y, W, 2);
  trees(c, (sx) => {
    fill(0, 130, 0);
    rect(q(sx) - 16, HOR - 20, 32, 20);
    rect(q(sx) - 8, HOR - 28, 16, 8);
  });
  layer(2);
  sprite(SP3, PAL3, q(PX - c) - 16, q(PY - JO) - 48 + (moving && frameCount % 12 < 6 ? 4 : 0), K);
}
// ERA 4: 16-bit layered hills.
function e4(c) {
  noStroke();
  for (let y = 0; y < HOR; y += 6) {
    fill(lerpColor(color(255, 170, 110), color(90, 120, 210), y / HOR));
    rect(0, y, W, 6);
  }
  for (const [l, col, sp] of [
    [0, [150, 110, 160], 0.2],
    [1, [100, 100, 150], 0.45],
    [0, [60, 120, 100], 0.7],
  ]) {
    fill(col);
    for (let x = 0; x < W; x += 3) {
      const h = floor(mh(x + c * sp, l) / 3) * 3;
      rect(x, HOR - h, 3, h);
    }
  }
  fill(70, 150, 70);
  rect(0, HOR, W, H - HOR);
  fill(86, 168, 80);
  for (let y = HOR; y < H; y += 24)
    for (let x = -(c % 48); x < W; x += 48)
      if ((floor((x + c) / 48) + (y - HOR) / 24) % 2 === 0) rect(x, y, 48, 24);
  trees(c, (sx, h) => {
    fill(100, 70, 40);
    rect(sx - 3, HOR - 14, 6, 26);
    fill(40, 120, 60);
    rect(sx - 12, HOR - h, 24, 10);
    rect(sx - 18, HOR - h + 10, 36, 14);
    rect(sx - 10, HOR - h - 8, 20, 8);
    fill(70, 160, 80);
    rect(sx - 10, HOR - h + 10, 8, 6);
  });
  layer(3);
  sprite(
    SP4,
    PAL4,
    floor(PX - c) - 18,
    floor(PY - JO) - 48 + (moving && frameCount % 12 < 6 ? 3 : 0),
    3,
  );
}
// ERA 5: early 3D polygons (flat triangles).
function e5(c) {
  const j = floor(frameCount / 6);
  noStroke();
  background(70, 110, 200);
  fill(125, 165, 235);
  rect(0, 110, W, HOR - 110);
  for (let i = floor((c * 0.5) / 220) - 1; i < floor((c * 0.5 + W) / 220) + 2; i++) {
    const x = i * 220 - c * 0.5 + 110,
      h = 90 + ((((i * 37) % 70) + 70) % 70);
    fill(110, 120, 140);
    triangle(x - 150, HOR, x, HOR - h, x, HOR);
    fill(80, 90, 110);
    triangle(x, HOR - h, x + 150, HOR, x, HOR);
  }
  for (let k = 0; k < 9; k++) {
    fill(k % 2 ? [50, 150, 70] : [38, 128, 56]);
    rect(0, HOR + k * k * 2.6, W, (2 * k + 1) * 2.6 + 1);
  }
  trees(c, (sx, h) => {
    const w = ((sx + j) % 3) - 1;
    fill(110, 70, 40);
    rect(sx - 3, HOR - 6, 6, 18);
    fill(30, 110, 50);
    triangle(sx - 16 + w, HOR - 4, sx + 16 + w, HOR - 4, sx, HOR - h - 10);
    fill(20, 80, 40);
    triangle(sx, HOR - h - 10, sx + 16 + w, HOR - 4, sx, HOR - 4);
  });
  layer(4);
  const x = PX - c,
    y = PY - JO;
  fill(0, 0, 0, 60);
  ellipse(x, PY + 9, 30, 8);
  fill(235, 190, 155);
  rect(x - 5, y - 4, 4, 14);
  rect(x + 1, y - 4, 4, 14);
  fill(150, 40, 28);
  quad(x - 8, y - 42, x + 8, y - 42, x + 9, y - 22, x - 9, y - 22);
  fill(45, 105, 215);
  quad(x - 8, y - 28, x + 8, y - 28, x + 7, y - 12, x - 7, y - 12);
  quad(x - 7, y - 12, x + 7, y - 12, x + 12, y - 2, x - 12, y - 2);
  fill(30, 75, 170);
  triangle(x, y - 28, x + 8, y - 28, x + 7, y - 12);
  triangle(x, y - 12, x + 7, y - 12, x + 12, y - 2);
  fill(245, 205, 170);
  beginShape();
  vertex(x - 4, y - 40);
  vertex(x + 4, y - 40);
  vertex(x + 6, y - 34);
  vertex(x + 4, y - 29);
  vertex(x - 4, y - 29);
  vertex(x - 6, y - 34);
  endShape(CLOSE);
  fill(190, 50, 35);
  quad(x - 7, y - 40, x + 7, y - 40, x + 5, y - 44, x - 5, y - 44);
}
// ERA 6: modern detail (gradients, soft shadows).
function e6(c) {
  const g = drawingContext;
  g.save();
  const sky = g.createLinearGradient(0, 0, 0, HOR);
  sky.addColorStop(0, "#5ea8ff");
  sky.addColorStop(1, "#ffe9c4");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, HOR + 2);
  const sg = g.createRadialGradient(620, 110, 5, 620, 110, 150);
  sg.addColorStop(0, "rgba(255,244,200,1)");
  sg.addColorStop(1, "rgba(255,244,200,0)");
  g.fillStyle = sg;
  g.fillRect(470, 0, 330, 270);
  g.restore();
  noStroke();
  for (const [l, col, sp] of [
    [0, [170, 190, 215], 0.2],
    [1, [120, 160, 170], 0.4],
    [0, [70, 130, 100], 0.65],
  ]) {
    fill(col);
    beginShape();
    vertex(0, HOR + 2);
    for (let x = 0; x <= W; x += 8) vertex(x, HOR - mh(x + c * sp, l));
    vertex(W, HOR + 2);
    endShape(CLOSE);
  }
  g.save();
  const gg = g.createLinearGradient(0, HOR, 0, H);
  gg.addColorStop(0, "#5fae5f");
  gg.addColorStop(1, "#2f7a3f");
  g.fillStyle = gg;
  g.fillRect(0, HOR, W, H - HOR);
  g.restore();
  trees(c, (sx, h) => {
    fill(0, 0, 0, 40);
    ellipse(sx, HOR + 14, 50, 10);
    fill(90, 60, 40);
    rect(sx - 3, HOR - h * 0.3, 6, h * 0.3 + 12);
    fill(60, 140, 80);
    ellipse(sx, HOR - h * 0.6, 44, h);
    fill(90, 170, 100, 200);
    ellipse(sx - 5, HOR - h * 0.7, 26, h * 0.6);
  });
  fill(255, 255, 255, 130);
  for (let i = 0; i < 14; i++)
    circle(
      (((i * 97 + frameCount * 0.4 - c * 0.5) % W) + W) % W,
      200 + ((i * 53 + frameCount * 0.3) % 220),
      2.5,
    );
  layer(5);
  const x = PX - c,
    y = PY - JO,
    b = moving ? sin(frameCount * 0.3) * 1.5 : 0;
  fill(0, 0, 0, 50);
  ellipse(x, PY + 10, 32, 9);
  fill(245, 205, 170);
  rect(x - 5, y - 4, 4, 14, 2);
  rect(x + 1, y - 4, 4, 14, 2);
  fill(190, 50, 35);
  rect(x - 9, y - 42 + b, 18, 22, 8);
  fill(45, 105, 215);
  rect(x - 8, y - 27 + b, 16, 17, 4);
  quad(x - 8, y - 14 + b, x + 8, y - 14 + b, x + 13, y - 1, x - 13, y - 1);
  fill(245, 205, 170);
  rect(x - 2, y - 30 + b, 4, 4);
  ellipse(x, y - 35 + b, 11, 13);
  fill(190, 50, 35);
  arc(x, y - 37 + b, 12, 12, PI, TWO_PI);
  fill(40);
  circle(x - 2.5, y - 35 + b, 1.6);
  circle(x + 2.5, y - 35 + b, 1.6);
}

const ERAS = [
  {
    name: "Vector lines",
    years: "1960s to late 1970s",
    draw: e1,
    font: "monospace",
    bold: false,
    col: [110, 255, 130],
    lines: [
      "At first there were only lines. A ship was a triangle. A star was a dot.",
      "Nobody called it a game yet. It was a trick the machine could do.",
      "Somebody drew this on purpose, so someone else could move through it.",
    ],
  },
  {
    name: "Text on a screen",
    years: "late 1970s to mid 1980s",
    draw: e2,
    font: "monospace",
    bold: true,
    col: [90, 255, 110],
    lines: [
      "> look\nThen the world learned to speak. You type, and it answers.",
      "> walk east\nThere is nothing to see here, only things to imagine.",
      "> remember\nThe words keep up with you, and the picture is yours to make.",
    ],
  },
  {
    name: "8-bit pixels",
    years: "about 1983 to the early 1990s",
    draw: e3,
    font: "monospace",
    bold: true,
    col: [255, 255, 255],
    lines: [
      "Color arrives in blocks. Every hero fits inside a few squares.",
      "Your thumbs learn a tiny language: left, right, jump.",
      "Somewhere, a cartridge is being blown on and hoped over.",
    ],
  },
  {
    name: "16-bit layers",
    years: "about 1989 to the mid 1990s",
    draw: e4,
    font: "Trebuchet MS, sans-serif",
    bold: true,
    col: [255, 230, 170],
    lines: [
      "The hills grow layers. Behind the far mountains, more mountains.",
      "The music begins to sound like music, and the worlds get longer.",
      "You start to remember games the way you remember places.",
    ],
  },
  {
    name: "Early 3D polygons",
    years: "about 1993 to the early 2000s",
    draw: e5,
    font: "Arial Black, Arial, sans-serif",
    bold: false,
    col: [255, 255, 255],
    lines: [
      "Suddenly there is a “behind.” You can turn around and the world is still there.",
      "Everything is made of triangles, and everyone is proud of them.",
      "The corners are sharp. The future is sharper.",
    ],
  },
  {
    name: "Modern detail",
    years: "about 2005 to today",
    draw: e6,
    font: "system-ui, sans-serif",
    bold: false,
    col: [255, 255, 255],
    lines: [
      "Now the light moves, and the grass moves with it.",
      "You could walk forever, and some of you do.",
      "Look back along the road. Every style is still in there, and all of it is yours.",
    ],
  },
];

const MARKS = [
  [
    ["Spacewar!", "1962"],
    ["Asteroids", "1979"],
  ],
  [
    ["Colossal Cave Adventure", "1976"],
    ["Zork", "1977 to 1980"],
    ["Rogue", "1980"],
  ],
  [
    ["Super Mario Bros.", "1985"],
    ["The Legend of Zelda", "1986"],
  ],
  [
    ["Super Mario World", "1990"],
    ["Sonic the Hedgehog", "1991"],
    ["The Legend of Zelda: A Link to the Past", "1991"],
  ],
  [
    ["Doom", "1993"],
    ["Tomb Raider", "1996"],
    ["Super Mario 64", "1996"],
  ],
  [
    ["The Elder Scrolls V: Skyrim", "2011"],
    ["The Legend of Zelda: Breath of the Wild", "2017"],
  ],
];

/* ---------- set pieces: each game's own scenery, drawn in its era's style ---------- */
// Sets the pen to the green line style used in era 1.
function vec() {
  noFill();
  stroke(110, 255, 130);
  strokeWeight(1.5);
}
// A wobbly rock outline (used by Asteroids).
function rock(x, y, r, s) {
  beginShape();
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9 + frameCount * 0.01 * s,
      d = r * (0.75 + (0.3 * ((i * s * 7) % 3)) / 3);
    vertex(x + cos(a) * d, y + sin(a) * d);
  }
  endShape(CLOSE);
}
// Scenery for Spacewar!.
function gSpacewar(x) {
  vec();
  circle(x, 240, 5);
  line(x - 8, 240, x + 8, 240);
  line(x, 232, x, 248);
  for (const o of [0, PI]) {
    const a = frameCount * 0.03 + o,
      sx = x + cos(a) * 70,
      sy = 240 + sin(a) * 36,
      d = a + HALF_PI;
    triangle(
      sx + cos(d) * 8,
      sy + sin(d) * 8,
      sx + cos(d + 2.5) * 7,
      sy + sin(d + 2.5) * 7,
      sx + cos(d - 2.5) * 7,
      sy + sin(d - 2.5) * 7,
    );
  }
}
// Scenery for Asteroids.
function gAsteroids(x) {
  vec();
  rock(x - 70, 235, 26, 1);
  rock(x + 60, 250, 18, 2);
  rock(x + 5, 215, 12, 3);
  triangle(x - 20, 262, x - 28, 278, x - 12, 278);
  point(x - 20, 250);
  point(x - 20, 240);
}
// Draws rows of text as scenery (eras 1 and 2).
function ascii(x, rows) {
  noStroke();
  fill(90, 255, 110);
  textFont("monospace");
  textStyle(BOLD);
  textSize(14);
  textAlign(LEFT, TOP);
  const w = max(...rows.map((r) => r.length)) * 4.2;
  rows.forEach((r, j) => text(r, x - w, HOR - 6 - (rows.length - j) * 14));
}
// Scenery for Colossal Cave Adventure.
function gCave(x) {
  ascii(x, [
    "  __________  ",
    " |  ______  | ",
    " | |      | | ",
    " | | ==== | | ",
    " | |______| | ",
    " |__________| ",
  ]);
}
// Scenery for Zork.
function gZork(x) {
  ascii(x, [
    "     ^^     ",
    "    ^^^^    ",
    "   ^^^^^^   ",
    "  ^^^^^^^^  ",
    "  |[]  []|  ",
    "  |  __  |  ",
    "  |_|__|_|  [=]",
  ]);
}
// Scenery for Rogue.
function gRogue(x) {
  ascii(x, ["+---------+", "|..$...D..|", "|...@.....#####", "|.........+", "+---------+"]);
}
// Scenery for Super Mario Bros..
function gMario(x) {
  x = round(x / 4) * 4;
  noStroke();
  const gy = HOR;
  fill(0, 168, 0);
  rect(x - 100, gy - 40, 32, 40);
  rect(x - 104, gy - 48, 40, 12);
  rect(x + 60, gy - 64, 32, 64);
  rect(x + 56, gy - 72, 40, 12);
  fill(200, 76, 12);
  for (let i = 0; i < 4; i++) rect(x - 40 + i * 20, gy - 96, 20, 20);
  fill(0, 0, 0, 80);
  for (let i = 0; i < 4; i++) rect(x - 40 + i * 20 + 8, gy - 96, 4, 20);
  fill(252, 188, 60);
  rect(x - 20, gy - 96, 20, 20);
  fill(150, 80, 30);
  rect(x + 8, gy - 16, 20, 12);
  rect(x + 12, gy - 20, 12, 4);
  fill(255);
  rect(x + 12, gy - 14, 4, 4);
  rect(x + 20, gy - 14, 4, 4);
}
// Scenery for The Legend of Zelda.
function gZelda(x) {
  x = round(x / 4) * 4;
  noStroke();
  const gy = HOR,
    t = frameCount,
    fl = t % 16 < 8 ? 4 : 0;
  fill(200, 120, 60);
  rect(x - 100, gy - 76, 200, 76);
  fill(160, 84, 36);
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 3; j++) if ((i + j) % 2) rect(x - 100 + i * 20, gy - 76 + j * 24, 20, 24);
  fill(0);
  rect(x - 16, gy - 44, 32, 44);
  fill(255, 160, 40);
  rect(x - 28, gy - 36 - fl, 8, 16 + fl);
  rect(x + 20, gy - 40 + fl, 8, 20 - fl);
  fill(216, 40, 0);
  rect(x - 4, gy - 32, 8, 12);
  fill(250, 190, 140);
  rect(x - 4, gy - 40, 8, 8);
  fill(255);
  rect(x - 12, gy - 24, 4, 16);
  fill(0, 168, 0);
  rect(x - 132, gy - 24, 24, 24);
  rect(x + 108, gy - 24, 24, 24);
  fill(216, 40, 0);
  rect(x + 48, gy - 12, 16, 12);
  fill(255);
  rect(x + 52, gy - 8, 4, 4);
  const ty = round((gy - 130 + sin(t * 0.08) * 4) / 4) * 4;
  fill(252, 216, 40, 200 + 50 * sin(t * 0.1));
  triangle(x, ty, x - 12, ty + 22, x + 12, ty + 22);
  triangle(x - 12, ty + 24, x - 24, ty + 46, x, ty + 46);
  triangle(x + 12, ty + 24, x, ty + 46, x + 24, ty + 46);
}
// Scenery for Super Mario World.
function gSMW(x) {
  x = floor(x);
  noStroke();
  const gy = HOR;
  fill(60, 150, 50);
  arc(x - 60, gy, 120, 90, PI, TWO_PI);
  fill(90, 190, 60);
  arc(x + 40, gy, 220, 150, PI, TWO_PI);
  fill(120, 210, 90);
  arc(x + 40, gy - 4, 190, 120, PI, TWO_PI);
  fill(30);
  ellipse(x + 28, gy - 66, 8, 18);
  ellipse(x + 52, gy - 66, 8, 18);
  fill(255, 255, 255, 90);
  ellipse(x + 26, gy - 70, 3, 6);
  ellipse(x + 50, gy - 70, 3, 6);
}
// Scenery for Sonic the Hedgehog.
function gSonic(x) {
  x = floor(x);
  noStroke();
  const gy = HOR;
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 18; i++) {
      fill((i + r) % 2 ? [184, 120, 60] : [232, 176, 96]);
      rect(x - 144 + i * 16, gy - 16 - r * 16, 16, 16);
    }
  fill(40, 170, 60);
  rect(x - 144, gy - 38, 288, 6);
  noFill();
  stroke(210, 150, 70);
  strokeWeight(12);
  ellipse(x + 40, gy - 78, 90, 90);
  stroke(252, 220, 40);
  strokeWeight(3);
  for (let i = 0; i < 4; i++)
    ellipse(
      x - 110 + i * 22,
      gy - 52 - sin(frameCount * 0.1 + i) * 4,
      4 + 8 * abs(cos(frameCount * 0.15 + i)),
      12,
    );
  noStroke();
}
// Scenery for A Link to the Past.
function gLttP(x) {
  x = floor(x);
  noStroke();
  const gy = HOR;
  fill(120, 130, 155);
  rect(x - 100, gy - 60, 200, 60);
  for (let i = 0; i < 10; i++) rect(x - 100 + i * 20, gy - 68, 12, 8);
  fill(90, 100, 125);
  rect(x + 40, gy - 60, 60, 60);
  for (const tx of [-120, 80]) {
    fill(120, 130, 155);
    rect(x + tx, gy - 100, 40, 100);
    fill(60, 90, 200);
    triangle(x + tx - 4, gy - 100, x + tx + 44, gy - 100, x + tx + 20, gy - 124);
    fill(90, 100, 125);
    rect(x + tx + 24, gy - 100, 16, 100);
  }
  fill(30, 30, 60);
  arc(x, gy, 36, 56, PI, TWO_PI);
  fill(40, 140, 60);
  rect(x - 100, gy - 10, 60, 10);
  rect(x + 40, gy - 10, 60, 10);
  fill(120, 130, 150);
  rect(x - 170, gy - 14, 30, 14);
  fill(150, 200, 255, 60 + 40 * sin(frameCount * 0.1));
  ellipse(x - 155, gy - 40, 40, 50);
  fill(200, 220, 255);
  rect(x - 157, gy - 56, 4, 42);
  fill(60, 90, 200);
  rect(x - 165, gy - 46, 20, 4);
  rect(x - 158, gy - 60, 6, 6);
  fill(60, 200, 90);
  for (const rx of [110, 130])
    quad(x + rx, gy - 30, x + rx + 6, gy - 24, x + rx, gy - 18, x + rx - 6, gy - 24);
}
// Scenery for Doom.
function gDoom(x) {
  noStroke();
  const gy = HOR;
  for (let k = 0; k < 5; k++) {
    const w = 180 - k * 30,
      h = 110 - k * 18;
    fill(70 - k * 8, 52 - k * 6, 44 - k * 5);
    rect(x - w / 2, gy - 55 - h / 2, w, h);
  }
  fill(96, 74, 62);
  quad(x - 90, gy, x + 90, gy, x + 30, gy - 42, x - 30, gy - 42);
  fill(150, 30, 30);
  rect(x - 14, gy - 74, 28, 34);
  fill(255, 80, 40);
  rect(x - 84, gy - 70, 6, 6);
  rect(x + 78, gy - 70, 6, 6);
  fill(60, 220, 80);
  rect(x - 84, gy - 40, 6, 6);
  rect(x + 78, gy - 40, 6, 6);
}
// Scenery for Tomb Raider.
function gTomb(x) {
  noStroke();
  const gy = HOR;
  for (let k = 0; k < 5; k++) {
    const w = 230 - k * 40,
      y = gy - 22 * (k + 1);
    fill(176 - k * 8, 160 - k * 8, 118 - k * 6);
    rect(x - w / 2, y, w, 22);
    fill(130 - k * 6, 114 - k * 6, 84 - k * 5);
    rect(x + w / 2 - 22, y, 22, 22);
    fill(90, 120, 70, 120);
    rect(x - w / 2, y, w, 4);
  }
  fill(40, 34, 28);
  rect(x - 16, gy - 56, 32, 56);
  fill(196, 180, 140);
  rect(x - 22, gy - 62, 44, 8);
  fill(60, 110, 60);
  rect(x - 60, gy - 90, 3, 40);
  rect(x + 52, gy - 78, 3, 30);
  rect(x - 48, gy - 70, 3, 24);
  fill(120, 104, 78);
  rect(x + 64, gy - 14, 24, 14);
  fill(236, 190, 50);
  rect(x + 71, gy - 36, 10, 22);
  ellipse(x + 76, gy - 40, 11, 11);
  fill(255, 240, 160, 150);
  ellipse(x + 76, gy - 42, 5, 5);
  fill(176, 160, 118);
  rect(x - 24, gy - 124, 48, 14);
  fill(130, 114, 84);
  rect(x + 6, gy - 124, 18, 14);
}
// Scenery for Super Mario 64.
function gSM64(x) {
  noStroke();
  const gy = HOR;
  fill(70, 140, 220);
  rect(x - 130, gy - 10, 260, 10);
  fill(236, 226, 210);
  rect(x - 70, gy - 80, 140, 70);
  fill(206, 194, 176);
  rect(x + 20, gy - 80, 50, 70);
  for (const tx of [-90, 60]) {
    fill(236, 226, 210);
    rect(x + tx, gy - 100, 30, 90);
    fill(206, 194, 176);
    rect(x + tx + 16, gy - 100, 14, 90);
    fill(200, 50, 50);
    triangle(x + tx - 4, gy - 100, x + tx + 34, gy - 100, x + tx + 15, gy - 128);
  }
  fill(60, 90, 200);
  rect(x - 14, gy - 50, 28, 40);
  const k = abs(cos(frameCount * 0.04));
  fill(255, 220, 40);
  beginShape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 6 : 14,
      a = -HALF_PI + (i * PI) / 5;
    vertex(x - 130 + cos(a) * r * (0.3 + 0.7 * k), gy - 80 + sin(a) * r);
  }
  endShape(CLOSE);
}
// Scenery for Skyrim.
function gSkyrim(x) {
  noStroke();
  const gy = HOR;
  fill(215, 226, 244);
  triangle(x - 140, gy, x - 10, gy - 112, x + 120, gy);
  fill(172, 188, 216);
  triangle(x - 10, gy - 112, x + 120, gy, x + 6, gy);
  fill(255, 255, 255, 220);
  triangle(x - 36, gy - 80, x - 10, gy - 112, x + 14, gy - 80);
  for (let i = 0; i < 7; i++) {
    const tx = x - 120 + i * 40,
      h = 30 + ((i * 17) % 14);
    fill(30, 70, 55);
    triangle(tx - 12, gy, tx + 12, gy, tx, gy - h);
    fill(255, 255, 255, 200);
    triangle(tx - 5, gy - h + 12, tx + 5, gy - h + 12, tx, gy - h);
  }
}
// Scenery for Breath of the Wild.
function gBotW(x) {
  noStroke();
  const gy = HOR,
    t = frameCount;
  fill(150, 175, 200, 200);
  triangle(x - 200, gy, x - 120, gy - 90, x - 40, gy);
  triangle(x + 30, gy, x + 120, gy - 110, x + 210, gy);
  fill(62, 76, 88);
  quad(x - 14, gy, x + 14, gy, x + 8, gy - 130, x - 8, gy - 130);
  rect(x - 22, gy - 130, 44, 6);
  ellipse(x, gy - 140, 30, 18);
  fill(90, 240, 225, 210);
  rect(x - 12, gy - 40, 24, 3);
  rect(x - 10, gy - 70, 20, 3);
  rect(x - 8, gy - 100, 16, 3);
  ellipse(x, gy - 140, 12, 8);
  fill(90, 240, 225, 35 + 20 * sin(t * 0.08));
  rect(x - 3, gy - 230, 6, 90);
  const gx = x + 90 + sin(t * 0.02) * 60,
    gyy = 200 + sin(t * 0.04) * 8;
  fill(210, 60, 40);
  arc(gx, gyy, 44, 24, PI, TWO_PI);
  stroke(60);
  strokeWeight(1);
  line(gx - 20, gyy, gx, gyy + 22);
  line(gx + 20, gyy, gx, gyy + 22);
  noStroke();
  fill(60, 100, 200);
  rect(gx - 3, gyy + 24, 6, 10);
  fill(245, 205, 170);
  circle(gx, gyy + 21, 6);
  fill(100, 70, 40);
  rect(gx - 3, gyy + 34, 2.5, 6);
  rect(gx + 0.5, gyy + 34, 2.5, 6);
}
const GAMEART = [
  [gSpacewar, gAsteroids],
  [gCave, gZork, gRogue],
  [gMario, gZelda],
  [gSMW, gSonic, gLttP],
  [gDoom, gTomb, gSM64],
  [gSkyrim, gBotW],
];

/* ---------- zones: each game gets a stretch of road that is its own world ---------- */
const ZONES = [];
MARKS.forEach((list, i) =>
  list.forEach(([title, year], k) => {
    const w = ERA_W / list.length;
    ZONES.push({ i, k, title, year, x0: i * ERA_W + k * w, x1: i * ERA_W + (k + 1) * w });
  }),
);
const GOT = new Set(),
  SC = [1.3, 1.2, 1, 1.25, 1.3, 1.3];

let ACT = { t: -999, z: -1, x: 0, y: 0 },
  JO = 0,
  CURZ = -1;
const ACTS = [
  "shoot",
  "shoot",
  "say",
  "say",
  "say",
  "jump",
  "slash",
  "jump",
  "spin",
  "slash",
  "shoot",
  "pistols",
  "jump",
  "fire",
  "glide",
];
const ACTL = [
  "fire a shot",
  "fire a shot",
  "type a command",
  "type a command",
  "search the room",
  "jump",
  "swing the sword",
  "jump",
  "spin jump",
  "swing the sword",
  "shoot",
  "fire both pistols",
  "jump",
  "shout and watch the dragons",
  "paraglide",
];
const SAY = {
  2: ["> xyzzy", "Nothing happens."],
  3: ["> open mailbox", "A leaflet is inside."],
  4: ["> search", "You find a little gold."],
};
// How many frames since SPACE was last pressed in this zone.
function actAge() {
  return ACT.z === CURZ ? frameCount - ACT.t : 999;
}
// Runs when SPACE is pressed: starts the action for the current game.
function act() {
  const zi = ZONES.findIndex((q) => PX >= q.x0 && PX < q.x1);
  if (zi >= 0) ACT = { t: frameCount, z: zi, x: PX, y: PY };
}
// How high the player is lifted right now (jump, spin, glide).
function jumpOff() {
  if (ACT.z < 0) return 0;
  const type = ACTS[ACT.z],
    a = frameCount - ACT.t;
  if (type === "jump" && a < 40) return sin((PI * a) / 40) * 48;
  if (type === "spin" && a < 36) return sin((PI * a) / 36) * 40;
  if (type === "glide" && a < 120)
    return 46 * constrain(a / 12, 0, 1) * constrain((120 - a) / 20, 0, 1) + sin(a * 0.1) * 3;
  return 0;
}
// Draws the SPACE action effects (shots, sword, typed text...).
function effects(i) {
  const zi = ACT.z;
  if (zi < 0 || ZONES[zi].i !== i) return;
  const type = ACTS[zi],
    age = frameCount - ACT.t,
    E = ERAS[i],
    px = ACT.x - camX,
    py = ACT.y,
    cx = PX - camX;
  noStroke();
  if (type === "shoot" || type === "pistols") {
    for (let k = 0; k < (type === "pistols" ? 2 : 1); k++) {
      const a = age - k * 6;
      if (a < 0 || a > 34) continue;
      const bx = px + 16 + a * 12,
        by = py - 26 + k * 6,
        c = i === 0 ? E.col : [255, 220, 80];
      stroke(c[0], c[1], c[2]);
      strokeWeight(i === 0 ? 1.5 : 3);
      line(bx, by, bx + 8, by);
      noStroke();
      if (a < 4) {
        fill(255, 230, 120, 200);
        circle(px + 18, by, 14);
      }
    }
    if (zi === 1 && age > 30 && age < 46) {
      stroke(E.col[0], E.col[1], E.col[2]);
      strokeWeight(1.5);
      const bx = px + 16 + 34 * 12;
      for (let j = 0; j < 8; j++)
        line(
          bx,
          py - 26,
          bx + cos(j * 0.785) * (age - 30) * 1.6,
          py - 26 + sin(j * 0.785) * (age - 30) * 1.6,
        );
      noStroke();
    }
  } else if (type === "say" && age < 170) {
    const L = SAY[zi];
    textFont("monospace");
    textStyle(BOLD);
    textSize(13);
    textAlign(LEFT, TOP);
    const w = max(...L.map((l) => textWidth(l))) + 20;
    fill(0, 0, 0, 215);
    rect(px - w / 2, py - 104, w, L.length * 18 + 12, 6);
    fill(E.col);
    L.forEach((l, j) =>
      text(
        l.slice(0, constrain(floor((age - j * 16) * 1.2), 0, l.length)),
        px - w / 2 + 10,
        py - 98 + j * 18,
      ),
    );
  } else if (type === "slash" && age < 16) {
    noFill();
    stroke(i === 2 ? color(255) : color(170, 220, 255));
    strokeWeight(4);
    arc(px + 16, py - 24, 60, 60, -1.2 + age * 0.14, 0.1 + age * 0.14);
    noStroke();
  } else if (type === "spin" && age < 36) {
    fill(40, 90, 220);
    circle(cx, PY - JO - 22, 28);
    stroke(255);
    strokeWeight(2);
    noFill();
    arc(cx, PY - JO - 22, 18, 18, age * 0.6, age * 0.6 + 2.2);
    noStroke();
  } else if (type === "glide" && age < 120) {
    fill(220, 70, 50);
    arc(cx, PY - JO - 52, 64, 30, PI, TWO_PI);
    stroke(60);
    strokeWeight(1);
    line(cx - 30, PY - JO - 52, cx - 5, PY - JO - 34);
    line(cx + 30, PY - JO - 52, cx + 5, PY - JO - 34);
    noStroke();
  }
}
// Draws the Skyrim dragon.
function dragon(x, y, s, fire) {
  push();
  translate(x, y);
  scale(s);
  noStroke();
  const wing = (ph, col, ext) => {
    const f = sin(frameCount * 0.12 + ph),
      wx = 6 - ext * 4,
      wy = -10 - 34 * (0.65 + 0.35 * f) * ext;
    const tips = [
      [2.0, 40],
      [2.5, 44],
      [3.0, 40],
      [3.5, 30],
    ].map(([a, l]) => [wx + cos(a + f * 0.2) * l * ext, wy + sin(a + f * 0.2) * l * ext]);
    fill(col[0], col[1], col[2], 215);
    beginShape();
    vertex(8, -9);
    vertex(wx, wy);
    tips.forEach((q) => vertex(q[0], q[1]));
    vertex(-14, -3);
    endShape(CLOSE);
    stroke(20, 16, 24);
    strokeWeight(1.6);
    line(8, -9, wx, wy);
    tips.forEach((q) => line(wx, wy, q[0], q[1]));
    noStroke();
  };
  wing(1.2, [32, 26, 40], 0.8);
  fill(40, 34, 46);
  const P = [
    [-66, 9],
    [-48, 3],
    [-28, -1],
    [-12, -5],
    [6, -10],
    [20, -12],
    [30, -20],
    [40, -28],
    [52, -27],
    [60, -22],
    [54, -16],
    [44, -13],
    [36, -6],
    [26, 2],
    [10, 7],
    [-10, 7],
    [-30, 7],
    [-50, 9],
  ];
  beginShape();
  curveVertex(P[P.length - 1][0], P[P.length - 1][1]);
  P.forEach((q) => curveVertex(q[0], q[1]));
  curveVertex(P[0][0], P[0][1]);
  curveVertex(P[1][0], P[1][1]);
  endShape(CLOSE);
  fill(30, 26, 36);
  triangle(-64, 7, -78, 9, -64, 12);
  triangle(42, -28, 36, -38, 47, -29);
  triangle(8, 6, 16, 6, 12, 16);
  triangle(-14, 6, -6, 6, -10, 15);
  for (let k = 0; k < 7; k++) {
    const px = -28 + k * 8,
      py = -1 + (px + 28) * (-11 / 48);
    triangle(px, py, px + 4, py - 7, px + 8, py + 0.5);
  }
  fill(255, 160, 40);
  circle(53, -24, 2.4);
  wing(0, [52, 42, 62], 1);
  if (fire)
    for (let j = 0; j < 17; j++) {
      const p = j / 16;
      fill(255, 230 - 170 * p, 50, 230 - 200 * p);
      circle(60 + p * 80, -22 + p * p * 50 + sin(frameCount * 0.5 + j) * 3, 5 + p * 12);
    }
  pop();
}

// Where collectible number n sits in zone zi.
function gemSpot(zi, n) {
  const z = ZONES[zi];
  return { x: z.x0 + 120 + (n * (z.x1 - z.x0 - 200)) / 7, y: 345 + ((n * 53 + zi * 31) % 100) };
}
// Draws one collectible. Its look changes with the era.
function gem(x, y, i) {
  const w = abs(cos(frameCount * 0.08)),
    bx = round(x / 4) * 4,
    by = round(y / 4) * 4;
  if (i === 0) {
    stroke(110, 255, 130);
    strokeWeight(1.5);
    noFill();
    quad(x, y - 7, x + 6, y, x, y + 7, x - 6, y);
    noStroke();
    return;
  }
  noStroke();
  if (i === 1) {
    fill(90, 255, 110);
    textFont("monospace");
    textStyle(BOLD);
    textSize(14);
    textAlign(CENTER, CENTER);
    text("$", x, y);
  } else if (i === 2) {
    fill(252, 188, 60);
    rect(bx - 4, by - 8, 8, 16);
    fill(255, 240, 160);
    rect(bx - 4, by - 8, 4, 8);
  } else if (i === 3) {
    fill(240, 190, 40);
    ellipse(x, y, 4 + 10 * w, 14);
    fill(255, 245, 170);
    ellipse(x - 1, y - 2, 2 + 4 * w, 8);
  } else if (i === 4) {
    fill(250, 210, 40);
    quad(x - 8 * w - 1, y - 8, x + 8 * w + 1, y - 8, x + 8 * w + 1, y + 8, x - 8 * w - 1, y + 8);
    fill(210, 160, 20);
    triangle(x, y - 8, x + 8 * w + 1, y - 8, x + 8 * w + 1, y + 8);
  } else {
    fill(255, 220, 90, 60);
    circle(x, y, 26);
    fill(255, 220, 90, 110);
    circle(x, y, 17);
    fill(255, 236, 150);
    circle(x, y, 9);
  }
}

// Draws every game's scenery, the dragon, and the collectibles for one era.
function layer(i) {
  ZONES.forEach((z, zi) => {
    if (z.i !== i) return;
    CURZ = zi;
    const single = z.title.indexOf("Breath") >= 0;
    for (
      let n = 0, wx = single ? (z.x0 + z.x1) / 2 : z.x0 + 200;
      single ? n < 1 : wx < z.x1 - 100;
      n++, wx += 360
    ) {
      const sx = wx - camX;
      if (sx < -260 || sx > W + 260) continue;
      if (i >= 3) {
        noStroke();
        fill(0, 0, 0, 50);
        ellipse(sx, HOR + 6, 220 * SC[i], 16);
      }
      push();
      translate(sx, HOR);
      scale((i === 1 ? 1 : n % 2 ? -1 : 1) * SC[i], SC[i]);
      translate(-sx, -HOR);
      GAMEART[i][z.k](sx);
      pop();
    }
    if (z.title.indexOf("Skyrim") >= 0) {
      const f = frameCount,
        nx = constrain((noise(f * 0.004) - 0.2) / 0.6, 0, 1),
        ny = constrain((noise(f * 0.006 + 50) - 0.2) / 0.6, 0, 1),
        dir = noise(f * 0.004 + 0.03) >= noise(f * 0.004) ? 1 : -1;
      push();
      translate(z.x0 + 100 + nx * (z.x1 - z.x0 - 200) - camX, 150 + ny * 90);
      scale(dir, 1);
      dragon(0, 0, 1.15, actAge() < 50);
      pop();
    }
    for (let n = 0; n < 8; n++) {
      if (GOT.has(zi + "-" + n)) continue;
      const g = gemSpot(zi, n),
        sx = g.x - camX;
      if (sx > -20 && sx < W + 20) gem(sx, g.y, i);
    }
  });
}

// Draws the glowing line where each game's zone begins.
function front(i) {
  noStroke();
  const E = ERAS[i];
  ZONES.forEach((z) => {
    if (z.i !== i) return;
    const sx = z.x0 - camX;
    if (sx < -20 || sx > W + 20) return;
    fill(
      E.col[0],
      E.col[1],
      E.col[2],
      60 + 40 * sin(frameCount * 0.15) + (abs(PX - z.x0) < 30 ? 100 : 0),
    );
    rect(sx - 3, 150, 6, 330);
    fill(E.col[0], E.col[1], E.col[2], 25);
    rect(sx - 14, 150, 28, 330);
  });
}

// Picks up any collectible the player is touching.
function collect() {
  ZONES.forEach((z, zi) => {
    if (PX < z.x0 - 60 || PX > z.x1 + 60) return;
    for (let n = 0; n < 8; n++) {
      const key = zi + "-" + n;
      if (GOT.has(key)) continue;
      const g = gemSpot(zi, n);
      if (abs(PX - g.x) < 22 && abs(PY - g.y) < 26) GOT.add(key);
    }
  });
}

// p5 runs this once: makes the canvas and puts it in the #stage box.
function setup() {
  createCanvas(W, H).parent("stage");
}

// Draws the current era, and blends into the next one at an era border.
function drawScene() {
  let i = floor(constrain(PX / ERA_W, 0, N - 0.001)),
    nx = -1,
    t = 0;
  for (let b = 1; b < N; b++)
    if (abs(PX - b * ERA_W) < ZONE) {
      i = b - 1;
      nx = b;
      t = (PX - b * ERA_W + ZONE) / (2 * ZONE);
    }
  ERAS[i].draw(camX);
  front(i);
  effects(i);
  if (nx < 0) return i;
  const ctx = drawingContext,
    seed = floor(frameCount / 4);
  ctx.save();
  ctx.beginPath();
  for (let y = 0; y < H; y += 20) if (((y * 7 + seed * 13) % 17) / 17 < t) ctx.rect(0, y, W, 20);
  ctx.clip();
  ERAS[nx].draw(camX);
  front(nx);
  effects(nx);
  ctx.restore();
  return t < 0.5 ? i : nx;
}

// Draws the text on top: era name, years, game title, SPACE hint, score.
function drawHUD(i) {
  const E = ERAS[i],
    u = constrain((PX - i * ERA_W) / ERA_W, 0, 0.999);
  noStroke();
  textFont(E.font);
  textStyle(E.bold ? BOLD : NORMAL);
  fill(0, 150);
  rect(16, 16, 340, 62, 8);
  fill(E.col);
  textAlign(LEFT, TOP);
  textSize(22);
  text(E.name, 30, 24);
  textSize(14);
  text("Popular: " + E.years, 30, 54);
  const z = ZONES.find((q) => PX >= q.x0 && PX < q.x1);
  if (z) {
    const s = "Now in: " + z.title + " (" + z.year + ")";
    textSize(15);
    const w = textWidth(s) + 28;
    fill(0, 150);
    rect(W / 2 - w / 2, 84, w, 30, 8);
    fill(E.col);
    textAlign(CENTER, CENTER);
    text(s, W / 2, 99);
    const d = PX - z.x0;
    if (d < 260) {
      const a = 255 * (1 - d / 260);
      fill(0, 0, 0, a * 0.55);
      rect(W / 2 - 250, 140, 500, 86, 12);
      fill(E.col[0], E.col[1], E.col[2], a);
      textAlign(CENTER, CENTER);
      textSize(z.title.length > 34 ? 22 : z.title.length > 22 ? 26 : 32);
      text(z.title, W / 2, 170);
      textSize(16);
      text(z.year, W / 2, 206);
    }
  }
  if (z) {
    const s2 = "SPACE: " + ACTL[ZONES.indexOf(z)];
    textSize(15);
    const w2 = textWidth(s2) + 28;
    fill(0, 150);
    rect(W / 2 - w2 / 2, H - 46, w2, 30, 8);
    fill(E.col);
    textAlign(CENTER, CENTER);
    text(s2, W / 2, H - 31);
  }
  fill(255, 255, 255, 70);
  rect(W - 156, 24, 120, 6, 3);
  fill(E.col);
  rect(W - 156, 24, (120 * PX) / WORLD, 6, 3);
  fill(0, 150);
  rect(W - 176, 36, 150, 26, 8);
  fill(E.col);
  textAlign(RIGHT, CENTER);
  textSize(14);
  text("Collected: " + GOT.size, W - 36, 49);
  if (PX > WORLD - 220) {
    fill(0, 160);
    rect(W / 2 - 190, 124, 380, 34, 8);
    fill(E.col);
    textSize(15);
    textAlign(CENTER, CENTER);
    text("The road keeps going. Press R to walk it again.", W / 2, 141);
  }
}

// The dark title screen at the start.
function drawIntro() {
  noStroke();
  fill(10, 10, 18, 200);
  rect(0, 0, W, H);
  textFont("system-ui, sans-serif");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  fill(255);
  textSize(32);
  text("Gaming through the ages", W / 2, H / 2 - 50);
  textStyle(NORMAL);
  textSize(16);
  fill(215);
  text("A walk through the looks of video games, from the oldest to today.", W / 2, H / 2);
  fill(255, 226, 120);
  textStyle(BOLD);
  text(
    "Click here or press any key, then walk right with the arrow keys, and press SPACE in each game",
    W / 2,
    H / 2 + 48,
  );
}

// p5 runs this about 60 times a second: move, then draw everything.
function draw() {
  moving = false;
  if (state === "walk") {
    const dx = (keyIsDown(RIGHT_ARROW) ? 1 : 0) - (keyIsDown(LEFT_ARROW) ? 1 : 0),
      dy = (keyIsDown(DOWN_ARROW) ? 1 : 0) - (keyIsDown(UP_ARROW) ? 1 : 0);
    PX = constrain(PX + dx * 2.6, 60, WORLD - 60);
    PY = constrain(PY + dy * 2, 330, 450);
    moving = dx !== 0 || dy !== 0;
  }
  collect();
  JO = jumpOff();
  camX = floor(constrain(PX - 300, 0, WORLD - W));
  drawHUD(drawScene());
  if (state === "intro") drawIntro();
}

// Puts the player back at the start.
function restart() {
  PX = 120;
  PY = 400;
  state = "walk";
  GOT.clear();
  ACT = { t: -999, z: -1, x: 0, y: 0 };
  if (document.activeElement) document.activeElement.blur();
}
// p5 runs this whenever a key is pressed.
function keyPressed() {
  if (state === "intro") state = "walk";
  else if (keyCode === 32) act();
  if (key === "r" || key === "R") restart();
  return ![32, 37, 38, 39, 40].includes(keyCode);
}
// p5 runs this when the mouse is clicked.
function mousePressed() {
  if (state === "intro") state = "walk";
}