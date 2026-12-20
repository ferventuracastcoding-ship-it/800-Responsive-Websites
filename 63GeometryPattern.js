<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>50 Pattern Geometry Visualizer</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #10151b;
  color: #f3eee2;
  font-family: Arial, sans-serif;
}

header {
  text-align: center;
  padding: 24px 12px;
  background: linear-gradient(120deg,#172c37,#263c42,#171d27);
  border-bottom: 2px solid #c9a96e;
}

h1 {
  color: #e5c58b;
  letter-spacing: 2px;
  margin-bottom: 8px;
}

header p {
  color: #b9c7c5;
}

.layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 15px;
  padding: 15px;
  max-width: 1500px;
  margin: auto;
}

.panel {
  background: #1b252c;
  border: 1px solid #53646a;
  border-radius: 12px;
  padding: 14px;
}

.panel h2 {
  color: #e5c58b;
  font-size: 17px;
}

.pattern-grid {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 7px;
  max-height: 650px;
  overflow-y: auto;
}

button {
  background: #293940;
  border: 1px solid #65777a;
  border-radius: 7px;
  padding: 10px 6px;
  color: #f4e8cf;
  cursor: pointer;
  font-size: 12px;
  transition: .2s;
}

button:hover {
  background: #a77c43;
  color: white;
  transform: translateY(-2px);
}

button.active {
  background: #c29b5d;
  color: #151b1d;
  border-color: #f4d69b;
}

.canvas-panel {
  min-width: 0;
  text-align: center;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}

canvas {
  display: block;
  width: 100%;
  max-width: 950px;
  height: auto;
  aspect-ratio: 1 / 1;
  margin: auto;
  border: 2px solid #b69a6c;
  border-radius: 10px;
  background: #101820;
}

.status {
  color: #d8bd87;
  margin-top: 12px;
  font-size: 13px;
}

input[type="range"] {
  width: 100%;
  accent-color: #d4ad6c;
}

@media(max-width:800px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .pattern-grid {
    grid-template-columns: repeat(5,1fr);
    max-height: 250px;
  }
}
</style>
</head>

<body>

<header>
  <h1>✧ GEOMETRY PATTERN LAB ✧</h1>
  <p>50 Patterns • Seven Planets • Sacred Geometry • Architectural Art</p>
</header>

<div class="layout">

  <section class="panel">
    <h2>50 Pattern Library</h2>
    <div class="pattern-grid" id="patternButtons"></div>
  </section>

  <section class="panel canvas-panel">

    <div class="toolbar">
      <button onclick="randomPattern()">Random Pattern</button>
      <button onclick="toggleAnimation()" id="animateButton">Pause Animation</button>
      <button onclick="drawPlanets()">7 Planets</button>
      <button onclick="drawTiles()">Tile Pattern</button>
      <button onclick="drawChurch()">Church Window</button>
      <button onclick="drawCube()">12-Gate Cube</button>
      <button onclick="resetDrawing()">Reset</button>
    </div>

    <label>Geometry complexity</label>
    <input type="range" id="complexity" min="3" max="48" value="12">

    <label>Animation speed</label>
    <input type="range" id="speed" min="1" max="10" value="4">

    <canvas id="art" width="900" height="900"></canvas>

    <div class="status" id="status">
      SELECT A GEOMETRIC PATTERN TO BEGIN
    </div>
  </section>

</div>

<script>
const canvas = document.getElementById("art");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;
const cx = W/2;
const cy = H/2;

let currentPattern = 0;
let angle = 0;
let running = true;
let mode = "pattern";
let frame = 0;

const colors = [
  "#e6c88e",
  "#d47d53",
  "#7bc4bd",
  "#8c9bd0",
  "#d9e4d8",
  "#a47ac2",
  "#e8a7a7"
];

const names = [
 "Mandala","Flower Geometry","Sacred Circles","Star Polygon",
 "Spiral Galaxy","Hexagon Grid","Triangle Web","Diamond Grid",
 "Sunburst","Concentric Rings","Lotus Design","Eight-Point Star",
 "Twelve-Point Star","Geometric Flower","Interlocking Circles",
 "Rotating Squares","Circle Lattice","Pentagon Flower","Fractal Rings",
 "Kaleidoscope","Wave Geometry","Golden Spiral","Snowflake",
 "Crystal Structure","Radial Web","Polygon Rings","Celtic Cross",
 "Geometric Crown","Circle Petals","Star Mandala",
 "Orbit Geometry","Sacred Grid","Octagon Design","Spiral Flower",
 "Nested Triangles","Rose Geometry","Diamond Mandala",
 "Infinite Rings","Celestial Wheel","Sun Geometry",
 "Tile Mosaic","Cathedral Rose","Seven Planets",
 "Twelve-Gate Cube","Gothic Arches","Crystal Mandala",
 "Interwoven Stars","Rotating Polygon","Flower Lattice",
 "Grand Geometry"
];

