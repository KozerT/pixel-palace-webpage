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

const sortedHighscores = [...game.highscores].sort(
  (a, b) => a.score - b.score
)

const scoreBody = document.querySelector(".score-body")
const renderHighscores = (game) => {
  if (!scoreBody) return

  scoreBody.replaceChildren()

  const sortedHighscores = [...game.highscores].sort(
  (a, b) => b.score - a.score)
}


console.log(renderHighscores(game))


//TODO: this would be part of the object displaying functionality, image test for testing purpose only , so you can see it works
const imageTest = document.querySelector("#image-test-only")

const replaceImageUrlGenre = (game) => `../assets/${game.image}`

const renderImageTest = () => {
  filteredGames.forEach((game) => {
    const img = document.createElement("img")
    img.src = replaceImageUrlGenre(game)
    img.alt = game.title
    img.style.height = "100%"
    img.style.width = "auto"
    img.classList.add("image-test-only")

    imageTest.append(img)
  })
}

renderImageTest()
