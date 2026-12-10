//  <!-- <a href="./index.html" class="header-nav-link" aria-current="page"
//             >Home</a
//           >
//           <a href="./pages/platformers.html" class="header-nav-link"
//             >Platformers</a
//           >
//           <a href="./pages/shooters.html" class="header-nav-link">Shooters</a>
//           <a href="./pages/puzzle.html" class="header-nav-link">Puzzle</a>
//           <a href="./pages/about-us.html" class="header-nav-link">About us</a> -->

const ROOT = document.body.id === "home" ? "./" : "../"

export const PAGES = {
  home: { name: "Home", url: `${ROOT}index.html` },
  platformers: { name: "Platformers", url: `${ROOT}pages/platformers.html` },
  shooters: { name: "Shooters", url: `${ROOT}pages/shooters.html` },
  puzzle: { name: "Puzzle", url: `${ROOT}pages/puzzle.html` },
  aboutUs: { name: "About us", url: `${ROOT}pages/about-us.html` },
}

const createLinks = (nav, linkCLass) => {
  if (!nav) return

  Object.entries(PAGES).forEach(([id, page]) => {
    const link = document.createElement("a")
    link.href = page.url
    link.textContent = page.name
    link.className = `${linkCLass} nav-${id}`
    nav.append(link)
  })
}

createLinks(document.getElementById("desktop-nav"), "header-nav-link")

createLinks(document.getElementById("mobile-menu"), "mobile-menu-link")
