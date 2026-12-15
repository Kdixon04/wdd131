const resources = [
  { id:"network", title:"Network Basics Lab", provider:"TryHackMe", topic:"networking", difficulty:"beginner", description:"Learn networking concepts, protocols, and defensive ideas through guided exercises.", url:"https://tryhackme.com/" },
  { id:"web", title:"Web Security Academy", provider:"PortSwigger", topic:"web", difficulty:"intermediate", description:"Practice finding and understanding common web application vulnerabilities.", url:"https://portswigger.net/web-security" },
  { id:"pico", title:"Capture the Flag Practice", provider:"picoCTF", topic:"general", difficulty:"beginner", description:"Solve approachable security puzzles covering several areas of cybersecurity.", url:"https://play.picoctf.org/" },
  { id:"crypto", title:"Cryptography Challenges", provider:"CryptoHack", topic:"cryptography", difficulty:"intermediate", description:"Build cryptography skills through interactive challenges and exercises.", url:"https://cryptohack.org/" },
  { id:"blue", title:"Blue Team Labs Online", provider:"BTLO", topic:"forensics", difficulty:"advanced", description:"Investigate realistic defensive security scenarios and digital evidence.", url:"https://blueteamlabs.online/" },
  { id:"forensics", title:"Digital Forensics Challenges", provider:"CyberDefenders", topic:"forensics", difficulty:"intermediate", description:"Work through investigation cases that develop blue-team and forensic skills.", url:"https://cyberdefenders.org/" },
  { id:"linux", title:"Linux Command Line Games", provider:"OverTheWire", topic:"general", difficulty:"beginner", description:"Learn Linux commands and security fundamentals through progressive wargames.", url:"https://overthewire.org/wargames/" },
  { id:"htb", title:"Security Skill Paths", provider:"Hack The Box", topic:"web", difficulty:"advanced", description:"Follow structured modules and practice penetration testing in guided environments.", url:"https://academy.hackthebox.com/" }
];

const $ = (selector) => document.querySelector(selector);
const grid = $("#resource-grid");
const search = $("#search");
const topic = $("#topic");
const difficulty = $("#difficulty");
const sort = $("#sort");
const favoritesCount = $("#favorites-count");
const resultCount = $("#result-count");
const emptyState = $("#empty-state");
let favoriteIds = JSON.parse(localStorage.getItem("cyberlab-favorites") || "[]");
let favoritesOnly = false;

const label = (word) => word[0].toUpperCase() + word.slice(1);

function filteredResources() {
  const term = search.value.toLowerCase().trim();
  const list = resources.filter((item) => {
    const text = `${item.title} ${item.provider} ${item.topic} ${item.description}`.toLowerCase();
    return text.includes(term) && (topic.value === "all" || item.topic === topic.value) && (difficulty.value === "all" || item.difficulty === difficulty.value) && (!favoritesOnly || favoriteIds.includes(item.id));
  });
  return list.sort((a,b) => sort.value === "difficulty" ? ({beginner:1,intermediate:2,advanced:3}[a.difficulty] - {beginner:1,intermediate:2,advanced:3}[b.difficulty]) : a[sort.value].localeCompare(b[sort.value]));
}

function toggleFavorite(id) {
  favoriteIds = favoriteIds.includes(id) ? favoriteIds.filter((item) => item !== id) : [...favoriteIds, id];
  localStorage.setItem("cyberlab-favorites", JSON.stringify(favoriteIds));
  render();
}

function card(item) {
  const saved = favoriteIds.includes(item.id);
  const article = document.createElement("article");
  article.className = "resource-card";
  article.innerHTML = `<span class="tag">${label(item.difficulty)}</span><h3>${item.title}</h3><p class="provider">${item.provider} · ${label(item.topic)}</p><p class="description">${item.description}</p><div class="card-bottom"><a class="open-link" href="${item.url}" target="_blank" rel="noopener">Open lab ↗</a><button class="favorite-button ${saved ? "is-favorite" : ""}" type="button" aria-label="${saved ? "Remove from" : "Add to"} favorites" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button></div>`;
  article.querySelector("button").addEventListener("click", () => toggleFavorite(item.id));
  return article;
}

function render() {
  const list = filteredResources();
  grid.replaceChildren(...list.map(card));
  emptyState.hidden = list.length > 0;
  let resourceWord = "resources";
  if (list.length === 1) {
    resourceWord = "resource";
  }

  let favoritesMessage = "";
  if (favoritesOnly) {
    favoritesMessage = " in favorites";
  }

  resultCount.textContent = `${list.length} ${resourceWord} found${favoritesMessage}`;
  favoritesCount.textContent = favoriteIds.length;
}

[search, topic, difficulty, sort].forEach((control) => control.addEventListener("input", render));
$("#favorites-toggle").addEventListener("click", () => { favoritesOnly = !favoritesOnly; render(); $("#resources").scrollIntoView({behavior:"smooth"}); });
$("#clear-filters").addEventListener("click", () => { search.value = ""; topic.value = "all"; difficulty.value = "all"; sort.value = "title"; favoritesOnly = false; render(); });
render();
