
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mars Mission Control IDE 2.0</title>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

<style>
:root {
    --gray: #b9b9b9;
    --gray2: #d3d3d3;
    --dark: #252525;
    --border: #777;
    --orange: #c65f36;
    --yellow: #ffdf48;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: #aaa;
    font-family: Consolas, monospace;
    color: #222;
}

/* HEADER */

header {
    background: linear-gradient(#dedede,#aaa);
    border-bottom: 2px solid #777;
    padding: 13px;
}

.header-row {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

header h2 {
    margin: 0;
    font-size: 19px;
}

/* MENU */

nav {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
    margin-top: 12px;
}

nav button {
    background: #c9c9c9;
    border: 1px solid #777;
    padding: 8px 14px;
    cursor: pointer;
    font-family: inherit;
}

nav button:hover {
    background: white;
}

/* MAIN */

.container {
    padding: 14px;
}

.dashboard {
    display: grid;
    grid-template-columns: 225px minmax(0,1fr);
    gap: 12px;
}

.panel {
    background: var(--gray2);
    border: 1px solid #777;
    padding: 12px;
    min-width: 0;
}

.panel-title {
    font-weight: bold;
    border-bottom: 1px solid #888;
    padding-bottom: 9px;
    margin-bottom: 12px;
}

/* PROJECT EXPLORER */

.tree {
    font-size: 12px;
    line-height: 2;
}

.tree div {
    cursor: pointer;
}

.tree div:hover {
    background: #eee;
}

/* 3D VIEWPORT */

.viewport {
    background: #050609;
    border: 3px solid #555;
    height: 450px;
    position: relative;
    overflow: hidden;
}

#marsCanvas {
    width: 100%;
    height: 100%;
    display: block;
}

.viewport-label {
    position: absolute;
    top: 12px;
    left: 14px;
    color: #ffdc53;
    font-size: 12px;
    pointer-events: none;
    line-height: 1.8;
}

.viewport-bottom {
    position: absolute;
    bottom: 12px;
    left: 14px;
    right: 14px;
    display: flex;
    justify-content: space-between;
    color: #ffdc53;
    font-size: 11px;
    pointer-events: none;
}

/* BUTTONS */

.controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 12px 0;
}

