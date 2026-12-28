// Select the body and container elemetns
const body = document.querySelector("body");
const container = document.querySelector("#container");

// Create a variable for the grid size
const gridSize = 16;

// Using gridSize, loop through until i = 16x16
function createGrid () {
        for (let i = 0; i < gridSize * gridSize; i++) {
        // Create a div to start the grid
        const grid = document.createElement("div");
        grid.classList.add("grid");
        // Append the div to the container
        container.append(grid);
        grid.addEventListener("mouseover", () => {
            grid.style.backgroundColor = "#000";
        });
    }
}

createGrid();

const button = document.createElement("button");
button.textContent = "Change Grid";
body.insertBefore(button, container);
button.addEventListener("click", () => {
    

    while (true) {
        const input = prompt("Enter a number from 1-100 to change the grid.");

        if (input === null) {
            return null;
        }

        const size = Number(input.trim());

        if (input.trim() !== "" && Number.isInteger(size) && size >= 1 && size <= 100) {
            container.replaceChildren();
        
            for (let i = 0; i < size * size; i++) {
                const grid = document.createElement("div");
                grid.classList.add("grid");
                grid.style.width = `calc(100% / ${size})`;
                grid.style.height = `calc(100% / ${size})`;
            
                container.append(grid);

                grid.addEventListener("mouseover", () => {
                    grid.style.backgroundColor = "#000";
                });
            }
        } else {
            alert("Please enter a number from 1-100");  
        }

        break;   
    }
})