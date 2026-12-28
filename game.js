
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// =====================================
// 1. GAME SETUP
// =====================================

const view = document.getElementById("gameView");

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x91b9d0);

scene.fog = new THREE.Fog(0x91b9d0, 75, 240);

const camera = new THREE.PerspectiveCamera(
    65,
    view.clientWidth / view.clientHeight,
    0.1,
    500
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.setSize(view.clientWidth, view.clientHeight);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

view.prepend(renderer.domElement);

// =====================================
// 2. LIGHTING
// =====================================

const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x53634a,
    2
);

scene.add(ambient);

const sun = new THREE.DirectionalLight(
    0xffffff,
    3
);

sun.position.set(-30, 55, 20);

sun.castShadow = true;

sun.shadow.mapSize.set(2048, 2048);

sun.shadow.camera.left = -35;
sun.shadow.camera.right = 35;
sun.shadow.camera.top = 45;
sun.shadow.camera.bottom = -45;

scene.add(sun);

// =====================================
// 3. MATERIALS
// =====================================

const orange = new THREE.MeshPhysicalMaterial({
    color: 0xff7800,
    metalness: 0.75,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.12
});

const black = new THREE.MeshStandardMaterial({
    color: 0x101116,
    metalness: 0.8,
    roughness: 0.25
});

const glass = new THREE.MeshPhysicalMaterial({
    color: 0x102b39,
    metalness: 0.45,
    roughness: 0.12,
    transparent: true,
    opacity: 0.86
});

const rubber = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.9
});

const silver = new THREE.MeshStandardMaterial({
    color: 0xaaaaaa,
    metalness: 0.9,
    roughness: 0.2
});

// =====================================
// 4. CREATE 3D CAR
// =====================================

function createCar(color = 0xff7800) {

    const car = new THREE.Group();

    const bodyMaterial = color === 0xff7800
        ? orange
        : new THREE.MeshPhysicalMaterial({
            color,
            metalness: 0.65,
            roughness: 0.25,
            clearcoat: 1
        });

    function box(parent, w, h, d, material, x, y, z) {

        const geometry = new THREE.BoxGeometry(w, h, d);

        const mesh = new THREE.Mesh(
            geometry,
            material
        );

        mesh.position.set(x, y, z);

        mesh.castShadow = true;
        mesh.receiveShadow = true;

        parent.add(mesh);

        return mesh;
    }

    // Main body
    box(
        car,
        2.35, 0.48, 4.6,
        bodyMaterial,
        0, 0.68, 0
    );

    // Front hood
    box(
        car,
        2.05, 0.22, 1.45,
        bodyMaterial,
        0, 0.92, -1.43
    );

    // Rear body
    box(
        car,
        2.25, 0.30, 1.2,
        bodyMaterial,
        0, 0.88, 1.48
    );

    // Cabin
    const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 0.62, 1.95),
        black
    );

    cabin.position.set(0, 1.22, 0.05);
    cabin.scale.set(1, 1, 1);

    cabin.castShadow = true;
    car.add(cabin);

    // Windscreen
    box(
        car,
        1.55, 0.43, 0.08,
        glass,
        0, 1.28, -0.92
    ).rotation.x = -0.35;

    // Rear window
    box(
        car,
        1.5, 0.40, 0.08,
        glass,
        0, 1.27, 1.05
    ).rotation.x = 0.35;

    // Side windows
    for (const side of [-1, 1]) {

        box(
            car,
            0.06, 0.40, 1.35,
            glass,
            side * 0.84, 1.25, 0.05
        );
    }

    // Front splitter
    box(
        car,
        2.5, 0.10, 0.35,
        black,
        0, 0.43, -2.27
    );

    // Rear diffuser
    box(
        car,
        2.3, 0.16, 0.48,
        black,
        0, 0.42, 2.18
    );

    // Rear spoiler
    box(
        car,
        2.5, 0.10, 0.42,
        black,
        0, 1.28, 2.0
    );

    // Spoiler supports
    for (const side of [-1, 1]) {

        box(
            car,
            0.10, 0.42, 0.10,
            silver,
            side * 0.8, 1.08, 1.95
        );
    }

    // Front lights
    const lightMaterial = new THREE.MeshBasicMaterial({
        color: 0xd9f5ff
    });

    for (const side of [-1, 1]) {

        box(
            car,
            0.55, 0.09, 0.10,
            lightMaterial,
            side * 0.75, 0.84, -2.18
        );
    }

    // Rear lights
    const redLight = new THREE.MeshBasicMaterial({
        color: 0xff1111
    });

    for (const side of [-1, 1]) {

        box(
            car,
            0.70, 0.09, 0.08,
            redLight,
            side * 0.68, 0.91, 2.30
        );
    }

    // Wheels
    const wheels = [];

    for (const x of [-1.18, 1.18]) {

        for (const z of [-1.48, 1.48]) {

            const wheel = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.49, 0.49, 0.30, 32
                ),
                rubber
            );

            wheel.rotation.z = Math.PI / 2;

            wheel.position.set(x, 0.48, z);

            wheel.castShadow = true;

            car.add(wheel);

            const rim = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.25, 0.25, 0.315, 24
                ),
                silver
            );

            rim.rotation.z = Math.PI / 2;

            rim.position.copy(wheel.position);

            car.add(rim);

            wheels.push(wheel);
        }
    }

    car.userData.wheels = wheels;

    return car;
}

