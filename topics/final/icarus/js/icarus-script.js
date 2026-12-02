/**
 * Icarus
 * Charlotte Walsh
 * 
 * Icarus flappy bird sim 
 */

"use strict";

// Sine info variables for my sanity
var offset = 0;
var strum = 1;

let time = 0;
// Lets the game end
let gameOver = false;

/**
 * Makes Icarus a variable
 */
let icarus = {
    // Starting coordinates, size, and colour information
    x: 50,
    y: 50,
    size: 50,
    fill: 230,
    // The speed and velocity at which Icarus moves
    speed: 3,
    velocity: {
        x: 0,
        y: 0
    },
    // Assigns a gravity and a gravity velocity to Icarus
    gravitySpeed: 0,
    gravity: 0.25
}

let sun = {
    x: 775,
    y: 100,
    size: 75,
    fill: 255,
    speed: 0.1,
}

/**
 * Creates the canvas
*/
function setup() {
    createCanvas(850, 600);
}

/**
 * Draws Icarus and the sea
*/
function draw() {
    background("skyblue");
    // Draws the sun
    drawSun();
    // Draws Icarus
    icarusMove();
    // Draws the wave
    drawWave();


}

/**
 * Draws the sun
 */
function drawSun() {

    // Calculates the distance between Icarus and the sun
    const d = dist(icarus.x, icarus.y, sun.x, sun.y);
    const overlap = (d < icarus.size / 2 + sun.size / 2);

    //  Makes Icarus move towards the sun (LEFT)
    if (!overlap && icarus.x < sun.x) {
        icarus.x += 0.5
    }
    //  Makes Icarus move towards the sun (RIGHT)
    if (!overlap && icarus.x > sun.x) {
        icarus.x -= 1
    }
    //  Makes Icarus move towards the sun (TOP)
    if (!overlap && icarus.y < sun.y) {
        icarus.y += 0.5
    }
    // Makes Icarus move towards the sun (BOTTOM)
    if (!overlap && icarus.y > sun.y) {
        icarus.y -= 1
    }

    // Makes Icarus fall 
    if (overlap) {
        icarus.gravity += 3;
    }

    // Draws Icarus
    push();
    noStroke();
    fill(sun.fill);
    ellipse(sun.x, sun.y, sun.size);
    pop();

    // Moves the sun slowly across the screen
    sun.x -= sun.speed;



}

/**
 * Draws and animates the waves
 */
function drawWave() {

    // Draws the waves using sine waves
    push();
    fill("blue");
    strokeWeight(5)
    stroke("white");
    beginShape();
    vertex(0, 600);
    for (var x = 0; x < 850; x++) {
        //var angle = map(x, 0, width, 0, TWO_PI);
        var angle = offset + x * 0.01;
        // map x between 0 and width to 0 and Two Pi
        var y = map(sin(angle), -strum, strum, random(450, 453), random(525, 528));
        vertex(x, y);
    }
    vertex(850, 600);
    endShape();
    offset += 0.1;
    pop();

}

/**
 * Draws and moves icarus
 */
function icarusMove() {

    // Controls Icarus' movement
    // UP ARROW
    if (keyIsDown(UP_ARROW)) { icarus.gravitySpeed = -icarus.speed; }
    else {
        icarus.velocity.y = 0;
    }

    // Gives Icarus the burden of gravity
    icarus.gravitySpeed += icarus.gravity;
    icarus.x += icarus.velocity.x;
    icarus.y += icarus.velocity.y + icarus.gravitySpeed;

    // Draws Icarus
    push();
    noStroke();
    fill(icarus.fill);
    ellipse(icarus.x, icarus.y, icarus.size);
    pop();

}

// Draws the end scene
function endScene() {

    // Lets the game 'end'
    if (icarus.y >= 650) {
        gameOver = true;
    }

    // Draws the end scene if the game is over
    if (gameOver) {

        // Starts the timer
        time += 0.01;

        // Covers the screen in black
        push();
        fill("black");
        rect(0, 0, 850, 600);
        pop();

        // Displays text
        if (time >= 4) {
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            text("Does the minotaur", width / 2, 200);
            pop();
        }

        // Displays text
        if (time >= 5) {
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            text("ever get to see the sky?", width / 2, 275);
            pop();
        }

        // Displays text
        if (time >= 7) {
            push();
            fill("white");
            textSize(35);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            text("Get ready to fly", width / 2, 400);
            text("use '↑'", width / 2, 450);
            pop();
        }

        // if (gameOver && time >= 10 && !switchedScripts) {
        //     switchedScripts = true;
        //     window.location.search = "?mode=icarus";
        // }

        // if (time >= 10) {
        //     const script = document.createElement('script');
        //     script.src = 'icarus-script.js';
        //     document.body.appendChild(script);
        // }
    }
}