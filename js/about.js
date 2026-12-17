import { selectItem, createNavButton, itemsList } from "./home.js";

const MEMBERS = [
  {
    id: "melina",
    name: "Melina",
    github: "https://github.com/Melina4444",
    description:
      "My future goal is to be able to mix my passions of frontend and 3D-Art. I want to learn how to make visually stunning websites with the help of 3D components.",
    favoritegame: "Donkey Kong",
    image: "../assets/images/pixel-game-character-melina.png",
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

const memberImage = document.querySelector("#card-img");
const memberName = document.querySelector("#short-title");
const memberDesc = document.querySelector("#short-desc");
const memberFavoriteGame = document.querySelector("#multiplayer-status");
const gitBtn = document.querySelector("#read-more-btn");
const releaseYearBadge = document.querySelector(".release-year-badge");

const showcaseSection = document.querySelector(".game-showcase");
/* 
if (showcaseSection) {
  showcaseSection.style.display = "none";
}
 */

if (releaseYearBadge) {
  releaseYearBadge.style.display = "none";
}

let gitUrl = "";

gitBtn?.addEventListener("click", () => {
  if (gitUrl) {
    window.open(gitUrl);
  }
});

const selectMember = (memberId) => {
  if (!itemsList) return;

  const allMembers =
    typeof MEMBERS !== "undefined" && Array.isArray(MEMBERS) ? MEMBERS : [];
  const member = MEMBERS.find((item) => item.id === memberId);
  const button = document.getElementById(`game-${memberId}`);
  if (!member || !button) return;

  const previous = itemsList.querySelector(".is-selected");
  previous?.classList.remove("is-selected");
  previous?.setAttribute("aria-pressed", "false");

  button.classList.add("is-selected");
  button.setAttribute("aria-pressed", "true");

  if (memberImage) {
    memberImage.src = member.image;
  }
  if (memberName) {
    memberName.textContent = member.name;
  }

  if (memberDesc) {
    memberDesc.textContent = member.description;
  }
  if (memberFavoriteGame) {
    memberFavoriteGame.textContent = member.favoritegame;
  }
  gitUrl = member.github;

  showcaseSection?.classList.add("mobile-show-detail");
};

const renderSidebar = () => {
  if (!itemsList) return;
  MEMBERS.forEach((member) => {
    const button = createNavButton({ ...member, title: member.name });
    button.addEventListener("click", () => selectMember(member.id));
    itemsList.append(button);
  });
};

/* 
renderSidebar(MEMBERS);
console.log(allMembers); */
renderSidebar();

if (MEMBERS.length > 0) {
  selectMember(MEMBERS[0].id);
}

//populate sidebar with members
// on click, show info of each member
// on back click, return to previous screen
