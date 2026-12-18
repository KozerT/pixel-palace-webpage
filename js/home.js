import { PAGES, ROOT } from "./navigation.js"

const gameShowCase = document.querySelector(".game-showcase")
const backButton = document.querySelector("#btn-back-to-menu")
const gameCardImage = document.querySelector("#card-img")
const shortTitle = document.querySelector("#short-title")
const shortDescription = document.querySelector("#short-desc")
const releaseYearText = document.querySelector(".release-year-badge-text")
const multiplayerStatus = document.querySelector("#multiplayer-status")
const shortGenreLink = document.querySelector("#short-genre-link")
const shortGenreText = document.querySelector("#short-genre-text")
const readMoreBtn = document.querySelector("#read-more")
const readMoreLabel = document.querySelector(".label-wrapper-read-more")
const gameMetadata = document.querySelector("#game-metadata")
const keyGameDetails = document.querySelector("#key-game-details")
const platformsList = document.querySelector("#platforms-list")

export const itemsList = document.querySelector("#home-side-nav")

export const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

let selectedGame = null
let isReadMoreOpen = false

const createScoreRow = ({ player, score }, index) => {
  return `<tr class="score-${index + 1}">
    <td class="player">${player}</td>
    <td class="score">${score.toLocaleString("en-US")}</td>
  </tr>`
}

const trimmedDescription = (text) => {
  if (!text || text.length <= 150) return text

  return `${text.slice(0, 150)}...`
}

const renderDescription = () => {
  if (!selectedGame || !shortDescription) return

  shortDescription.textContent = isReadMoreOpen
    ? selectedGame.description
    : trimmedDescription(selectedGame.description)
}

const fillHighScores = (highscores) => {
  const scoreBody = document.querySelector(".score-body")
  if (!scoreBody) return

  const sortedHighscores = [...highscores].sort((a, b) => b.score - a.score)

  let rows = ""
  if (sortedHighscores.length === 0) {
    rows = `<tr><td class="player">No highscores yet</td></tr>`
  }

  sortedHighscores.forEach((highscore, index) => {
    rows = rows + createScoreRow(highscore, index)
  })

  scoreBody.innerHTML = rows
}

const fillPlatformsList = (game) => {
  if (!platformsList) return

  platformsList.textContent = ""

  game.platforms.forEach((platform) => {
    const listItem = document.createElement("li")
    console.log(listItem)
    listItem.textContent = platform
    platformsList.append(listItem)
  })
}

const fillNavCard = (item) => {
  if (gameCardImage) {
    gameCardImage.src = `${ROOT}assets/${item.image}`
    gameCardImage.alt = item.title
  }

  if (shortTitle) shortTitle.textContent = item.title
  renderDescription()
}

const fillKeyGameDetails = (game) => {
  if (!keyGameDetails) return

  keyGameDetails.textContent = ""

  const details = [
    { title: "Developer", value: game.developer },
    {
      title: "Max Players",
      value: `${game.maxPlayers} ${game.maxPlayers === 1 ? "player" : "players"}`,
    },
    {
      title: "Sequel",
      value: game.sequel === null ? "No sequel" : game.sequel,
    },
  ]

  const gameMetadataContainers = details.map(({ title, value }) => {
    const div = document.createElement("div")
    div.className = "key-game-metadata"

    const heading = document.createElement("h3")
    heading.className = "metadata-title"
    heading.textContent = title

    const paragraph = document.createElement("p")
    paragraph.textContent = value

    div.append(heading, paragraph)
    return div
  })

  keyGameDetails.append(...gameMetadataContainers)
}

const createGenreLink = (genre) => {
  if (!shortGenreLink || !shortGenreText) return
  Object.values(PAGES).forEach((page) => {
    if (page.url.includes(genre)) {
      shortGenreLink.href = page.url
      shortGenreText.textContent = page.name
    }
  })
}

const fillGameDetails = (game) => {
  if (releaseYearText) releaseYearText.textContent = game.year

  if (multiplayerStatus) {
    multiplayerStatus.textContent = `Multiplayer: ${game.isMultiplayer ? "Yes" : "No"}`
  }

  if (game.genre) createGenreLink(game.genre)
}

const openReadMoreContainer = (isOpen) => {
  isReadMoreOpen = isOpen
  gameMetadata?.classList.toggle("is-hidden", !isOpen)
  readMoreBtn.setAttribute("aria-expanded", isOpen ? "true" : "false")
  if (readMoreLabel)
    readMoreLabel.textContent = isOpen ? "Read Less" : "Read More"

  renderDescription()

  if (isOpen && selectedGame) {
    fillKeyGameDetails(selectedGame)
    fillPlatformsList(selectedGame)
  }

  if (isOpen && Array.isArray(selectedGame.highscores)) {
    fillHighScores(selectedGame.highscores)
  }
}

readMoreBtn?.addEventListener("click", () => {
  openReadMoreContainer(!isReadMoreOpen)
})

// mobile: back button slides the card away and shows the game list again
export const closeItemCard = () => {
  gameShowCase?.classList.remove("mobile-show-detail")

  const previous = itemsList.querySelector(".is-selected")
  previous?.classList.remove("is-selected")
  previous?.setAttribute("aria-pressed", "false")
}

export const selectItem = (itemId) => {
  if (!itemsList) return

  const game = allGames.find((item) => item.id === itemId)
  const button = document.getElementById(`game-${itemId}`)
  if (!game || !button) return

  if (button.classList.contains("is-selected")) {
    closeItemCard()
    return
  }

  // when click on different game;
  closeItemCard()
  selectedGame = game

  if (Array.isArray(selectedGame.highscores))
    fillHighScores(selectedGame.highscores)

  button.classList.add("is-selected")
  button.setAttribute("aria-pressed", "true")

  fillNavCard(selectedGame)
  renderDescription()
  fillGameDetails(selectedGame)
  fillKeyGameDetails(selectedGame)
  fillPlatformsList(selectedGame)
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

  backButton?.addEventListener("click", closeItemCard)
}

if (document.body.id === "home") {
  renderSidebar()
}
