// 1. Set up canvas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const context = canvas.getContext("2d");
 
const character = {
    x: 10,
    y: 450,
    image: new Image(),
    velocityY: 0
}

const gravity = 0.1;

const obstacle = {
    x: 300,
    y: 450,
    image: new Image(),
}

// load an image 
character.image.onload = function(){
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

character.image.src = "ghost.png";

// game loop
requestAnimationFrame(update);

function update() {
    requestAnimationFrame(update);

    // clear the screen each time 
    context.clearRect(0, 0, 500, 500);

    // change character position
    character.velocityY += gravity;
    character.y += character.velocityY;

    if (character.y > 450) {
        character.y = 450;
        character.velocityY = 0;
    }

    // redraw character
    context.drawImage(character.image, character.x, character.y, 50, 50);
    // detect collisions
}

window.addEventListener("keydown", e => {
    if (e.code == "Space") {
        character.velocityY = -5;
        console.log(character.y);
    }
});
