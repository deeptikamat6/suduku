function createBoard(initialBoard = Array(81).fill(0)) {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const cell = document.createElement("input");
            const value = initialBoard[r * 9 + c];

            cell.maxLength = 1;

            if (value !== 0) {
                cell.value = value;
                cell.classList.add("given");
                cell.disabled = true; 
            }

            cell.addEventListener("input", () => {
                let digit = parseInt(cell.value) || 0;
                cell.value = digit === 0 ? "" : digit;
                validate(r, c, digit);
            });

            boardDiv.appendChild(cell);
        }
    }
}

function getBoard() {
    const cells = document.getElementById("board").children;
    return Array.from(cells).map(x => parseInt(x.value) || 0);
}


//validate function checks whether a function is correct or not
function validate(row, col, digit) {
    let flat = getBoard();
    const board = [];
    for (let i = 0; i < 9; i++) board.push(flat.slice(i * 9, i * 9 + 9));

    fetch("/check", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ row, col, digit, board })
    })
    .then(res => res.json())
    .then(data => {
        const index = row * 9 + col;
        const cell = document.getElementById("board").children[index];

        cell.classList.remove("valid", "invalid");
        if (digit !== 0) {
            cell.classList.add(data.valid ? "valid" : "invalid");
        }

        checkCompletion();
    });
}


// SAMPLE SUDOKU STARTER BOARD
const samplePuzzle = [
  0,0,8, 0,0,0, 0,0,0,
  4,9,0, 1,5,7, 0,0,2,
  0,0,3, 0,0,4, 1,9,0,

  1,0,5, 0,6,0, 0,2,0,
  0,0,0, 0,2,0, 0,6,0,
  9,6,0, 4,0,5, 3,0,0,

  0,3,0, 0,7,2, 0,0,4,
  0,4,9, 0,3,0, 0,5,7,
  8,2,7, 0,0,9, 0,1,3
];

// Load puzzle initially
createBoard(samplePuzzle);

// Button click
function resetBoard() {
    // Reload puzzle into board
    createBoard(samplePuzzle);

    // Remove success message
    const msg = document.getElementById("message");
    msg.style.display = "none";
    msg.innerText = "";
}


// Check if puzzle is completed correctly
function checkCompletion() {
    const cells = document.getElementById("board").children;
    for (let i = 0; i < cells.length; i++) {
        if (cells[i].value === "" || cells[i].classList.contains("invalid")) {
            message.style.display = "none";
            message.innerText = "";
            return;
        }
    }
    document.getElementById("message").style.display = "inline-block";
    document.getElementById("message").innerText = "🎉 Sudoku Completed Successfully!";
}
