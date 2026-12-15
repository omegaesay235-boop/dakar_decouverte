// These controls and cards are identified by their IDs and data attributes in lieux.html.
const searchInput = document.querySelector("#place-search");
const categoryFilter = document.querySelector("#place-category");
const filterForm = document.querySelector("#place-filters");
const resultMessage = document.querySelector("#place-results");
const emptyMessage = document.querySelector("#place-empty");
const placeCards = [...document.querySelectorAll("[data-place-card]")];

// Remove accents and normalize case so searches such as "ile goree" still match.
function normalizeText(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr");
}

// A card stays visible only when every search term and the selected category match.
function filterPlaces() {
    const queryTerms = normalizeText(searchInput.value.trim())
        .split(/\s+/)
        .filter(Boolean);
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    placeCards.forEach((card) => {
        const searchableText = normalizeText(
            `${card.dataset.placeName} ${card.dataset.placeArea}`
        );
        const matchesQuery = queryTerms.every((term) => searchableText.includes(term));
        const matchesCategory =
            selectedCategory === "all" ||
            card.dataset.placeCategory === selectedCategory;

        card.hidden = !matchesQuery || !matchesCategory;
        if (!card.hidden) {
            visibleCount += 1;
        }
    });

    resultMessage.textContent = `${visibleCount} ${visibleCount > 1 ? "lieux affichés" : "lieu affiché"}.`;
    emptyMessage.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterPlaces);
categoryFilter.addEventListener("change", filterPlaces);

// Keep Enter from submitting the static search form and reloading the page.
filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
});

// Reset both controls explicitly so the cards and result message update immediately.
filterForm.addEventListener("reset", (event) => {
    event.preventDefault();
    searchInput.value = "";
    categoryFilter.value = "all";
    filterPlaces();
});

filterPlaces();
