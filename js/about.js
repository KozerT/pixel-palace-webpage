console.log("about.js loaded");

const MEMBERS = [
  {
    id: "melina",
    name: "Melina",
    github: "https://github.com/Melina4444",
    description:
      "My future goal is to be able to mix my passions of frontend and 3D-Art. I want to learn how to make visually stunning websites with the help of 3D components.",
    favoritegame: "Donkey Kong",
    image: "images/pixel-game-character-melina.png",
  },

  {
    id: "tetiana",
    name: "Tetiana",
    github: "https://github.com/Melina4444",
    description: "temp text",
    image: "images/pixel-game-character-tetiana.png",
  },

  {
    id: "dario",
    name: "Dario",
    github: "https://github.com/Melina4444",
    description: "temp text",
    image: "images/pixel-game-character-dario.png",
  },

  {
    id: "gabriel",
    name: "Gabriel",
    github: "https://github.com/Melina4444",
    description: "temp text",
    image: "images/pixel-game-character-gabriel.png",
  },
];

const navContainer = document.querySelector("#home-side-nav");
const memberImage = document.querySelector("#card-img");
const memberName = document.querySelector("#short-title");
const memberDesc = document.querySelector("#short-desc");
const memberFavoriteGame = document.querySelector("#multiplayer-status");

const showcaseSection = document.querySelector(".game-showcase");

if (showcaseSection) {
  showcaseSection.style.display = "none";
}
console.log(MEMBERS);

const createMemberButton = (member) => {
  const button = document.createElement("button");
  button.className = "side-button";
  button.id = `member-${member.id}`;

  const buttonParagraph = document.createElement("p");
  buttonParagraph.className = "side-btn-text";
  buttonParagraph.textContent = member.name;

  button.append(buttonParagraph);
  return button;
};

const renderSidebar = () => {
  MEMBERS.forEach((member) => {
    const btn = createMemberButton(member);
    navContainer.append(btn);
  });
};
renderSidebar();

buttons.addEventListener("click", () => selectMember(member.id));

//populate sidebar with members
// on click, show info of each member
// on back click, return to previous screen
