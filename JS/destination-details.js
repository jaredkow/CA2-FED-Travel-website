const params = new URLSearchParams(window.location.search);
const destination = params.get("id");

const destinations = document.querySelectorAll("article > div");

// Hide all destinations
destinations.forEach(place => {
    place.classList.add("d-none");
});

// Show selected destination
const selected = document.getElementById(destination);

if (selected) {
    selected.classList.remove("d-none");
}else {
    // No id in the URL, so show all destinations
    destinations.forEach(place => {
        place.classList.remove("d-none");
    });
}