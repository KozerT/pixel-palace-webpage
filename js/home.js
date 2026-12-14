export function allGames(genre) {
  if (!genre) return [...games];
  return games.filter((game) => game.genre === genre);
}

if (document.body.id === "home") {
  allGames().forEach((game) => console.log(game.title));
}