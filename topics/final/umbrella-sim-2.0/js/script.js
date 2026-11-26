/**
 * Pandoras Box
 * Charlotte Walsh 
 * 
 * Protect pandoras box and dont let it get opened.
 */

"use strict";

let trail = [];
const maxTrailLength = 500;

/**
 * Makes the hands come for the box
*/
const hand = {

    x: 300,
    y: 0,
    size: 15,
    fill: "red",
    velocity: 5

}

/**
 * Shield to protect the box
*/
const shield = {

    x: 0,
    y: 0,
    size: 100,
    fill: "gold"

}

const pandora = {

    x: 375,
    y: 500,
    size: 100,
    fill: "black",

}

/**
 *  Creates the canvas
*/
function setup() {

    createCanvas(850, 600);


}


/**
 * Draws a rainy day with an umbrella you can control
*/
function draw() {
    // Draws the background
    background(230);
    // gets rid of cursor
    noCursor();

    // Draws the hands
    drawHand(hand);
    // Moves the hands
    moveHand(hand);

    // Draws the shield
    drawShield();
    updateShield();

    //Makes the rain drops bigger for the evil raindrop
    evilRain(hand);

    openPandora(hand);

    drawPandora();

}

function drawPandora() {
    // Draws the box
    noStroke();
    push();
    fill(pandora.fill);
    rect(pandora.x, pandora.y, pandora.size, pandora.size);
    pop();
}

/**
 * Draws the raindrops (individually because I couldnt figure out how to multiply them... yet)
*/
function drawHand(hand) {

    // Draws the raindrops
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

    // Add current position
    trail.push({ x: hand.x, y: hand.y });
    // Remove the oldest position when over the limit
    if (trail.length > maxTrailLength) {
        trail.shift();
    }
    // Draw the trail from oldest to newest
    for (let i = 0; i < trail.length; i++) {
        let pos = trail[i];
        // draws the trail
        fill(hand.fill, 250);
        rect(pos.x, pos.y, 20, 20, 5);
    }

}

/**
 * Makes the hands move
 */
function moveHand(hand) {

    // moves the rain down
    hand.y += hand.velocity
    // brings back the raindrop
    if (hand.y >= 600) {
        hand.y = 0,
            hand.x = random(0, 850);
    }

    if (hand.x > pandora.x + pandora.size / 2) {
        hand.x -= random(1, hand.velocity);
    }
    if (hand.x < pandora.x + pandora.size / 2) {
        hand.x += random(1, hand.velocity);
    }

    // hand.velocity += 0.01;

}

/**
 * Makes the shield your curser
 */
function updateShield() {

    shield.x = mouseX;
    shield.y = mouseY;

}

/**
   * Makes the umbrella catch the rain
   */
function evilRain(hand) {
    // Calculate distance between hand and pandoras 
    const d = dist(shield.x, shield.y, hand.x, hand.y);
    const overlap = (d < shield.size / 2 + hand.size / 2);

    // Makes the raindrop restart its fall cycle and get HUGE!!
    if (overlap) {
        hand.y = 0;
        hand.x = random(0, 600);
        trail = [];
    }

}

function openPandora(hand) {
    // Calculate distance between hand and pandoras box 
    const d = dist(pandora.x, pandora.y, hand.x, hand.y);
    const overlap = (d < pandora.size / 2 + hand.size / 2);

    // Makes the raindrop restart its fall cycle and get HUGE!!
    if (overlap) {
        pandora.x += random(-2, 2);
        pandora.y += random(-1, 1);
    }

}

/**
 * Makes the umbrella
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
