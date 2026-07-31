const search = document.getElementById("filter");
const region = document.getElementById("regionFilter");
const budget = document.getElementById("budgetFilter");
const type = document.getElementById("typeFilter");

const destinations = document.querySelectorAll(".destination");

function filterDestinations() {

    const searchText = search.value.toLowerCase();
    const selectedRegion = region.value;
    const selectedBudget = budget.value;
    const selectedType = type.value;

    destinations.forEach(destination => {

        const title = destination.querySelector("h3").textContent.toLowerCase();

        const regionMatch =
            selectedRegion === "" ||
            destination.dataset.region === selectedRegion;

        const budgetMatch =
            selectedBudget === "" ||
            destination.dataset.budget === selectedBudget;

        const typeMatch =
            selectedType === "" ||
            destination.dataset.type === selectedType;

        const searchMatch = title.includes(searchText);

        if (regionMatch && budgetMatch && typeMatch && searchMatch) {
            destination.style.display = "";
        } else {
            destination.style.display = "none";
        }
    });
}

search.addEventListener("keyup", filterDestinations);
region.addEventListener("change", filterDestinations);
budget.addEventListener("change", filterDestinations);
type.addEventListener("change", filterDestinations);