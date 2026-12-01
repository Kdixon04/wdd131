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


// load an image 
character.image.src = "images/ghost.png";
character.image.onload = function(){
    Context.drawImage(character.image, character.x, character.y, 50, 50);
}

// game loop
requestAnimationFrame(update);

function update() {
    // change character position

    // redraw character

    // detect collisions
}