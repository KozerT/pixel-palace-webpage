const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

const gameList = document.querySelector("#home-side-nav")

gameList.textContent = ""

allGames.forEach((game) => {
  const button = document.createElement("button")
  button.className = "side-button"

  const buttonParagraph = document.createElement("p")

  buttonParagraph.className = "side-btn-text"
  buttonParagraph.textContent = game.title
  button.append(buttonParagraph)

  gameList.append(button)
})
