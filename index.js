// Skapar husdjur med startvärden som kopplar till HTML och startar timer som uppdaterar djuret
class Pet {
  constructor(name, animalType, element, onRemove) {
    this.name = name;
    this.animalType = animalType;
    this.energy = 50;
    this.fullness = 50;
    this.happiness = 50;
    this.element = element;
    this.onRemove = onRemove;
    this.interval = null;

    this.timer();
    this.updateDom();
  }
// Startar timern efter djuret är skapad och minskar var 10:e sekund
  timer() {
    this.interval = setInterval(() => {
      this.energy -= 10;
      this.fullness -= 10;
      this.happiness -= 10;

      this.keepStatsInRange();
      this.checkPetAlive("ran away because of neglect.");
      this.updateDom();
    }, 10000); // var 10:e sekund
  }

  play() {
    this.happiness += 30;
    this.fullness -= 10;
    this.energy -= 10;
    this.keepStatsInRange();
    this.checkPetAlive("ran away while you tried to play.");
    this.updateDom();
    return `You played with ${this.name}!`;
  }

  nap() {
    this.energy += 40;
    this.fullness -= 10;
    this.happiness -= 10;
    this.keepStatsInRange();
    this.checkPetAlive("ran away while you were napping.");
    this.updateDom();
    return `You took a nap with ${this.name}.`;
  }

  eat() {
    this.fullness += 30;
    this.happiness += 5;
    this.energy -= 15;
    this.keepStatsInRange();
    this.checkPetAlive("ran away instead of eating.");
    this.updateDom();
    return `You ate some food with ${this.name}.`;
  }

  //ser till att djurets värde är från 0-100
  keepStatsInRange() {
    const clamp = (v) => Math.max(0, Math.min(100, v));
    this.energy = clamp(this.energy);
    this.fullness = clamp(this.fullness);
    this.happiness = clamp(this.happiness);
  }

  isAlive() {
    return this.energy > 0 && this.fullness > 0 && this.happiness > 0;
  }
// Djuret värde håller sig och kontrollerar om djuret lever
  checkPetAlive(reason) {
    if (!this.isAlive()) {
      this.energy = Math.max(0, this.energy);
      this.fullness = Math.max(0, this.fullness);
      this.happiness = Math.max(0, this.happiness);

      if (this.interval) {
        clearInterval(this.interval);
      }
// Lägger till en händelse i historiken om vad som hänt med djuret och kör onRemove-funktionen om den finns.      addToHistory(`${this.name} ${reason}`);

      if (typeof this.onRemove === "function") {
        this.onRemove(this);
      }
    }
  }
//Uppdaterar värderna på sidan så att djurets värden visas rätt 
  updateDom() {
    if (!this.element) return;
    const energyEl = this.element.querySelector(".pet-energy");
    const fullnessEl = this.element.querySelector(".pet-fullness");
    const happinessEl = this.element.querySelector(".pet-happiness");

    if (energyEl) energyEl.textContent = this.energy;
    if (fullnessEl) fullnessEl.textContent = this.fullness;
    if (happinessEl) happinessEl.textContent = this.happiness;
  }
}

