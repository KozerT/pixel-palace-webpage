import { allGames, createGameButton, gameList } from "./home.js"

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
  gameList.append(createGameButton(game))
})