.cool-btn {
    background: linear-gradient(#eee,#999);
    border: 1px solid #555;
    border-radius: 3px;
    padding: 11px 14px;
    font-family: inherit;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 0 #555;
    transition: .12s;
}

.cool-btn:hover {
    background: linear-gradient(#fff,#d6a17e);
}

.cool-btn:active {
    transform: translateY(4px);
    box-shadow: none;
}

.cool-btn.orange {
    background: linear-gradient(#f0a16d,#ae492a);
    color: #fff;
}

.cool-btn.active {
    outline: 2px solid #a94c2b;
}

/* DESTINATIONS */

.destinations {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 8px;
}

.destination {
    background: linear-gradient(#ddd,#999);
    padding: 12px 5px;
    border: 1px solid #555;
    font-family: inherit;
    cursor: pointer;
    box-shadow: 0 3px 0 #555;
    font-size: 12px;
    font-weight: bold;
}

.destination:hover,
.destination.active {
    background: #d77e53;
    color: white;
}

/* TELEMETRY */

.stats {
    display: grid;
    grid-template-columns: repeat(4,1fr);
    gap: 8px;
    margin: 12px 0;
}

.stat {
    background: #ccc;
    border: 1px solid #888;
    padding: 12px;
    font-size: 11px;
}

.stat strong {
    display: block;
    color: #a94c2b;
    font-size: 20px;
    margin-top: 7px;
}

/* PROGRESS */

.progress {
    background: #333;
    height: 13px;
    margin: 10px 0;
}

.progress-fill {
    background: linear-gradient(90deg,#d55c31,#ffda63);
    height: 100%;
    width: 0%;
    transition: width .15s;
}

/* TERMINAL */

.terminal {
    background: #050505;
    color: #ffdf4e;
    border: 2px solid #555;
    padding: 14px;
    margin-top: 12px;
    min-height: 115px;
    font-size: 12px;
    line-height: 1.8;
}

.terminal h3 {
    margin-top: 0;
}

#logs {
    max-height: 115px;
    overflow-y: auto;
}

/* CODE EDITOR */

.editor {
    background: #202124;
    color: #eee;
    padding: 15px;
    overflow-x: auto;
    margin-top: 12px;
}

.editor h3 {
    color: #ffdf4e;
}

.editor pre {
    line-height: 1.7;
    font-size: 12px;
    white-space: pre-wrap;
}

.green { color: #a5d6a7; }
.blue { color: #82b1ff; }
.purple { color: #ce93d8; }
.orange-text { color: #ffab91; }

/* STATUS */

.status {
    color: #24753c;
    font-weight: bold;
}

footer {
    padding: 15px;
    text-align: center;
    background: #aaa;
    border-top: 2px solid #777;
    margin-top: 15px;
}

@media(max-width:850px) {
    .dashboard {
        grid-template-columns: 1fr;
    }

    .stats {
        grid-template-columns: repeat(2,1fr);
    }
}

@media(max-width:550px) {
    .destinations {
        grid-template-columns: repeat(2,1fr);
    }

    .viewport {
        height: 340px;
    }
}
</style>
</head>

<body>

<header>
    <div class="header-row">
        <h2>🚀 MARS MISSION CONTROL IDE 2.0</h2>
        <span>THREE.JS SPACE EXPLORATION</span>
    </div>

    <nav>
        <button onclick="resetAll()">File ▾</button>
        <button onclick="selectDestination('Olympus Mons')">Mars ▾</button>
        <button onclick="startLanding()">Run ▾</button>
        <button onclick="toggleRotation()">View ▾</button>
        <button onclick="resetAll()">Reset</button>
    </nav>
</header>

<div class="container">

<div class="dashboard">

    <!-- LEFT EXPLORER -->

    <aside class="panel">

        <div class="panel-title">PROJECT EXPLORER</div>

        <div class="tree">
            <div>📁 Mars-Mission-IDE</div>
            <div> ├── 📁 ThreeJS</div>
            <div> │ ├── MarsGlobe.js</div>
            <div> │ ├── Atmosphere.js</div>
            <div> │ └── Stars.js</div>
            <div> ├── 📁 Starship</div>
            <div> │ ├── Starship.js</div>
            <div> │ ├── Engines.js</div>
            <div> │ └── Landing.js</div>
            <div> ├── 📁 Destinations</div>
            <div> │ ├── Craters.js</div>
            <div> │ ├── Olympus.js</div>
            <div> │ └── Valles.js</div>
            <div> └── MissionControl.js</div>
        </div>

        <hr>

        <div class="panel-title">SYSTEM STATUS</div>

        <p>Three.js: <span class="status">ONLINE</span></p>
        <p>Graphics: <span class="status">ACTIVE</span></p>
        <p>Starship: <span id="shipStatus">STANDBY</span></p>
        <p>Navigation: ONLINE</p>

        <hr>

        <div class="panel-title">CAMERA</div>

        <button class="cool-btn" onclick="zoomIn()">＋ ZOOM</button>
        <button class="cool-btn" onclick="zoomOut()">－ ZOOM</button>
        <button class="cool-btn" onclick="resetCamera()">RESET CAMERA</button>

    </aside>

    <!-- MAIN WORKSPACE -->

    <main>

        <section class="panel">

            <div class="panel-title">
                3D MARS GLOBE | INTERACTIVE VIEWPORT
            </div>

            <div class="viewport" id="viewport">

                <canvas id="marsCanvas"></canvas>

                <div class="viewport-label">
                    MARS PLANETARY SYSTEM<br>
                    OBJECT: MARS-001<br>
                    RENDER: THREE.JS<br>
                    CAMERA: ORBITAL
                </div>

                <div class="viewport-bottom">
                    <span id="viewStatus">PLANET ROTATION: ON</span>
                    <span>MISSION CONTROL</span>
                </div>

            </div>

            <div class="controls">
                <button class="cool-btn" onclick="toggleRotation()">
                    ↻ ROTATE MARS
                </button>

                <button class="cool-btn" onclick="resetCamera()">
                    ◉ RESET VIEW
                </button>

                <button class="cool-btn" onclick="showPlanet()">
                    🌎 PLANET VIEW
                </button>

                <button class="cool-btn orange" onclick="showLandingView()">
                    🚀 STARSHIP VIEW
                </button>
            </div>

        </section>

        <!-- DESTINATIONS -->

        <section class="panel" style="margin-top:12px;">

            <div class="panel-title">MARS DESTINATION SELECTOR</div>

            <div class="destinations">

                <button class="destination"
                onclick="selectDestination('South Pole')">
                    SOUTH POLE
                </button>

                <button class="destination"
                onclick="selectDestination('North Pole')">
                    NORTH POLE
                </button>

                <button class="destination active"
                onclick="selectDestination('Olympus Mons')">
                    OLYMPUS MONS
                </button>

                <button class="destination"
                onclick="selectDestination('Valles Marineris')">
                    VALLES MARINERIS
                </button>

                <button class="destination"
                onclick="selectDestination('Gale Crater')">
                    GALE CRATER
                </button>

                <button class="destination"
                onclick="selectDestination('Jezero Crater')">
                    JEZERO CRATER
                </button>

            </div>

            <div style="margin-top:14px;">
                <strong id="destinationName">OLYMPUS MONS</strong>
                <p id="destinationInfo">
                    Largest known volcano in the solar system.
                </p>
                <span id="coordinates">18.65° N, 226.2° E</span>
            </div>

        </section>

        <!-- STARSHIP SIMULATION -->

        <section class="panel" style="margin-top:12px;">

            <div class="panel-title">
                STARSHIP LANDING SIMULATION
            </div>

            <div class="stats">

                <div class="stat">
                    ALTITUDE
                    <strong id="altitude">1200 km</strong>
                </div>

                <div class="stat">
                    VELOCITY
                    <strong id="velocity">0 km/h</strong>
                </div>

                <div class="stat">
                    FUEL
                    <strong id="fuel">100%</strong>
                </div>

                <div class="stat">
                    ENGINE
                    <strong id="engine">OFF</strong>
                </div>

            </div>

            <p>LANDING PROGRESS</p>

            <div class="progress">
                <div class="progress-fill" id="landingProgress"></div>
            </div>

            <div class="controls">

                <button class="cool-btn orange"
                onclick="startLanding()">
                    🚀 START LANDING
                </button>

                <button class="cool-btn"
                onclick="pauseLanding()">
                    ⏸ PAUSE
                </button>

                <button class="cool-btn"
                onclick="resumeLanding()">
                    ▶ RESUME
                </button>

                <button class="cool-btn"
                onclick="resetLanding()">
                    ↻ RESET
                </button>

            </div>

            <div class="controls">

                <button class="cool-btn"
                onclick="setSpeed(0.5)">
                    SLOW MOTION
                </button>

                <button class="cool-btn"
                onclick="setSpeed(1)">
                    NORMAL SPEED
                </button>

                <button class="cool-btn"
                onclick="setSpeed(2)">
                    FAST SPEED
                </button>

                <button class="cool-btn"
                onclick="setSpeed(4)">
                    TURBO
                </button>

            </div>

            <p>
                Simulation speed:
                <strong id="speedLabel">1x</strong>
            </p>

        </section>

        <!-- TERMINAL -->

        <section class="terminal">

            <h3>STARSHIP MISSION TERMINAL</h3>

            <div id="logs">
                > Mars Mission Control initialized.<br>
                > Three.js renderer online.<br>
                > Starship awaiting landing command.
            </div>

        </section>

        <!-- CODE EDITOR -->

        <section class="editor">

            <h3>📄 StarshipLanding.js</h3>

            <pre><span class="purple">class</span> <span class="blue">StarshipLanding</span> {

    <span class="purple">constructor</span>() {

        <span class="purple">this</span>.altitude = <span class="orange-text">1200</span>;
        <span class="purple">this</span>.velocity = <span class="orange-text">0</span>;
        <span class="purple">this</span>.fuel = <span class="orange-text">100</span>;
        <span class="purple">this</span>.engine = <span class="green">false</span>;

    }

    <span class="blue">startLanding</span>() {

        <span class="purple">this</span>.engine = <span class="green">true</span>;

        console.log(
            <span class="green">"Starship landing initiated."</span>
        );

    }

    <span class="blue">touchdown</span>() {

        <span class="purple">this</span>.altitude = <span class="orange-text">0</span>;

        console.log(
            <span class="green">"Mars touchdown complete."</span>
        );

    }

}</pre>

        </section>

    </main>

</div>
</div>

<footer>
    MARS MISSION CONTROL IDE 2.0 |
    THREE.JS PLANETARY EXPLORATION |
    STARSHIP SIMULATION
</footer>

<script>

// ====================================
// THREE.JS INITIALIZATION
// ====================================

const canvas = document.getElementById("marsCanvas");

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x050609);

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    2000
);

camera.position.set(0, 2, 8);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ====================================
// LIGHTING
// ====================================

const ambient = new THREE.AmbientLight(
    0xffffff,
    0.65
);

scene.add(ambient);

const sun = new THREE.DirectionalLight(
    0xffffff,
    2.2
);

sun.position.set(-5, 4, 6);

scene.add(sun);

// ====================================
// STAR BACKGROUND
// ====================================

const starGeometry = new THREE.BufferGeometry();

const starPositions = [];

for (let i = 0; i < 2500; i++) {

    starPositions.push(
        (Math.random() - 0.5) * 300,
        (Math.random() - 0.5) * 300,
        (Math.random() - 0.5) * 300
    );

}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.35
});

const stars = new THREE.Points(
    starGeometry,
    starMaterial
);

scene.add(stars);

// ====================================
// MARS PLANET
// ====================================

const marsGroup = new THREE.Group();

scene.add(marsGroup);

const marsGeometry = new THREE.SphereGeometry(
    2,
    96,
    96
);

// Procedural Mars surface material

const marsMaterial = new THREE.MeshStandardMaterial({
    color: 0xb85b36,
    roughness: 1,
    metalness: 0
});

const mars = new THREE.Mesh(
    marsGeometry,
    marsMaterial
);

marsGroup.add(mars);

// ====================================
// MARS ATMOSPHERE
// ====================================

const atmosphereGeometry = new THREE.SphereGeometry(
    2.08,
    64,
    64
);

const atmosphereMaterial = new THREE.MeshBasicMaterial({
    color: 0xd77b51,
    transparent: true,
    opacity: 0.12,
    side: THREE.BackSide
});

const atmosphere = new THREE.Mesh(
    atmosphereGeometry,
    atmosphereMaterial
);

marsGroup.add(atmosphere);

// ====================================
// MARS SURFACE LANDMARKS
// ====================================

const landmarks = {};

function createLandmark(name, latitude, longitude, color) {

    const lat = THREE.MathUtils.degToRad(latitude);
    const lon = THREE.MathUtils.degToRad(longitude);

    const position = new THREE.Vector3(
        2.025 * Math.cos(lat) * Math.cos(lon),
        2.025 * Math.sin(lat),
        2.025 * Math.cos(lat) * Math.sin(lon)
    );

    const marker = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshBasicMaterial({ color })
    );

    marker.position.copy(position);

    marker.userData.name = name;

    marsGroup.add(marker);

    landmarks[name] = marker;

}

createLandmark("South Pole", -85, 0, 0x77ddff);
createLandmark("North Pole", 85, 0, 0x77ddff);
createLandmark("Olympus Mons", 18.65, -133.8, 0xffff55);
createLandmark("Valles Marineris", -13, -60, 0xffa24c);
createLandmark("Gale Crater", -5.4, -137.8, 0x8dff9d);
createLandmark("Jezero Crater", 18.4, -77.7, 0x8dff9d);

// ====================================
// STARSHIP MODEL
// ====================================

const ship = new THREE.Group();

scene.add(ship);

const silver = new THREE.MeshStandardMaterial({
    color: 0xd9dedf,
    metalness: 0.8,
    roughness: 0.3
});

const dark = new THREE.MeshStandardMaterial({
    color: 0x44494d,
    metalness: 0.7,
    roughness: 0.5
});

// Main body

const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.19, 1.5, 24),
    silver
);

ship.add(body);

// Nose cone

const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.48, 24),
    silver
);

