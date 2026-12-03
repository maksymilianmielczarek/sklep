"use strict";

const searchInput = document.querySelector("#wyszukiwarka");
const productCards = document.querySelectorAll(".product-card");

if (searchInput && productCards.length) {
	const params = new URLSearchParams(window.location.search);
	const initialQuery = (params.get("q") || "").trim();

	searchInput.value = initialQuery;

	const filterProducts = (query) => {
		const normalizedQuery = query.trim().toLocaleLowerCase("pl");

		productCards.forEach((card) => {
			const text = card.textContent.toLocaleLowerCase("pl");
			card.hidden = normalizedQuery !== "" && !text.includes(normalizedQuery);
		});
	};

	filterProducts(initialQuery);

	searchInput.addEventListener("input", (event) => {
		filterProducts(event.target.value);
	});
}