// Generate the 50 pattern buttons.
const buttonContainer = document.getElementById("patternButtons");

names.forEach((name,i)=>{
  const button = document.createElement("button");
  button.textContent = `${String(i+1).padStart(2,"0")} ${name}`;
  button.onclick = ()=>selectPattern(i);
  button.id = "pattern"+i;
  buttonContainer.appendChild(button);
});

function background() {
  const gradient = ctx.createRadialGradient(cx,cy,20,cx,cy,650);
  gradient.addColorStop(0,"#263b43");
  gradient.addColorStop(1,"#0b1119");
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,W,H);
}

function line(x1,y1,x2,y2,color,width=2) {
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.beginPath();
  ctx.moveTo(x1,y1);
  ctx.lineTo(x2,y2);
  ctx.stroke();
}

function circle(x,y,r,color,width=2,fill=false) {
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  if(fill) {
    ctx.fillStyle=color;
    ctx.fill();
  } else {
    ctx.stroke();
  }
}

function polygon(x,y,r,sides,rotation,color,width=2) {
  ctx.beginPath();

  for(let i=0;i<=sides;i++){
    const a = rotation+i*Math.PI*2/sides;
    const px=x+Math.cos(a)*r;
    const py=y+Math.sin(a)*r;

    if(i===0) ctx.moveTo(px,py);
    else ctx.lineTo(px,py);
  }

  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.stroke();
}

function star(x,y,r,points,color) {
  ctx.beginPath();

  for(let i=0;i<points*2;i++){
    const a=-Math.PI/2+i*Math.PI/points;
    const radius=i%2===0?r:r*.45;
    const px=x+Math.cos(a)*radius;
    const py=y+Math.sin(a)*radius;

    if(i===0) ctx.moveTo(px,py);
    else ctx.lineTo(px,py);
  }

  ctx.closePath();
  ctx.strokeStyle=color;
  ctx.lineWidth=2;
  ctx.stroke();
}

function flower(x,y,r,petals,color) {
  for(let i=0;i<petals;i++){
    const a=i*Math.PI*2/petals;
    const px=x+Math.cos(a)*r*.53;
    const py=y+Math.sin(a)*r*.53;
    circle(px,py,r*.35,color,2);
  }
  circle(x,y,r*.25,color,2);
}

function drawPattern(id) {
  background();

  const n=Number(document.getElementById("complexity").value);
  const r=270;
  const c=colors[id%colors.length];
  const rot=angle;

  switch(id) {

    case 0:
    case 9:
    case 29:
    case 38:
      for(let i=1;i<=n;i++){
        circle(cx,cy,i*r/n,c,2);
      }
      for(let i=0;i<n;i++){
        const a=i*Math.PI*2/n+rot;
        line(cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,c,1);
      }
      break;

    case 1:
    case 10:
    case 13:
    case 28:
    case 33:
    case 47:
      for(let i=0;i<3;i++){
        flower(cx,cy,100+i*75,n,c);
      }
      break;

    case 2:
    case 14:
    case 16:
    case 36:
    case 37:
      for(let i=0;i<n;i++){
        const a=i*Math.PI*2/n+rot;
        const x=cx+Math.cos(a)*100;
        const y=cy+Math.sin(a)*100;
        circle(x,y,150,c,2);
      }
      circle(cx,cy,250,c,3);
      break;

    case 3:
    case 11:
    case 12:
    case 17:
    case 25:
    case 32:
      for(let i=0;i<n;i++){
        star(cx,cy,250-i*3,5+i%8,c);
        ctx.save();
        ctx.translate(cx,cy);
        ctx.rotate(i*Math.PI/n+rot);
        polygon(0,0,220-i*8,4,Math.PI/4,c,1.5);
        ctx.restore();
      }
      break;

    case 4:
    case 18:
    case 19:
    case 20:
    case 21:
    case 33:
      for(let i=0;i<100;i++){
        const a=i*.18+rot;
        const radius=i*2.5;
        circle(cx+Math.cos(a)*radius,cy+Math.sin(a)*radius,5,c,2);
      }
      break;

    case 5:
    case 6:
    case 7:
    case 15:
    case 22:
    case 23:
    case 24:
    case 26:
    case 30:
    case 31:
    case 34:
    case 35:
    case 39:
    case 44:
    case 45:
    case 46:
    case 48:
    case 49:
      for(let y=100;y<850;y+=90){
        for(let x=100;x<850;x+=90){
          polygon(x,y,35,4,rot,c);
          circle(x,y,13,c,1);
          if(id%2===0) star(x,y,28,8,c);
        }
      }
      break;

    case 8:
      for(let i=0;i<100;i++){
        const a=i*Math.PI*2/100+rot;
        line(cx,cy,cx+Math.cos(a)*300,cy+Math.sin(a)*300,c,2);
      }
      circle(cx,cy,60,c,3);
      break;

    case 27:
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        line(cx,cy,cx+Math.cos(a)*280,cy+Math.sin(a)*280,c,4);
      }
      star(cx,cy,200,12,c);
      break;

    case 40:
      drawTiles(false);
      return;

    case 41:
      drawChurch();
      return;

    case 42:
      drawCube();
      return;

    case 43:
      drawChurch();
      return;

    default:
      for(let i=0;i<n;i++){
        polygon(cx,cy,250-i*10,3+i%9,rot+i*.1,c);
      }
  }

  circle(cx,cy,8,"#fff0ca",2);
}

