import { allGames, createNavButton, itemsList } from "./home.js"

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
  itemsList.append(createNavButton(game))
})

renderImageTest()
