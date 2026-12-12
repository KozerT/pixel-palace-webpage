const allGames = typeof games !== 'undefined' && Array.isArray(games) ? games : [];
allGames.forEach((game) => {
  console.log(game.title);
});
