const gameShowCase = document.querySelector(".game-showcase")
const backButton = document.querySelector("#btn-back-to-menu")
export const itemsList = document.querySelector("#home-side-nav")

export const allGames =
  typeof games !== "undefined" && Array.isArray(games) ? games : []

let selectedGame = null

export const selectItem = (itemId) => {
  if (!itemsList) return

  // find better here then filter, bc find returns first matching object, but filter returns array of matching objects;
  const game = allGames.find((item) => item.id === itemId)
  const button = document.getElementById(`game-${itemId}`)
  if (!game || !button) return

  selectedGame = game

  const previous = itemsList.querySelector(".is-selected")
  previous?.classList.remove("is-selected")
  previous?.setAttribute("aria-pressed", "false")

  button.classList.add("is-selected")
  button.setAttribute("aria-pressed", "true")

  console.log(selectedGame)

  // mobile: slide the game card in (genre pages have no card yet, hence ?.)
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

// mobile: back button slides the card away and shows the game list again
const showGameList = () => {
  gameShowCase?.classList.remove("mobile-show-detail")
}

//TODO: this would be part of the object displaying functionality, image test for testing purpose only , so you can see it works
const imageTest = document.querySelector("#image-test-only")
const replaceImageUrlRoot = (game) => `./assets/${game.image}`

const renderImageTest = () => {
  allGames.forEach((game) => {
    const img = document.createElement("img")
    img.src = replaceImageUrlRoot(game)
    img.alt = game.title
    img.style.height = "100%"
    img.style.width = "auto"
    img.classList.add("image-test-only")

    imageTest.append(img)
  })
}

export const renderSidebar = () => {
  allGames.forEach((game) => {
    itemsList.append(createNavButton(game))
  })

  backButton?.addEventListener("click", showGameList)
}

if (document.body.id === "home") {
  renderSidebar()
  renderImageTest()
}
