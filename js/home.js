let selectedGame = null
let gameList = document.querySelector("#home-side-nav")

const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

const createGameButton = (game) => {
  const button = document.createElement("button")
  button.className = "side-button"

  const buttonParagraph = document.createElement("p")

  buttonParagraph.className = "side-btn-text"
  buttonParagraph.textContent = game.title
  button.append(buttonParagraph)

  button.addEventListener("click", () => {
    selectedGame = game
    const previous = gameList.querySelector(".is-selected")
    previous?.classList.remove("is-selected")
    previous?.setAttribute("aria-pressed", "false")

    button.classList.add("is-selected")
    button.setAttribute("aria-pressed", "true")
  })

  return button
}

const renderSidebar = () => {
  if (!gameList) return

  allGames.forEach((game) => {
    gameList.append(createGameButton(game))
  })
}

renderSidebar()