const player = createCar();

player.position.set(0, 0, 5);

scene.add(player);

// =====================================
// 5. ROAD
// =====================================

const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0x34383e,
    roughness: 0.92
});

const road = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 400),
    roadMaterial
);

road.rotation.x = -Math.PI / 2;

road.position.set(0, 0, -150);

road.receiveShadow = true;

scene.add(road);

// Grass
const grassMaterial = new THREE.MeshStandardMaterial({
    color: 0x347c36,
    roughness: 1
});

const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(500, 500),
    grassMaterial
);

grass.rotation.x = -Math.PI / 2;

grass.position.set(0, -0.08, -150);

grass.receiveShadow = true;

scene.add(grass);

// Road edges
const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4f4f4
});

for (const x of [-9.7, 9.7]) {

    const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.06, 400),
        edgeMaterial
    );

    edge.position.set(x, 0.05, -150);

    scene.add(edge);
}

// Lane markings
const laneMarks = [];

const lineMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff
});

for (const x of [-3.33, 3.33]) {

    for (let i = 0; i < 35; i++) {

        const line = new THREE.Mesh(
            new THREE.BoxGeometry(0.13, 0.04, 4),
            lineMaterial
        );

        line.position.set(
            x,
            0.07,
            -220 + i * 8
        );

        scene.add(line);

        laneMarks.push(line);
    }
}

// =====================================
// 6. TREES
// =====================================

const trees = [];

const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x694329
});

const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x17622b
});

function createTree(x, z) {

    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.18, 0.28, 2.3, 8
        ),
        trunkMaterial
    );

    trunk.position.y = 1.15;

    tree.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 4, 8),
        leafMaterial
    );

    leaves.position.y = 3.7;

    leaves.castShadow = true;

    tree.add(leaves);

    tree.position.set(x, 0, z);

    scene.add(tree);

    trees.push(tree);
}

for (let i = 0; i < 45; i++) {

    const z = -240 + i * 6;

    createTree(-13, z);
    createTree(13, z);
}

// =====================================
// 7. TRAFFIC
// =====================================

const traffic = [];

const trafficLanes = [-6, 0, 6];

