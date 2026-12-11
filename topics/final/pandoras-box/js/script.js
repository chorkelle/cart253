/**
 * Pandoras Box
 * Charlotte Walsh 
 * 
 * Shield the hands from opening Pandora's box! If the box is opened, no good things will come from it. Use your mouse to try and shield the box from prying hands.
 */

"use strict";

// Stores time as a variable
let time = 0;

// Stores the info for the box's chaos reaction
let chaosOffset = 0.1;
let chaosMult = 0.01;

// Draws the arms using an array
let trail = [];
const maxTrailLength = 500;

// Makes the hand a variable
const hand = {
    // Size, position, and colour info
    x: 300,
    y: 0,
    size: 15,
    fill: "red",
    // Hand's velocity
    velocity: 5
}

// Makes the shield a variable
const shield = {
    // Size, position, and colour info
    x: 0,
    y: 0,
    size: 100,
    fill: "gold"
}

// Makes pandora's box a variable
const pandora = {
    // Size, position, and colour info
    x: 375,
    y: 500,
    size: 100,
    fill: "black",
}

// Lets you activate chaos later in game
let chaos = false;

/**
 *  Creates the canvas
*/
function setup() {
    // Draws the canvas
    createCanvas(850, 600);
}


/**
 * Draws a rainy day with an umbrella you can control
*/
function draw() {
    // Draws the background
    background(230);
    // gets rid of the cursor
    noCursor();

    // Draws the hands
    drawHand(hand);
    // Moves the hands
    moveHand(hand);

    // Draws the shield
    drawShield();
    // Updates the shield based on mouse position
    updateShield();

    // Lets you use your shield to protect the box
    protectBox(hand);

    // Calculates the distance between hand and box
    openPandora(hand);

    // Causes chaos (and the end of the game)
    chaosBox();

    // Draws Pandora's box
    drawPandora();
}

/**
 * Draws pandora's box
 */
function drawPandora() {
    // Draws the box
    noStroke();
    push();
    fill(pandora.fill);
    rect(pandora.x, pandora.y, pandora.size, pandora.size);
    pop();
}

/**
 * Draws the hands
*/
function drawHand(hand) {

    // Draws the wrist
    noStroke();
    push();
    fill(hand.fill);
    rect(hand.x, hand.y, hand.size, hand.size, 5);
    pop();

    // Draws the palm
    noStroke();
    push();
    fill(hand.fill);
    ellipse(hand.x + 10, hand.y + 10, hand.size + 25);
    pop();

    // Draws the fingers
    noStroke();
    push();
    fill(hand.fill);
    rect(hand.x + 10, hand.y + 10, hand.size / 2, hand.size + 20, 3);
    rect(hand.x - 10, hand.y + 10, hand.size / 2, hand.size + 20, 3);
    rect(hand.x + 20, hand.y + 10, hand.size / 2, hand.size + 20, 3);
    rect(hand.x, hand.y + 10, hand.size / 2, hand.size + 20, 3);
    rect(hand.x + 10, hand.y + 5, hand.size + 20, hand.size / 2, 3);
    pop();

    // Adds the current position
    trail.push({ x: hand.x, y: hand.y });
    // Removes the oldest position when over the limit
    if (trail.length > maxTrailLength) {
        trail.shift();
    }
    // Draws the trail that makes up the arm from oldest to newest
    for (let i = 0; i < trail.length; i++) {
        let pos = trail[i];
        // draws the arm
        fill(hand.fill, 250);
        rect(pos.x, pos.y, 20, 20, 5);
    }

}

/**
 * Makes the hands move
 */
function moveHand(hand) {

    // Moves the hands down
    hand.y += hand.velocity
    // Lets the hands keep coming for the box
    if (hand.y >= 600) {
        hand.y = 0,
            hand.x = random(0, 850);
    }

    // Moves the hands towards the box
    // right side
    if (hand.x > pandora.x + pandora.size / 2) {
        hand.x -= random(-1, hand.velocity);
    } // left side
    if (hand.x < pandora.x + pandora.size / 2) {
        hand.x += random(1, hand.velocity);
    }

    // Makes the hands slowly move faster over time
    hand.velocity += 0.01;

}

/**
 * Makes the shield your curser
 */
function updateShield() {
    shield.x = mouseX;
    shield.y = mouseY;
}

/**
   * Lets the shield actually protect the box
   */
function protectBox(hand) {
    // Calculate distance between hand and pandoras 
    const d = dist(shield.x, shield.y, hand.x, hand.y);
    const overlap = (d < shield.size / 2 + hand.size / 2);

    // Kills the arm and makes a new one come for the box
    if (overlap) {
        hand.y = 0;
        hand.x = random(0, 600);
        trail = [];
    }

}

/**
 * Lets the box 'open' if the hand overlaps it
 */
function openPandora(hand) {
    // Calculate distance between hand and pandoras box 
    const d = dist(pandora.x, pandora.y, hand.x, hand.y);
    const overlap = (d < pandora.size / 2 + hand.size / 2);

    // If the hands reach the box, chaos becomes true
    if (overlap) {
        chaos = true;
    }
}

/**
 * Draws the shield
 */
function drawShield() {

    // Shield shell(?)
    push();
    fill(shield.fill);
    arc(shield.x, shield.y, shield.size, shield.size, PI, 0);
    pop();

    // Shield handle
    push();
    noFill();
    stroke(shield.fill);
    strokeWeight(7);
    arc(shield.x, shield.y, 20, 20, 0, PI);
    pop();
}

/**
 * Makes chaos scene if the box is opened / ends the game
 */
function chaosBox() {

    if (chaos) {

        // Starts the timer
        time += 0.01;

        // Draws chaos particles
        push();
        fill("black");
        ellipse(random(0, 850), random(0, 600), random(2, 100));
        pop();

        // Make pandoras box flip out
        let x = random(-chaosOffset, chaosOffset)
        let y = random(-chaosOffset, chaosOffset)
        chaosOffset += chaosMult;
        // Moves the box to the top left corner
        pandora.x = 200;
        pandora.y = 200;
        // Makes pandoras box grow and shake
        pandora.x += x;
        pandora.y += y;
        pandora.size += 1;

        // Changes the hands to black and makes them faster
        hand.fill = "black";
        hand.velocity += 0.1;

        // Makes the shield disappear
        shield.x = -500;
        shield.y = -500;
        shield.size = 0;

        // Brings the endscene in after chaos takes over
        if (time > 4) {
            // Covers the screen in black
            push();
            fill("black");
            rect(0, 0, 850, 600);
            pop();
            // Makes pandora disappear
            pandora.size = 0;
        }

        // Displays text
        if (time >= 9) {
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("The end of one story", width / 2, 200);
            pop();
        }

        // Displays text
        if (time >= 11) {
            push();
            fill("white");
            textSize(48);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("is the start of another.", width / 2, 275);
            pop();
        }

        // Displays text
        if (time >= 13) {
            push();
            fill("white");
            textSize(35);
            textStyle(BOLD);
            textAlign(CENTER, CENTER);
            // Displays the text
            text("Thanks for playing!", width / 2, 400);
            text("chork", width / 2, 450);
            pop();
        }

    }
}
