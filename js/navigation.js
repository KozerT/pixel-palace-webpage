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

//  <button
//       class="mobile-menu-btn"
//       id="mobile-menu-btn"
//       type="button"
//       aria-label="Menu"
//       aria-controls="mobile-menu"
//       popovertarget="mobile-menu"
//     >
//       <!-- <span class="mobile-btn-bar" aria-hidden="true"></span>
//       <span class="mobile-btn-bar" aria-hidden="true"></span>
//       <span class="mobile-btn-bar" aria-hidden="true"></span> -->
//     </button>

const createMenuBars = (button) => {
  if (!button) return

  for (let i = 0; i < 3; i++) {
    const bar = document.createElement("span")
    bar.className = "mobile-btn-bar"
    bar.setAttribute("aria-hidden", true)
    button.append(bar)
  }
}

createMenuBars(document.querySelector(".mobile-menu-btn"))