function spawnTraffic() {

    const colors = [
        0xdd2222,
        0xeeeeee,
        0x2255dd,
        0x333333,
        0xdddd00
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const car = createCar(color);

    car.scale.set(0.82, 0.82, 0.82);

    car.position.set(
        trafficLanes[
            Math.floor(Math.random() * trafficLanes.length)
        ],
        0,
        -150
    );

    car.userData.trafficSpeed = 15 + Math.random() * 20;

    scene.add(car);

    traffic.push(car);
}

// =====================================
// 8. CAMERA
// =====================================

camera.position.set(0, 5.5, 12);

camera.lookAt(0, 1, -5);

function updateCamera(dt) {

    const targetX = player.position.x * 0.55;

    camera.position.x += (
        targetX - camera.position.x
    ) * Math.min(1, 3 * dt);

    camera.position.y += (
        5.5 - camera.position.y
    ) * Math.min(1, 2 * dt);

    camera.position.z = 12;

    camera.lookAt(
        player.position.x * 0.35,
        1.0,
        -5
    );
}

// =====================================
// 9. GAME CONTROLS
// =====================================

const keys = {};

let running = false;

let speed = 0;

let distance = 0;

let spawnTimer = 0;

let lastTime = 0;

let animationId = null;

const speedText = document.getElementById("speed");

const distanceText = document.getElementById("distance");

const bestText = document.getElementById("bestScore");

let bestScore = Number(
    localStorage.getItem("supercarBest") || 0
);

bestText.textContent = bestScore;

document.addEventListener("keydown", e => {

    const key = e.key.toLowerCase();

    if ([
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
        " "
    ].includes(key)) {
        e.preventDefault();
    }

    keys[key] = true;
});

document.addEventListener("keyup", e => {

    keys[e.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {

    Object.keys(keys).forEach(key => {
        keys[key] = false;
    });
});

// Mobile controls
function holdButton(id, key) {

    const button = document.getElementById(id);

    button.addEventListener("pointerdown", e => {

        e.preventDefault();

        keys[key] = true;

        button.setPointerCapture(e.pointerId);
    });

    const release = () => {
        keys[key] = false;
    };

    button.addEventListener("pointerup", release);

    button.addEventListener("pointercancel", release);

    button.addEventListener("lostpointercapture", release);
}

holdButton("leftBtn", "arrowleft");
holdButton("rightBtn", "arrowright");
holdButton("gasBtn", "arrowup");
holdButton("brakeBtn", "arrowdown");

// =====================================
// 10. GAME UPDATE
// =====================================

function update(dt) {

    // Acceleration
    if (keys.arrowup || keys.w) {

        speed += 65 * dt;

    } else {

        speed -= 12 * dt;
    }

    // Brake
    if (keys.arrowdown || keys.s || keys[" "]) {

        speed -= 100 * dt;
    }

    speed = THREE.MathUtils.clamp(
        speed,
        0,
        220
    );

    // Steering
    const steering = speed > 0 ? 1 : 0;

    if (keys.arrowleft || keys.a) {

        player.position.x -= 8 * dt * steering;
    }

    if (keys.arrowright || keys.d) {

        player.position.x += 8 * dt * steering;
    }

    player.position.x = THREE.MathUtils.clamp(
        player.position.x,
        -7.2,
        7.2
    );

    // Car tilt
    let tilt = 0;

    if (keys.arrowleft || keys.a) tilt = 0.15;

    if (keys.arrowright || keys.d) tilt = -0.15;

    player.rotation.z += (
        tilt - player.rotation.z
    ) * Math.min(1, 5 * dt);

    // Wheel rotation
    player.userData.wheels.forEach(wheel => {

        wheel.rotation.x += speed * dt * 0.03;

    });

    // Distance
    distance += speed * dt / 3.6;

    speedText.textContent = Math.round(speed);

    distanceText.textContent = Math.floor(distance);

    // Road movement
    const movement = speed * dt * 0.22;

    laneMarks.forEach(line => {

        line.position.z += movement;

        if (line.position.z > 12) {

            line.position.z -= 280;
        }
    });

    trees.forEach(tree => {

        tree.position.z += movement;

        if (tree.position.z > 20) {

            tree.position.z -= 270;
        }
    });

    // Traffic generation
    spawnTimer += dt;

    if (spawnTimer > 2.5 && traffic.length < 7) {

        spawnTraffic();

        spawnTimer = 0;
    }

    // Traffic movement and collision
    for (let i = traffic.length - 1; i >= 0; i--) {

        const car = traffic[i];

        car.position.z += (
            5 + speed * 0.20 + car.userData.trafficSpeed * 0.10
        ) * dt;

        car.userData.wheels.forEach(wheel => {

            wheel.rotation.x += speed * dt * 0.025;

        });

        const zDifference = Math.abs(
            car.position.z - player.position.z
        );

        const xDifference = Math.abs(
            car.position.x - player.position.x
        );

        if (
            zDifference < 3.4 &&
            xDifference < 2.5
        ) {

            endGame();

            return;
        }

        // Remove traffic
        if (car.position.z > 25) {

            scene.remove(car);

            traffic.splice(i, 1);
        }
    }

    // Update camera
    updateCamera(dt);
}

// =====================================
// 11. GAME OVER
// =====================================

function endGame() {

    if (!running) return;

    running = false;

    speed = 0;

    cancelAnimationFrame(animationId);

    if (distance > bestScore) {

        bestScore = Math.floor(distance);

        localStorage.setItem(
            "supercarBest",
            bestScore
        );

        bestText.textContent = bestScore;
    }

    document.getElementById(
        "overlayTitle"
    ).textContent = "GAME OVER";

    document.getElementById(
        "overlayText"
    ).textContent =
        "Your Distance: " + Math.floor(distance) + " M";

    document.getElementById(
        "startBtn"
    ).textContent = "PLAY AGAIN";

    document.getElementById(
        "overlay"
    ).style.display = "flex";

    saveScore();
}

// =====================================
// 12. START GAME
// =====================================

function startGame() {

    cancelAnimationFrame(animationId);

    // Remove old traffic
    traffic.forEach(car => {
        scene.remove(car);
    });

    traffic.length = 0;

    player.position.set(0, 0, 5);

    player.rotation.set(0, 0, 0);

    speed = 0;

    distance = 0;

    spawnTimer = 0;

    running = true;

    Object.keys(keys).forEach(key => {
        keys[key] = false;
    });

    speedText.textContent = "0";

    distanceText.textContent = "0";

    document.getElementById(
        "saveMessage"
    ).textContent = "";

    document.getElementById(
        "overlay"
    ).style.display = "none";

    lastTime = performance.now();

    animationId = requestAnimationFrame(animate);
}

// =====================================
// 13. ANIMATION
// =====================================

function animate(timestamp) {

    if (!running) return;

    const dt = Math.min(
        (timestamp - lastTime) / 1000,
        0.05
    );

    lastTime = timestamp;

    update(dt);

    if (!running) return;

    renderer.render(scene, camera);

    animationId = requestAnimationFrame(animate);
}

// =====================================
// 14. SCORE DATABASE
// =====================================

function saveScore() {

    const name = document.getElementById(
        "playerName"
    ).value.trim();

    if (!name) {

        document.getElementById(
            "saveMessage"
        ).textContent =
            "Enter your name to save your score.";

        return;
    }

    fetch("save_score.php", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            playerName: name,

            score: Math.floor(distance)

        })

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Save failed");
        }

        return response.json();

    })

    .then(data => {

        document.getElementById(
            "saveMessage"
        ).textContent = data.message;

        loadLeaderboard();
    })

    .catch(() => {

        document.getElementById(
            "saveMessage"
        ).textContent = "Could not save score.";

    });
}

function loadLeaderboard() {

    fetch("leaderboard.php")

    .then(response => response.json())

    .then(players => {

        const list = document.getElementById(
            "leaderboard"
        );

        list.innerHTML = "";

        players.forEach(player => {

            const li = document.createElement("li");

            li.textContent =
                player.player_name +
                " — " +
                player.score +
                " M";

            list.appendChild(li);
        });
    })

    .catch(error => console.log(error));
}

// =====================================
// 15. BUTTONS AND RESIZE
// =====================================

document.getElementById("startBtn")
    .addEventListener("click", startGame);

document.getElementById("restartBtn")
    .addEventListener("click", startGame);

window.addEventListener("resize", () => {

    const width = view.clientWidth;

    const height = view.clientHeight;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

// Initial render
renderer.render(scene, camera);

loadLeaderboard();
