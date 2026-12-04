/**
 * Theseus and the Minotaur
 * Charlotte Walsh
 * 
 * Escape the minotaur's labyrinth... except you can't.
 */

"use strict";

// Lets
let x, y;

// Makes the canvas a variable
const Canvas = {
    right: 850,
    left: 0,
    top: 0,
    bottom: 600
}

// Stores Theseus infos
let theseus = {
    x: 70,
    y: 70,
    size: 40,
    fill: "red",
    speed: 3,
    velocity: {
        x: 0,
        y: 0
    }
}

// Stores minotaur info
let minotaur = {
    x: 425,
    y: 300,
    size: 45,
    fill: "black",
    speed: 1
}

// Stores labyrinth info
let labyrinthBG = {
    x: 0,
    y: 0,
    image: undefined,
}

let time = 0;

// Stores the data JSON file
let labyrinthWalls;

// Lets the game end
let gameOver = false;

async function preload() {

    // Loads the labyrinth image
    labyrinthBG.image = await loadImage("./assets/images/labyrinth.png")

    // Loads the JSON data
    labyrinthWalls = await loadJSON("assets/data/labyrinth.json");
}

async function setup() {
    createCanvas(850, 600);
    x = width / 2;
    y = height / 2;

    await preload();
}

function draw() {
    background(230);

    // Makes the maze exist
    push();
    image(labyrinthBG.image, labyrinthBG.x, labyrinthBG.y);
    pop();

    // Moves Theseus
    moveTheseus();

    // Moves the Minotaur
    moveMinotaur();

    endScene();


    // there has to be a better way good god
    // drawLabyrinth();
    labyrinth();
    // labyrinthWalls(B);
    // labyrinthWalls(C);
    // labyrinthWalls(D);
    // labyrinthWalls(E);
    // labyrinthWalls(F);
    // labyrinthWalls(G);
    // labyrinthWalls(H);
    // labyrinthWalls(I);
    // labyrinthWalls(J);
    // labyrinthWalls(K);
    // labyrinthWalls(L);
    // labyrinthWalls(M);
    // labyrinthWalls(N);
    // labyrinthWalls(O);
    // labyrinthWalls(P);
    // labyrinthWalls(Q);
    // labyrinthWalls(R);
    // labyrinthWalls(S);
    // labyrinthWalls(T);
    // labyrinthWalls(U);
}

/**
 * Lets you use the arrow keys to move Theseus
 */
function moveTheseus() {

    // UP ARROW
    if (keyIsDown(UP_ARROW)) theseus.velocity.y = -theseus.speed;
    // DOWN ARROW
    else if (keyIsDown(DOWN_ARROW)) theseus.velocity.y = theseus.speed;
    else theseus.velocity.y = 0;
    // LEFT ARROW
    if (keyIsDown(LEFT_ARROW)) theseus.velocity.x = -theseus.speed;
    // RIGHT ARROW
    else if (keyIsDown(RIGHT_ARROW)) theseus.velocity.x = theseus.speed;
    else theseus.velocity.x = 0;

    // Lets Theseus actually move according to his velocity
    theseus.x += theseus.velocity.x
    theseus.y += theseus.velocity.y

    // Draws Theseus
    push();
    fill(theseus.fill);
    noStroke();
    ellipse(theseus.x, theseus.y, theseus.size, theseus.size);
    pop();

}

/**
 * Moves the minotaur towards Theseus
 */
function moveMinotaur() {

    // Calculates the distance between Theseus and the minotaur
    const d = dist(theseus.x, theseus.y, minotaur.x, minotaur.y);
    const overlap = (d < theseus.size / 2 + minotaur.size / 2);

    // Makes the minotaur chase Theseus (LEFT)
    if (!overlap && minotaur.x < theseus.x) {
        minotaur.x += minotaur.speed
    }
    // Makes the minotaur chase Theseus (RIGHT)
    if (!overlap && minotaur.x > theseus.x) {
        minotaur.x -= minotaur.speed
    }
    // Makes the minotaur chase Theseus (TOP)
    if (!overlap && minotaur.y < theseus.y) {
        minotaur.y += minotaur.speed
    }
    // Makes the minotaur chase Theseus (BOTTOM)
    if (!overlap && minotaur.y > theseus.y) {
        minotaur.y -= minotaur.speed
    }

    if (overlap) {
        theseus.size -= 0.5;
    }


    // Draws the minotaur
    push();
    noStroke();
    fill(minotaur.fill);
    ellipse(minotaur.x, minotaur.y, minotaur.size, minotaur.size);
    pop();
}

/**
 * Creates the labyrinth walls 
 */
function labyrinth() {

    let overlap = false;

    for (let wall of labyrinthWalls.walls) {
        // Draws a rectangle over the walls to check for bugs
        push();
        fill("blue");
        rect(wall.x, wall.y, wall.width, wall.height)
        pop();

        // Makes the labyrinth walls interactive
        overlap = (theseus.x + theseus.size / 2 > wall.x &&
            // right of wall
            theseus.x - theseus.size / 2 < wall.x + wall.width &&
            // top of wall
            theseus.y + theseus.size / 2 > wall.y &&
            // bottom of wall
            theseus.y - theseus.size / 2 < wall.y + wall.height);
        if (overlap) {
            break;
        }
    }

    // Returns mouse to beginning
    if (overlap) {
        theseus.x -= theseus.velocity.x;
        theseus.y -= theseus.velocity.y;
        theseus.velocity.x = 0;
        theseus.velocity.y = 0;
    }

    // Constrains Theseus to canvas
    theseus.x = constrain(theseus.x, Canvas.left + theseus.size / 2, Canvas.right - theseus.size / 2);
    theseus.y = constrain(theseus.y, Canvas.top + theseus.size / 2, Canvas.bottom - theseus.size / 2);

}


// // Example: switch when a button is clicked
// document.getElementById('myButton').addEventListener('click', switchScript);

// Draws the end scene
function endScene() {

    // Lets the game 'end'
    if (theseus.size <= 1) {
        theseus.size = 0;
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

            window.open("../icarus/", "_self");
        }
    }
}