nose.position.y = 0.98;

ship.add(nose);

// Dark engine section

const engineBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, 0.25, 20),
    dark
);

engineBase.position.y = -0.83;

ship.add(engineBase);

// Landing fins

for (let i = 0; i < 4; i++) {

    const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.45, 0.32),
        dark
    );

    const angle = i * Math.PI / 2;

    fin.position.set(
        Math.cos(angle) * 0.19,
        -0.57,
        Math.sin(angle) * 0.19
    );

    fin.rotation.y = angle;

    ship.add(fin);

}

// Engine flames

const flames = [];

for (let i = 0; i < 3; i++) {

    const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.75, 16),
        new THREE.MeshBasicMaterial({
            color: i === 0 ? 0xffe55a : 0xff782a,
            transparent: true,
            opacity: 0.85
        })
    );

    flame.rotation.x = Math.PI;

    flame.position.y = -1.27;

    flame.visible = false;

    ship.add(flame);

    flames.push(flame);

}

// Position ship above Mars

ship.position.set(0, 3.5, 0);

ship.scale.setScalar(1);

// ====================================
// LANDING PAD
// ====================================

const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.85, 0.08, 48),
    new THREE.MeshStandardMaterial({
        color: 0x777777,
        metalness: 0.7,
        roughness: 0.6
    })
);

