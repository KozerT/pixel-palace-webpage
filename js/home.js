let gameList = document.querySelector("#home-side-nav")
const gameShowCase = document.querySelector(".game-showcase")
const backButton = document.querySelector("#btn-back-to-menu")

export const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

let selectedGame = null

export const selectGame = (gameId) => {
  if (!gameList) return

  // find better here then filter, bc find returns first matching object, but filter returns array of matching objects;
  const game = allGames.find((item) => item.id === gameId)
  const button = document.getElementById(`game-${gameId}`)
  if (!game || !button) return

  selectedGame = game

  const previous = gameList.querySelector(".is-selected")
  previous?.classList.remove("is-selected")
  previous?.setAttribute("aria-pressed", "false")

  button.classList.add("is-selected")
  button.setAttribute("aria-pressed", "true")

  //TODO: card showing logic would be here;
  button.classList.add("is-selected")
  button.setAttribute("aria-pressed", true)

  gameShowCase.classList.add("mobile-show-detail")
}

const createGameButton = (game) => {
  const button = document.createElement("button")
  button.className = "side-button"
  button.id = `game-${game.id}`
  const buttonParagraph = document.createElement("p")

  buttonParagraph.className = "side-btn-text"
  buttonParagraph.textContent = game.title
  button.append(buttonParagraph)

  button.addEventListener("click", () => selectGame(game.id))

  return button
}

const showGameList = () => {
  gameShowCase.classList.remove("mobile-show-detail")
}

export const renderSidebar = () => {
  allGames.forEach((game) => {
    gameList.append(createGameButton(game))
  })

  backButton.addEventListener("click", showGameList)
}

renderSidebar()
