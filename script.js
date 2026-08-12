let destinations = [];


// ===============================
// GET HTML ELEMENTS
// ===============================

const grid =
    document.getElementById("destinationGrid");

const resultCount =
    document.getElementById("resultCount");

const emptyState =
    document.getElementById("emptyState");

const search =
    document.getElementById("search");

const budget =
    document.getElementById("budget");

const locationFilter =
    document.getElementById("location");

const type =
    document.getElementById("type");

const clearButton =
    document.getElementById("clearFilters");


// Modal elements

const modal =
    document.getElementById("modal");

const closeModal =
    document.getElementById("closeModal");


// ===============================
// LOAD JSON DATA
// ===============================

async function loadDestinations() {

    try {

        const response =
            await fetch("destinations.json");


        if (!response.ok) {

            throw new Error(
                "Unable to load JSON"
            );

        }


        // JSON → JavaScript object

        destinations =
            await response.json();


        // Create filter options

        createFilters();


        // Display destinations

        displayDestinations(destinations);

    }

    catch (error) {

        console.error(error);

        grid.innerHTML =
            "<p>Unable to load destinations.</p>";

    }
}


// ===============================
// CREATE FILTER OPTIONS
// ===============================

function createFilters() {

    // Get unique locations

    const locations =
        [...new Set(
            destinations.map(
                destination =>
                    destination.location
            )
        )];


    // Get unique travel types

    const types =
        [...new Set(
            destinations.map(
                destination =>
                    destination.type
            )
        )];


    // Add locations to dropdown

    locations.forEach(location => {

        const option =
            document.createElement("option");

        option.value = location;

        option.textContent = location;

        locationFilter.appendChild(option);

    });


    // Add travel types

    types.forEach(typeName => {

        const option =
            document.createElement("option");

        option.value = typeName;

        option.textContent = typeName;

        type.appendChild(option);

    });

}


// ===============================
// DISPLAY DESTINATIONS
// ===============================

function displayDestinations(data) {

    // Clear existing cards

    grid.innerHTML = "";


    // Update result count

    resultCount.textContent =
        `${data.length} destination(s)`;


    // No results

    if (data.length === 0) {

        emptyState.classList.remove("hidden");

        return;

    }


    emptyState.classList.add("hidden");


    // Create cards

    data.forEach(destination => {


        // Create article

        const card =
            document.createElement("article");

        card.className = "card";


        // Add HTML inside card

        card.innerHTML = `

            <img
                src="${destination.image}"
                alt="${destination.name}"
            >

            <div class="card-body">

                <span class="badge">
                    ${destination.type}
                </span>

                <h3>
                    ${destination.name}
                </h3>

                <p class="location">
                    ${destination.location}
                    •
                    ${destination.budget}
                </p>

                <p class="description">
                    ${destination.description}
                </p>

                <button
                    class="view-btn"
                    data-id="${destination.id}"
                >
                    View Details
                </button>

            </div>
        `;


        // Add card to DOM

        grid.appendChild(card);

    });

}


// ===============================
// FILTER FUNCTION
// ===============================

function filterDestinations() {

    const searchValue =
        search.value.toLowerCase();


    const budgetValue =
        budget.value;


    const locationValue =
        locationFilter.value;


    const typeValue =
        type.value;


    const filtered =
        destinations.filter(destination => {


            // Search

            const matchesSearch =

                destination.name
                    .toLowerCase()
                    .includes(searchValue)

                ||

                destination.location
                    .toLowerCase()
                    .includes(searchValue)

                ||

                destination.type
                    .toLowerCase()
                    .includes(searchValue);


            // Budget

            const matchesBudget =

                budgetValue === "all"

                ||

                destination.budget ===
                    budgetValue;


            // Location

            const matchesLocation =

                locationValue === "all"

                ||

                destination.location ===
                    locationValue;


            // Type

            const matchesType =

                typeValue === "all"

                ||

                destination.type ===
                    typeValue;


            return (

                matchesSearch &&

                matchesBudget &&

                matchesLocation &&

                matchesType

            );

        });


    // Display filtered results

    displayDestinations(filtered);

}


// ===============================
// SHOW DETAILS
// ===============================

function showDetails(id) {

    const destination =
        destinations.find(
            item => item.id === Number(id)
        );


    if (!destination) {
        return;
    }


    // Update modal using DOM

    document.getElementById(
        "modalImage"
    ).src = destination.image;


    document.getElementById(
        "modalImage"
    ).alt = destination.name;


    document.getElementById(
        "modalType"
    ).textContent = destination.type;


    document.getElementById(
        "modalTitle"
    ).textContent = destination.name;


    document.getElementById(
        "modalLocation"
    ).textContent =
        destination.location;


    document.getElementById(
        "modalDescription"
    ).textContent =
        destination.description;


    document.getElementById(
        "modalBudget"
    ).textContent =
        destination.budget;


    document.getElementById(
        "modalBestTime"
    ).textContent =
        destination.bestTime;


    document.getElementById(
        "modalCost"
    ).textContent =
        destination.cost;


    // Create highlights

    const highlights =
        document.getElementById(
            "modalHighlights"
        );


    highlights.innerHTML = "";


    destination.highlights.forEach(
        highlight => {

            const li =
                document.createElement("li");

            li.textContent = highlight;

            highlights.appendChild(li);

        }
    );


    // Show modal

    modal.classList.remove("hidden");

}


// ===============================
// BUTTON CLICK
// ===============================

grid.addEventListener(
    "click",
    function(event) {

        if (
            event.target.classList
                .contains("view-btn")
        ) {

            const id =
                event.target.dataset.id;

            showDetails(id);

        }

    }
);


// ===============================
// FILTER EVENTS
// ===============================

search.addEventListener(
    "input",
    filterDestinations
);

budget.addEventListener(
    "change",
    filterDestinations
);

locationFilter.addEventListener(
    "change",
    filterDestinations
);

type.addEventListener(
    "change",
    filterDestinations
);


// ===============================
// CLEAR FILTERS
// ===============================

clearButton.addEventListener(
    "click",
    function() {

        search.value = "";

        budget.value = "all";

        locationFilter.value = "all";

        type.value = "all";


        displayDestinations(
            destinations
        );

    }
);


// ===============================
// CLOSE MODAL
// ===============================

closeModal.addEventListener(
    "click",
    function() {

        modal.classList.add("hidden");

    }
);


// Close when clicking outside

modal.addEventListener(
    "click",
    function(event) {

        if (event.target === modal) {

            modal.classList.add("hidden");

        }

    }
);


// Close with ESC

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            modal.classList.add("hidden");

        }

    }
);


// ===============================
// START APPLICATION
// ===============================

loadDestinations();