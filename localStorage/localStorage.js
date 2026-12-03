// localStorage.setItem(key, value);


// let cart = localStorage.getItem(key);
// JSON.parse(cart)

const STORAGE_KEY = "songs";

const form = document.getElementById("song-form");
const songLIst = document.getElementById("song-list");

function getSongs(){

}

function saveSong(title, artist){
    const song = {
        // Date.now gives a unique ID every single time
        id: "song" + Date.now(),
        title,
        artist
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(song));
}

function removeSong(id){

}

form.addEventListener("submit", (e) =>{
    e.preventDefault();
    const title = document.getElementById("title").value;
    const artist = document.getElementById("artist").value;

    saveSong(title, artist);
    renderSongs();
    form.reset();
});