pad.position.set(0, 2.01, 0);

marsGroup.add(pad);

// ====================================
// CAMERA CONTROLS
// ====================================

let targetCamera = new THREE.Vector3(0, 2, 8);

let rotationEnabled = true;

function zoomIn() {

    camera.position.multiplyScalar(0.85);

}

function zoomOut() {

    camera.position.multiplyScalar(1.15);

}

function resetCamera() {

    camera.position.set(0, 2, 8);

    camera.lookAt(0, 0, 0);

}

function toggleRotation() {

    rotationEnabled = !rotationEnabled;

    document.getElementById("viewStatus").textContent =
        "PLANET ROTATION: " +
        (rotationEnabled ? "ON" : "OFF");

}

function showPlanet() {

    ship.visible = false;

    camera.position.set(0, 2, 8);

    camera.lookAt(0, 0, 0);

}

function showLandingView() {

    ship.visible = true;

    camera.position.set(0, 3.3, 7);

    camera.lookAt(0, 1, 0);

}

// ====================================
// STARSHIP LANDING SIMULATION
// ====================================

let altitude = 1200;

let velocity = 0;

let fuel = 100;

let progress = 0;

let simulationSpeed = 1;

let landingActive = false;

let landed = false;

let landingTime = 0;

const initialShipY = 3.5;

