import { PAGES, ROOT } from "./navigation.js"

const gameShowCase = document.querySelector(".game-showcase")
const backButton = document.querySelector("#btn-back-to-menu")
export const itemsList = document.querySelector("#home-side-nav")

export const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

let selectedGame = null

// to create a Score Row:
const createScoreRow = ({ player, score }, index) => {
  return `<tr class="score-${index + 1}">
    <td class="player">${player}</td>
    <td class="score">${score.toLocaleString("en-US")}</td>
  </tr>`
}

// to populate highscores inside the table
const fillHighScores = (highscores) => {
  const scoreBody = document.querySelector(".score-body")
  if (!scoreBody) return

  let rows = ""
  if (highscores.length === 0) {
    rows = `<tr><td class="player">No highscores yet</td></tr>`
  }

  highscores.forEach((highscore, index) => {
    rows = rows + createScoreRow(highscore, index)
  })

  scoreBody.innerHTML = rows
}

// this is generic function, we can use it for all game cards and for the about-us page;
const fillNavCard = (item) => {
  const image = document.querySelector("#card-img")
  image.src = `${ROOT}assets/${item.image}`
  image.alt = item.title

  document.querySelector("#short-title").textContent = item.title

  document.querySelector("#short-desc").textContent = item.description
}

const createGenreLink = (genre) => {
  const link = document.querySelector("#short-genre-link")
  const linkText = document.querySelector("#short-genre-text")

  Object.values(PAGES).forEach((page) => {
    if (page.url.includes(genre)) {
      link.href = page.url
      linkText.textContent = page.name
    }
  })
}

// only for games pages
const fillGameDetails = (game) => {
  document.querySelector(".release-year-badge-text").textContent = game.year
  document.querySelector("#multiplayer-status").textContent =
    `Multiplayer: ${game.isMultiplayer ? "Yes" : "No"}`

  createGenreLink(game.genre)
  fillHighScores(game.highscores)
}

// mobile: back button slides the card away and shows the game list again
const showGameList = () => {
  gameShowCase?.classList.remove("mobile-show-detail")

  const previous = itemsList.querySelector(".is-selected")
  previous?.classList.remove("is-selected")
  previous?.setAttribute("aria-pressed", "false")

  selectedGame = null
}

export const selectItem = (itemId) => {
  if (!itemsList) return

  const game = allGames.find((item) => item.id === itemId)
  const button = document.getElementById(`game-${itemId}`)
  if (!game || !button) return

  // opens and closes
  if (game === selectedGame) {
    showGameList()
    return
  }

  // when click on different game;
  showGameList()
  selectedGame = game

  button.classList.add("is-selected")
  button.setAttribute("aria-pressed", "true")

  fillNavCard(selectedGame)
  fillGameDetails(selectedGame)

  // mobile: slide the game card
  gameShowCase?.classList.add("mobile-show-detail")
}

export const createNavButton = (item) => {
  const button = document.createElement("button")
  button.className = "side-button"
  button.id = `game-${item.id}`
  const buttonParagraph = document.createElement("p")

  buttonParagraph.className = "side-btn-text"
  buttonParagraph.textContent = item.title
  button.append(buttonParagraph)

  button.addEventListener("click", () => selectItem(item.id))

  return button
}

export const renderSidebar = () => {
  allGames.forEach((game) => {
    itemsList.append(createNavButton(game))
  })

  backButton?.addEventListener("click", showGameList)
}

if (document.body.id === "home") {
  renderSidebar()
}
