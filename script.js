// Select the body and container elemetns
const body = document.querySelector("body");
const container = document.querySelector("#container");

// Create a variable for the grid size
const gridSize = 16;

// Using gridSize, loop through until i = 16x16
for (let i = 0; i < gridSize * gridSize; i++) {
    // Create a div to start the grid
    const grid = document.createElement("div");
    grid.classList.add("grid");
    // Append the div to the container
    container.append(grid);
    grid.addEventListener("mouseover", () => {
        grid.style.backgroundColor = "#000"
    });
}