function log(message) {

    const logs = document.getElementById("logs");

    logs.innerHTML += "<br>> " + message;

    logs.scrollTop = logs.scrollHeight;

}

function startLanding() {

    if (landed) resetLanding();

    if (landingActive) return;

    landingActive = true;

    ship.visible = true;

    flames.forEach(f => f.visible = true);

    document.getElementById("shipStatus").textContent =
        "DESCENDING";

    document.getElementById("engine").textContent =
        "ACTIVE";

    log("STARSHIP LANDING SEQUENCE INITIATED.");

    log("ENGINE IGNITION CONFIRMED.");

    log("DESCENT CONTROL ACTIVE.");

    showLandingView();

}

function pauseLanding() {

    landingActive = false;

    document.getElementById("engine").textContent =
        "PAUSED";

    log("LANDING SIMULATION PAUSED.");

}

function resumeLanding() {

    if (landed) return;

    if (progress === 0) {

        startLanding();

        return;

    }

    landingActive = true;

    document.getElementById("engine").textContent =
        "ACTIVE";

    log("LANDING SIMULATION RESUMED.");

}

function resetLanding() {

    landingActive = false;

    landed = false;

    altitude = 1200;

    velocity = 0;

    fuel = 100;

    progress = 0;

    landingTime = 0;

    ship.position.set(0, initialShipY, 0);

    ship.rotation.set(0, 0, 0);

    flames.forEach(f => f.visible = false);

    updateTelemetry();

    document.getElementById("shipStatus").textContent =
        "STANDBY";

    document.getElementById("engine").textContent =
        "OFF";

    log("STARSHIP SYSTEM RESET.");

}

function setSpeed(speed) {

    simulationSpeed = speed;

    document.getElementById("speedLabel").textContent =
        speed + "x";

    log("SIMULATION SPEED SET TO " + speed + "x.");

}

// ====================================
// TELEMETRY
// ====================================

function updateTelemetry() {

    document.getElementById("altitude").textContent =
        Math.round(altitude) + " km";

    document.getElementById("velocity").textContent =
        Math.round(velocity) + " km/h";

    document.getElementById("fuel").textContent =
        Math.round(fuel) + "%";

    document.getElementById("landingProgress").style.width =
        progress + "%";

}

// ====================================
// MARS DESTINATIONS
// ====================================

