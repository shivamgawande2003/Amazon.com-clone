document.addEventListener("DOMContentLoaded", () => {
    // Toggle panel options on mobile
    const panelAll = document.querySelector(".panel-All");
    const panelOps = document.querySelector(".panel-ops");

    panelAll.addEventListener("click", () => {
        panelOps.classList.toggle("active");
    });
    const searchBtn = document.querySelector(".search-icon");
    const searchInput = document.querySelector(".search-input");

    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim();
        if(query) {
            alert("You searched for: " + query);
        } else {
            alert("Please enter a search term.");
        }
    });
});
