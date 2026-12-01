// 1. Set up canvas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const character = {
    x: 10,
    y: 450,
    image: new Image(),
    velocityY: 0
}

const gravity = 0.1;


// load an image 
character.image.src = "/ghost.png";
character.image.onload = function(){
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

// game loop
requestAnimationFrame(update);

function update() {
    requestAnimationFrame(update);

    // clear the screen each time 
    context.clearRect(0, 0, 500, 500);

    // change character position
    character.y += gravity;
    character.y = Math.min(veloctiyY + character.velocityY + 450 + 450);

    // redraw character
    context.drawImage(character.image, character.x, character.y, 50, 50);
    // detect collisions
}

windowaddEventListener("keydown", e=> {
    if (e.code == "Space") {
        character.velocityY += 20;
        console.log(character.y);
    }
});