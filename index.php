
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Orange Supercar 3D Simulator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="topbar">
    <div class="brand">🏎 ORANGE SUPERCAR</div>
    <div class="tag">3D DRIVING SIMULATOR</div>
</div>

<div class="dashboard">
    <div class="stat">
        <span>SPEED</span>
        <strong><span id="speed">0</span> <small>KM/H</small></strong>
    </div>

    <div class="stat">
        <span>DISTANCE</span>
        <strong><span id="distance">0</span> <small>M</small></strong>
    </div>

    <div class="stat">
        <span>BEST DISTANCE</span>
        <strong><span id="bestScore">0</span> <small>M</small></strong>
    </div>
</div>

<main>
    <div id="gameView">

        <div id="overlay">
            <h1 id="overlayTitle">ORANGE SUPERCAR</h1>
            <p id="overlayText">
                Experience the 3D driving world.
            </p>
            <button id="startBtn">START DRIVING</button>
        </div>

        <div class="game-label">
            THIRD PERSON CAMERA
        </div>

        <div class="mobile-controls">
            <button id="leftBtn">◀</button>
            <button id="brakeBtn">BRAKE</button>
            <button id="gasBtn">ACCELERATE</button>
            <button id="rightBtn">▶</button>
        </div>

    </div>

    <section class="keyboard-help">
        <span>↑ / W : ACCELERATE</span>
        <span>↓ / S : BRAKE</span>
        <span>← / A : LEFT</span>
        <span>→ / D : RIGHT</span>
    </section>

    <section class="player-panel">
        <h2>DRIVER PROFILE</h2>
        <input
            type="text"
            id="playerName"
            maxlength="30"
            placeholder="Enter your name"
        >
        <button id="restartBtn">RESTART</button>
        <p id="saveMessage"></p>
    </section>

    <section class="leaderboard">
        <h2>🏆 TOP 10 DRIVERS</h2>
        <ol id="leaderboard"></ol>
    </section>
</main>

<footer>ORANGE SUPERCAR 3D SIMULATOR © 2026</footer>

<script type="module" src="game.js"></script>
</body>
</html>
