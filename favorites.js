// This key is shared by every page so the same favorites appear across navigation.
const favoritesKey = "dakar-decouverte-favorites";

// Read the saved IDs and reject malformed stored data instead of hiding the problem.
function getFavorites() {
    const storedFavorites = localStorage.getItem(favoritesKey);
    if (storedFavorites === null) {
        return [];
    }

    const favorites = JSON.parse(storedFavorites);
    if (!Array.isArray(favorites) || favorites.some((favorite) => typeof favorite !== "string")) {
        throw new Error("La liste des favoris enregistrée est invalide.");
    }

    return favorites;
}

// Synchronize toggle labels, the header count, and the favorites-page cards.
function renderFavorites() {
    const favorites = new Set(getFavorites());

    document.querySelectorAll("[data-favorite-toggle]").forEach((button) => {
        const isFavorite = favorites.has(button.dataset.favoriteToggle);
        const icon = button.querySelector("[data-favorite-icon]");
        const label = button.querySelector("[data-favorite-label]");

        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute(
            "aria-label",
            `${isFavorite ? "Retirer" : "Ajouter"} ${button.dataset.placeName} ${isFavorite ? "des" : "aux"} favoris`
        );
        icon.textContent = isFavorite ? "♥" : "♡";
        label.textContent = isFavorite ? "Retirer des favoris" : "Ajouter aux favoris";
    });

    document.querySelectorAll("[data-favorite-count]").forEach((count) => {
        count.textContent = String(favorites.size);
    });

    let hasVisibleFavorite = false;
    document.querySelectorAll("[data-favorite-card]").forEach((card) => {
        const isFavorite = favorites.has(card.dataset.favoriteCard);
        card.hidden = !isFavorite;
        hasVisibleFavorite = hasVisibleFavorite || isFavorite;
    });

    const emptyState = document.querySelector("[data-favorites-empty]");
    if (emptyState) {
        emptyState.hidden = hasVisibleFavorite;
    }
}

// A toggle updates browser storage first, then refreshes every control on this page.
document.querySelectorAll("[data-favorite-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
        const favorites = new Set(getFavorites());
        const placeId = button.dataset.favoriteToggle;

        if (favorites.has(placeId)) {
            favorites.delete(placeId);
        } else {
            favorites.add(placeId);
        }

        localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
        renderFavorites();
    });
});

renderFavorites();
