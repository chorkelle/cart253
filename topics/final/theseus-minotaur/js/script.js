/**
 * Theseus and the Minotaur
 * Charlotte Walsh
 * 
 * Escape the maze before the minotaur gets you... only to escape is to be eaten. Using all four arrow keys, try to navigate your way through the maze.
 */

"use strict";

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

// Stores arrows info
let arrows = {
    x: 310,
    y: 240,
    image: undefined,
}

// Stores time as a variable
let time = 0;

// Stores the data JSON file
let labyrinthWalls;

// Lets the game end
let gameOver = false;

/**
 * Loads data and image files
 */
async function preload() {

    // Loads the labyrinth image
    labyrinthBG.image = await loadImage("./assets/images/labyrinth.png")

    // Loads the labyrinth image
    arrows.image = await loadImage("./assets/images/arrows.png")

    // Loads the JSON data
    labyrinthWalls = await loadJSON("assets/data/labyrinth.json");
}

/**
 * Creates the canvas an preloads data and image files
 */
async function setup() {
    // Creates the canvas
    createCanvas(850, 600);

    await preload();
}

/**
 * Displays the game
 */
function draw() {
    // Draws the background
    background(230);

    // Displays the maze
    push();
    image(labyrinthBG.image, labyrinthBG.x, labyrinthBG.y);
    pop();

    // Displays the maze
    push();
    image(arrows.image, arrows.x, arrows.y);
    pop();

    // Moves Theseus
    moveTheseus();

    // Moves the Minotaur
    moveMinotaur();

    // Stores the labyrinth collisions
    labyrinth();

    // Draws the end scene
    endScene();

}

/**
 * Lets you use the arrow keys to move Theseus
 */
function moveTheseus() {

    // THESEUS' MOVEMENT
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

    // Makes Theseus shrink when the Minotaur touches him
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

    // Defines the overlap between Theseus and the walls of the labyrinth
    let overlap = false;

    // Constrains Theseus to a life outside of the wall coordinates (makes them interactive)
    for (let wall of labyrinthWalls.walls) {
        // // Draws a rectangle over the walls for debugging
        // push();
        // fill("blue");
        // rect(wall.x, wall.y, wall.width, wall.height)
        // pop();

        // Makes the labyrinth walls interactive
        overlap = (theseus.x + theseus.size / 2 > wall.x &&
            // right of wall
            theseus.x - theseus.size / 2 < wall.x + wall.width &&
            // top of wall
            theseus.y + theseus.size / 2 > wall.y &&
            // bottom of wall
            theseus.y - theseus.size / 2 < wall.y + wall.height);
        // If Theseus touches a wall it 'breaks' the loop so that I don't destroy all my info
        if (overlap) {
            break;
        }
    }

    // Enforces the walls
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

// Draws the end scene and starts the next game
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
            // Styles and displays the text
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("Does the minotaur", width / 2, 200);
            pop();
        }

        // Displays text
        if (time >= 5) {
            // Styles and displays the text
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("ever get to see the sky?", width / 2, 275);
            pop();
        }

        // Displays text
        if (time >= 7) {
            // Styles and displays the text
            push();
            fill("white");
            textSize(35);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("Get ready to fly", width / 2, 400);
            text("use '↑'", width / 2, 450);
            pop();
        }

        // Switches the game to Icarus!
        if (time >= 9) {
            window.open("../icarus/", "_self");
        }

    }
}
