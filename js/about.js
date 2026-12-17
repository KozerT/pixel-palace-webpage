import { allGames, createNavButton, itemsList } from "./home.js";

const MEMBERS = [
  {
    id: "melina",
    name: "Melina",
    github: "https://github.com/Melina4444",
    description:
      "Future goal - Fullstack developer and to be able to mix my passions of frontend and 3D-Art. I want to learn how to make visually stunning websites with the help of 3D components.",
    favoritegame: "Donkey Kong",
    image: "../assets/images/pixel-game-character-melina.png",
  },

  {
    id: "tetiana",
    name: "Tetiana",
    github: "https://github.com/KozerT",
    description: "Future Goal  - FullStack WebGL developer",
    favoritegame: "Sonic the Hedgehog",
    image: "../assets/images/pixel-game-character-tetiana.png",
  },

  {
    id: "dario",
    name: "Dario",
    github: "https://github.com/DarioA2001",
    description:
      "Future Goals - Become a future developer in a Game company. I get most of my inspiration from different visual novels or other form of internet media.",
    favoritegame: "Sonic the Hedgehog",
    image: "../assets/images/pixel-game-character-dario.png",
  },

  {
    id: "gabriel",
    name: "Gabriel",
    github: "https://github.com/Gabs-op",
    description:
      "Future Goals - Game Developer. As a developer, I'm someone who really likes to play around with UI elements and take inspiration from different kinds of media.",
    favoritegame: "Sonic the Hedgehog",
    image: "../assets/images/pixel-game-character-gabriel.png",
  },
];

const memberImage = document.querySelector("#card-img");
const memberName = document.querySelector("#short-title");
const memberDesc = document.querySelector("#short-desc");
const memberFavoriteGame = document.querySelector("#multiplayer-status");
const gitBtn = document.querySelector("#read-more-btn");
const releaseYearBadge = document.querySelector(".release-year-badge");
const memberImageWrapper = document.querySelector(".game-image-wrapper");
const backButton = document.querySelector(".back-button");

const showcaseSection = document.querySelector(".game-showcase");
const mainAreaSection = document.querySelector(".game-showcase-section");

if (memberImageWrapper) {
  memberImageWrapper.style.width = "600px";
  memberImageWrapper.style.height = "256px";
  memberImageWrapper.style.display = "flex";
  memberImageWrapper.style.justifyContent = "center";
  memberImageWrapper.style.alignItems = "center";
}

if (memberImage) {
  memberImage.style.width = "256px";
  memberImage.style.height = "100%";
  memberImage.style.objectPosition = "center";
  memberImageWrapper.style.objectFit = "contain";
}

if (mainAreaSection) {
  mainAreaSection.style.height = "450px";
}

if (releaseYearBadge) {
  releaseYearBadge.style.display = "none";
}

let gitUrl = "";

gitBtn?.addEventListener("click", () => {
  if (gitUrl) {
    window.open(gitUrl);
  }
});

const allMembers =
  typeof MEMBERS !== "undefined" && Array.isArray(MEMBERS) ? MEMBERS : [];

const selectMember = (memberId) => {
  if (!itemsList) return;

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

const showMemberList = () => {
  showcaseSection?.classList.remove("mobile-show-detail");
};

const renderSidebar = () => {
  if (!itemsList) return;
  allMembers.forEach((member) => {
    const button = createNavButton({ ...member, title: member.name });
    button.addEventListener("click", () => selectMember(member.id));
    itemsList.append(button);
  });

  backButton?.addEventListener("click", showMemberList);
};

renderSidebar();

const isDesktop = window.matchMedia("(min-width: 768px)").matches;

if (isDesktop && MEMBERS.length > 0) {
  selectMember(MEMBERS[0].id);
}