//  DOM & App-logik 
// Hämtar olika delar från HTML så att programmen används
const pets = [];
// skapar en lista där alla djur sparas
const els = {
  petSelect: document.getElementById("pet-select"),
  petNameInput: document.getElementById("pet-name"),
  generatePetBtn: document.getElementById("generate-pet-btn"),
  petsContainer: document.getElementById("pets-container"),
  activityLog: document.getElementById("activity-log"),
  formMessage: document.getElementById("form-message")
};
// Lägger till ett meddelande på aktivitetsloggen och scrollar ner till senaste händelse
function addToHistory(message) {
  if (!els.activityLog) return;
  const timestamp = new Date().toLocaleTimeString();
  els.activityLog.value += `[${timestamp}] ${message}\n`;
  els.activityLog.scrollTop = els.activityLog.scrollHeight;
}
//Ett program som raderar djur från sidan
function removePet(pet) {
  const index = pets.indexOf(pet);
  if (index !== -1) {
    pets.splice(index, 1);
  }

  if (pet.element && pet.element.parentNode) {
    pet.element.parentNode.removeChild(pet.element);
  }
}
// Skapar ett nytt kort (HTML-element) som ska visa information om ett husdjur på sidan.
function createPetCard(pet) {
  const card = document.createElement("div");
  card.className = "pet-card";

  // Card visar djurets namn, bild och värden med hjälp av HTML och funktioner
  card.innerHTML = `
    <h3>${pet.name} (${pet.animalType})</h3>
    <img class="pet-card-image" alt="${pet.animalType}">
    <p>Energy: <span class="pet-energy">${pet.energy}</span></p>
    <p>Fullness: <span class="pet-fullness">${pet.fullness}</span></p>
    <p>Happiness: <span class="pet-happiness">${pet.happiness}</span></p>
    <div class="pet-actions">
      <button class="btn-play">Play</button>
      <button class="btn-nap">Nap</button>
      <button class="btn-eat">Eat</button>
    </div>
  `;

  // sätt bild på kortet om vi har en bild för djurtypen
  const imgEl = card.querySelector(".pet-card-image");
  if (imgEl && petImages[pet.animalType]) {
    imgEl.src = petImages[pet.animalType];
  }

  const playBtn = card.querySelector(".btn-play");
  const napBtn = card.querySelector(".btn-nap");
  const eatBtn = card.querySelector(".btn-eat");

  // Gör så att knapparna fungerar när man klickar på dem på händelser
  playBtn.addEventListener("click", () => {
    if (!pet.isAlive()) return;
    const msg = pet.play();
    addToHistory(msg);
  });

  napBtn.addEventListener("click", () => {
    if (!pet.isAlive()) return;
    const msg = pet.nap();
    addToHistory(msg);
  });

  eatBtn.addEventListener("click", () => {
    if (!pet.isAlive()) return;
    const msg = pet.eat();
    addToHistory(msg);
  });
//Element- kopplar djuret till kortet - sparar vilket element som tillhör djuret
  pet.element = card;
  pet.updateDom();

  return card;
}
// ShowFormMessage visar ett meddelande i formuläret på sidan.
function showFormMessage(text) {
  if (!els.formMessage) return;
  els.formMessage.textContent = text;
}
//createPet skapar djuret som man valt och visar meddelande om inget djur är valt
function createPet() {
  const type = els.petSelect.value;
  let name = els.petNameInput.value.trim();

  if (!type) {
    showFormMessage("Du måste välja ett djur.");
    return;
  }
// Visar meddelande att man inta kan ha mer än 4 djur
  if (pets.length >= 4) {
    showFormMessage("Du kan bara ha upp till 4 husdjur.");
    return;
  }
// Inget namn skrivs eller generar får djuret döpas till "Pet" 
  if (!name) {
    name = "Pet";
  }
// Skapar ett nytt djur, kort till djuret, sparar i listan och skriver i historiken
  const pet = new Pet(
    name,
    type,
    null,
    (p) => removePet(p)
  );

  const card = createPetCard(pet);
  els.petsContainer.appendChild(card);
  pets.push(pet);

  addToHistory(`You created a new ${type} named ${name}.`);
  showFormMessage("");
}

if (els.generatePetBtn) {
  els.generatePetBtn.addEventListener("click", createPet);
}

//  Slumpa namn via API (med fallback) 
// skapar slumpmässigt namn till djuret

async function fetchRandomNameFromApi() {
  try {
    const response = await fetch("https://randomuser.me/api");
    const data = await response.json();
    return data.results[0].name.first;
  } catch (err) {
    console.error("Could not fetch random name:", err);
    return "Toto";
  }
}
// skapar slumpmässigt namn till djuret och sätter det i input
async function generateRandomName() {
  const name = await fetchRandomNameFromApi();
  if (els.petNameInput) {
    els.petNameInput.value = name;
  }
}

// Bilder / förhandsvisning 

const petImages = {
  shark: "animal/shark.png",
  fox: "animal/fox.png",
  dog: "animal/dog.png",
  monkey: "animal/monkey.png"
};

const select = document.getElementById("pet-select");
const petImage = document.getElementById("pet-image");
const previewImage = document.getElementById("preview-image");


if (select && petImage) {
  select.addEventListener("change", function () {
    const pet = select.value;
    if (pet && petImages[pet]) {
      petImage.src = petImages[pet];
    } else {
      petImage.src = "";
    }
  });
}