function drawPlanets() {
  mode="planets";
  background();

  const planets=[
    {name:"Mercury",r:22,c:"#9c9890",orbit:85},
    {name:"Venus",r:33,c:"#d9ae70",orbit:155},
    {name:"Earth",r:38,c:"#4d9cd3",orbit:225},
    {name:"Mars",r:29,c:"#c66d4e",orbit:300},
    {name:"Jupiter",r:62,c:"#d7a77e",orbit:390},
    {name:"Saturn",r:49,c:"#d5c28a",orbit:475},
    {name:"Neptune",r:43,c:"#517fd2",orbit:550}
  ];

  // Central sun.
  const sun=ctx.createRadialGradient(cx,cy,10,cx,cy,65);
  sun.addColorStop(0,"#fff9c4");
  sun.addColorStop(1,"#e69a3e");
  circle(cx,cy,65,"#f5c36b",3,true);
  ctx.fillStyle=sun;
  ctx.fill();

  planets.forEach((p,i)=>{
    circle(cx,cy,p.orbit,"#71858a",1);

    const a=i*2.4+angle;
    const x=cx+Math.cos(a)*p.orbit;
    const y=cy+Math.sin(a)*p.orbit;

    const g=ctx.createRadialGradient(x-p.r*.3,y-p.r*.3,2,x,y,p.r);
    g.addColorStop(0,"#fff4d3");
    g.addColorStop(.35,p.c);
    g.addColorStop(1,"#111b24");

    ctx.beginPath();
    ctx.arc(x,y,p.r,0,Math.PI*2);
    ctx.fillStyle=g;
    ctx.fill();

    if(p.name==="Saturn"){
      ctx.beginPath();
      ctx.ellipse(x,y,p.r*1.7,p.r*.5,-.3,0,Math.PI*2);
      ctx.strokeStyle="#e4d1a1";
      ctx.lineWidth=5;
      ctx.stroke();
    }

    ctx.fillStyle="#f5e5c5";
    ctx.font="16px Arial";
    ctx.textAlign="center";
    ctx.fillText(p.name,x,y+p.r+22);
  });

  document.getElementById("status").textContent=
    "SEVEN PLANETARY BODIES • ORBITAL GEOMETRY";
}

function drawTiles(animated=true) {
  mode="tiles";
  background();

  const size=100;

  for(let y=0;y<900;y+=size){
    for(let x=0;x<900;x+=size){
      const i=Math.floor(x/size)+Math.floor(y/size);
      const color=colors[i%colors.length];

      ctx.save();
      ctx.translate(x+size/2,y+size/2);
      ctx.rotate(animated?angle:0);

      polygon(0,0,45,8,Math.PI/8,color,2);
      polygon(0,0,32,4,Math.PI/4,color,2);
      star(0,0,27,8,color);
      circle(0,0,9,color,2);

      ctx.restore();
    }
  }

  document.getElementById("status").textContent=
    "GEOMETRIC TILE MOSAIC • REPEATING ARCHITECTURAL DESIGN";
}

