let selectedGame = null
let gameList = document.querySelector("#home-side-nav")

const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

const renderGameList = () => {
  if (!gameList) return

  allGames.forEach((game) => {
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
    })
    gameList.append(button)
  })
}

renderGameList()
