function searchGames() {
    const searchInput = document.getElementById("searchInput");
    const gamesGrid = document.getElementById("gamesGrid");
    const noResults = document.getElementById("noResults");

    if (!searchInput || !gamesGrid || !noResults) {
        console.error("Search elements are missing from index.html.");
        return;
    }

    const query = searchInput.value.trim().toLocaleLowerCase();
    const gameCards = gamesGrid.querySelectorAll(".game-card");
    let visibleCount = 0;

    gameCards.forEach(card => {
        const titleElement = card.querySelector(".game-title");
        const title = (card.dataset.title || (titleElement ? titleElement.textContent : ""))
            .trim()
            .toLocaleLowerCase();
        const matches = title.includes(query);

        card.style.display = matches ? "flex" : "none";
        if (matches) visibleCount += 1;
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}