function drawChurch() {
  mode="church";
  background();

  // Large Gothic-style circular rose window.
  circle(cx,cy,340,"#e5c58b",9);
  circle(cx,cy,310,"#91a9a7",3);
  circle(cx,cy,260,"#d8b477",5);

  // Radial window divisions.
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12+angle*.2;
    const x=cx+Math.cos(a)*310;
    const y=cy+Math.sin(a)*310;

    line(cx,cy,x,y,"#c9a66c",3);

    const px=cx+Math.cos(a)*215;
    const py=cy+Math.sin(a)*215;

    circle(px,py,52,"#83a5a5",2);
    circle(px,py,37,"#e2bd82",2);
  }

  // Central rose.
  flower(cx,cy,180,12,"#e4c58d");
  star(cx,cy,125,12,"#e8d6aa");
  circle(cx,cy,65,"#d6b16f",5);
  circle(cx,cy,35,"#9cb8b4",4);

  // Outer arch-like tracery.
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(-35,-310);
    ctx.quadraticCurveTo(-100,-390,0,-420);
    ctx.quadraticCurveTo(100,-390,35,-310);
    ctx.strokeStyle="#dfbd83";
    ctx.lineWidth=3;
    ctx.stroke();
    ctx.restore();
  }

  document.getElementById("status").textContent=
    "GOTHIC CATHEDRAL ROSE WINDOW • 24 RADIAL SECTIONS";
}

function drawCube() {
  mode="cube";
  background();

  // Draw a perspective cube using eight vertices.
  const s=180;
  const vertices=[
    [-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],
    [-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s]
  ];

  const projected=vertices.map(v=>{
    let [x,y,z]=v;

    const a=angle*.5;
    const b=angle*.35;

    const x1=x*Math.cos(a)-z*Math.sin(a);
    const z1=x*Math.sin(a)+z*Math.cos(a);

    const y1=y*Math.cos(b)-z1*Math.sin(b);
    const z2=y*Math.sin(b)+z1*Math.cos(b);

    const perspective=650/(650+z2);

    return [
      cx+x1*perspective,
      cy+y1*perspective
    ];
  });

  const edges=[
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];

  edges.forEach(([a,b])=>{
    line(
      projected[a][0],projected[a][1],
      projected[b][0],projected[b][1],
      "#d8b77e",4
    );
  });

  // Twelve gates positioned around the cube's edges.
  edges.forEach(([a,b],i)=>{
    const x=(projected[a][0]+projected[b][0])/2;
    const y=(projected[a][1]+projected[b][1])/2;

    circle(x,y,20,colors[i%7],3);
    circle(x,y,11,"#e8d6ad",2);

    ctx.fillStyle="#fff1d2";
    ctx.font="bold 14px Arial";
    ctx.textAlign="center";
    ctx.fillText(String(i+1),x,y+5);
  });

  // Gate title.
  ctx.fillStyle="#e7ca91";
  ctx.font="bold 24px Arial";
  ctx.textAlign="center";
  ctx.fillText("THE TWELVE GATES",cx,810);

  document.getElementById("status").textContent=
    "ROTATING 3D CUBE • 12 DECORATIVE GATE MARKERS";
}

function selectPattern(id) {
  currentPattern=id;
  mode="pattern";

  document.querySelectorAll(".pattern-grid button")
    .forEach(b=>b.classList.remove("active"));

  document.getElementById("pattern"+id).classList.add("active");

  drawPattern(id);

  document.getElementById("status").textContent=
    `PATTERN ${id+1} / 50: ${names[id].toUpperCase()}`;
}

function randomPattern() {
  selectPattern(Math.floor(Math.random()*50));
}

function resetDrawing() {
  angle=0;
  currentPattern=0;
  selectPattern(0);
}

function toggleAnimation() {
  running=!running;
  document.getElementById("animateButton").textContent=
    running?"Pause Animation":"Resume Animation";
}

function animate() {
  if(running) {
    angle+=Number(document.getElementById("speed").value)*.002;
    frame++;

    if(mode==="pattern") drawPattern(currentPattern);
    if(mode==="planets") drawPlanets();
    if(mode==="tiles") drawTiles();
    if(mode==="church") drawChurch();
    if(mode==="cube") drawCube();
  }

  requestAnimationFrame(animate);
}

// Start the visualizer.
selectPattern(0);
animate();
</script>

</body>
</html>
