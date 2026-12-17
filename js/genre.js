import { allGames, createGameButton, gameList, selectGame } from "./home.js"

const page = document.body.id
let genre = ""

if (page === "platformers") {
  genre = "platformer"
} else if (page === "shooters") {
  genre = "shooter"
} else if (page === "puzzle") {
  genre = "puzzle"
}

const filteredGames = allGames.filter((game) => game.genre === genre)


filteredGames.forEach((game) => {
  const button = createGameButton(game)
  button.addEventListener("click", () => renderPlatforms(game))
  gameList.append(button)
})



const platformsList = document.getElementById("platforms-list")

const renderPlatforms = (game) => {
  if (!platformsList || !game) return
  platformsList.textContent = ""

  game.platforms.forEach((platform) => {
    const item = document.createElement("li")
    item.textContent = platform
    platformsList.append(item)
  })
}