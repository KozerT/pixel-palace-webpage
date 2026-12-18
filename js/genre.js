import { allGames, createNavButton, itemsList } from "./home.js"

const genreHeading = document.querySelector(".showcase-greeting")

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

const genreName = filteredGames[0]?.genre

if (genreHeading && genreName) {
  genreHeading.textContent = `< ${genreName.toUpperCase()}`
}

filteredGames.forEach((game) => {
  itemsList.append(createNavButton(game))
})
