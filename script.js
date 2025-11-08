import { characters } from "./characters.js";

const title = document.querySelector("h1");
const randomButton = document.querySelector(".random-button");
const cardContainer = document.getElementById("card-container");

document.addEventListener("DOMContentLoaded", () => {
  title.textContent = "Dragon Ball Character Cards";
  randomButton.textContent = "Choose A Random Card";

  characters.map((character) => createrCard(character));
});

const createrCard = (character) => {
  const div = document.createElement("div");
  div.classList.add("card");
  div.innerHTML = `
    <div class="images">
        <img 
            class="background" 
            src="${character.background}" 
            alt="" 
        />
        <img 
            class="character" 
            src="${character.fighter}" 
            alt="" 
        />
      </div>
      <div class="info">
        <h2>${character.name}</h2>
        <span class="super-move">${character.superMove}}</span>
        <div class="stats">
          <span>Strenght: ${character.strength}</span>
          <span>Speed: ${character.speed}</span>
          <span>Energy: ${character.energy}</span>
          <span>Defence: ${character.defence}</span>
        </div>`;
  cardContainer.appendChild(div);
};
