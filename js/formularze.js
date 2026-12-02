"use strict";

document.querySelectorAll("form[data-local-save]").forEach((form) => {
	const status = form.querySelector("[data-form-status]");
	const storageKey = `sklep.${form.dataset.localSave}.v1`;

	if (!status) {
		throw new Error("Brak elementu do wyświetlenia statusu zapisu formularza.");
	}

	form.addEventListener("submit", (event) => {
		event.preventDefault();

		const data = {};
		new FormData(form).forEach((value, name) => {
			if (name === "haslo" || typeof value !== "string") {
				return;
			}

			if (Object.prototype.hasOwnProperty.call(data, name)) {
				const previousValue = data[name];
				data[name] = Array.isArray(previousValue)
					? [...previousValue, value]
					: [previousValue, value];
			} else {
				data[name] = value;
			}
		});

		let records;
		try {
			const storedRecords = window.localStorage.getItem(storageKey);
			records = storedRecords === null ? [] : JSON.parse(storedRecords);
		} catch (error) {
			console.error("Nie można odczytać lokalnych zapisów formularza.", error);
			status.dataset.state = "error";
			status.textContent = "Nie można odczytać zapisanych danych w tej przeglądarce.";
			status.hidden = false;
			status.setAttribute("role", "alert");
			return;
		}

		if (!Array.isArray(records)) {
			status.dataset.state = "error";
			status.textContent = "Zapisane dane mają nieprawidłowy format. Niczego nie nadpisano.";
			status.hidden = false;
			status.setAttribute("role", "alert");
			return;
		}

		records.push({
			zapisano: new Date().toISOString(),
			dane: data
		});

		try {
			window.localStorage.setItem(storageKey, JSON.stringify(records));
		} catch (error) {
			console.error("Nie można zapisać formularza w przeglądarce.", error);
			status.dataset.state = "error";
			status.textContent = "Nie udało się zapisać danych. Sprawdź ustawienia pamięci przeglądarki.";
			status.hidden = false;
			status.setAttribute("role", "alert");
			return;
		}

		status.dataset.state = "success";
		status.textContent = `Zapisano lokalnie. Dane są dostępne tylko w tej przeglądarce na tym urządzeniu (zapisów: ${records.length}).`;
		status.hidden = false;
		status.setAttribute("role", "status");
	});
});