const destinationData = {

    "South Pole": {
        info: "Polar ice caps, frozen carbon dioxide and water ice.",
        coordinates: "90° S"
    },

    "North Pole": {
        info: "Northern polar cap containing layered ice deposits.",
        coordinates: "90° N"
    },

    "Olympus Mons": {
        info: "Largest known volcano in the solar system.",
        coordinates: "18.65° N, 226.2° E"
    },

    "Valles Marineris": {
        info: "Immense canyon system stretching across Mars.",
        coordinates: "13° S, 300° E"
    },

    "Gale Crater": {
        info: "Impact crater explored by NASA's Curiosity rover.",
        coordinates: "5.4° S, 137.8° E"
    },

    "Jezero Crater": {
        info: "Ancient lake basin explored by Perseverance.",
        coordinates: "18.4° N, 77.7° E"
    }

};

function selectDestination(name) {

    const data = destinationData[name];

    document.getElementById("destinationName").textContent =
        name.toUpperCase();

    document.getElementById("destinationInfo").textContent =
        data.info;

    document.getElementById("coordinates").textContent =
        data.coordinates;

    document.querySelectorAll(".destination").forEach(button => {

        button.classList.toggle(
            "active",
            button.textContent.trim() === name.toUpperCase()
        );

    });

    log("NAVIGATION TARGET SELECTED: " + name);

    // Rotate the selected marker toward the camera.
    const marker = landmarks[name];

    if (marker) {

        const worldPosition = new THREE.Vector3();

        marker.getWorldPosition(worldPosition);

        const direction = worldPosition.clone().normalize();

        const destinationQuaternion =
            new THREE.Quaternion().setFromUnitVectors(
                direction,
                new THREE.Vector3(0, 0, 1)
            );

        marsGroup.quaternion.copy(destinationQuaternion);

        marsGroup.rotation.y += 0;

    }

}

// ====================================
// MAIN ANIMATION LOOP
// ====================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    const elapsed = clock.elapsedTime;

    // Mars rotation

    if (rotationEnabled) {

        marsGroup.rotation.y += delta * 0.12;

    }

    // Starfield movement

    stars.rotation.y += delta * 0.002;

    // Starship flame animation

    flames.forEach((flame, index) => {

        if (flame.visible) {

            flame.scale.y =
                0.8 + Math.random() * 0.55;

            flame.scale.x =
                0.8 + Math.random() * 0.35;

            flame.material.opacity =
                0.65 + Math.random() * 0.3;

        }

    });

    // Landing sequence

    if (landingActive && !landed) {

        landingTime += delta * simulationSpeed;

        const duration = 20;

        progress = Math.min(
            (landingTime / duration) * 100,
            100
        );

        // Smooth descent using easing

        const t = progress / 100;

        const eased = t * t * (3 - 2 * t);

        ship.position.y =
            initialShipY - eased * 1.48;

        // Simulated telemetry

        altitude = Math.max(0, 1200 * (1 - eased));

        velocity = Math.max(
            0,
            2400 * (1 - t)
        );

        fuel = Math.max(
            0,
            100 - progress * 0.58
        );

        // Starship slight attitude adjustments

        ship.rotation.z =
            Math.sin(elapsed * 1.5) * 0.015 * (1 - t);

        ship.rotation.x =
            Math.sin(elapsed * 1.2) * 0.012 * (1 - t);

        updateTelemetry();

        if (progress >= 100) {

            completeLanding();

        }

    }

    // Renderer

    renderer.render(scene, camera);

}

// ====================================
// LANDING COMPLETION
// ====================================

function completeLanding() {

    landingActive = false;

    landed = true;

    altitude = 0;

    velocity = 0;

    progress = 100;

    ship.position.y = 2.12;

    ship.rotation.set(0, 0, 0);

    flames.forEach(f => f.visible = false);

    updateTelemetry();

    document.getElementById("shipStatus").textContent =
        "LANDED";

    document.getElementById("engine").textContent =
        "OFF";

    log("TOUCHDOWN CONFIRMED.");

    log("STARSHIP HAS LANDED ON MARS.");

    log("MISSION STATUS: SUCCESS.");

}

// ====================================
// RESPONSIVE RENDERING
// ====================================

function resizeRenderer() {

    const width = canvas.clientWidth;

    const height = canvas.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

}

const resizeObserver = new ResizeObserver(resizeRenderer);

resizeObserver.observe(document.getElementById("viewport"));

window.addEventListener("resize", resizeRenderer);

resizeRenderer();

updateTelemetry();

animate();

</script>

</body>
</html>
