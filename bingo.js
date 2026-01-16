const ranges = {
  B: [1, 15],
  I: [16, 30],
  N: [31, 45],
  G: [46, 60],
  O: [61, 75]
};

function getRandomNumbers(min, max, count) {
  const nums = [];
  while (nums.length < count) {
    const n = Math.floor(Math.random() * (max - min + 1)) + min;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums;
}

function generateBingoCard() {
  const table = document.getElementById("bingo-card");
  table.innerHTML = "";

  // Header row
  const header = document.createElement("tr");
  Object.keys(ranges).forEach(letter => {
    const th = document.createElement("th");
    th.textContent = letter;
    header.appendChild(th);
  });
  table.appendChild(header);

  // Generate columns
  const columns = {};
  for (const letter in ranges) {
    const [min, max] = ranges[letter];
    columns[letter] = getRandomNumbers(min, max, 5);
  }

  // Create rows
  for (let row = 0; row < 5; row++) {
  const tr = document.createElement("tr");

  Object.keys(ranges).forEach((letter, colIndex) => {
    const td = document.createElement("td");

    td.dataset.row = row;
    td.dataset.col = colIndex;

    if (row === 2 && colIndex === 2) {
      td.textContent = "FREE";
      td.className = "free marked"; // FREE counts as marked
    } else {
      td.textContent = columns[letter][row];
    }

    td.addEventListener("click", () => {
      td.classList.toggle("marked");
      checkForBingo();
    });

    tr.appendChild(td);
  });

  table.appendChild(tr);
}

}

// Generate initial card
generateBingoCard();
function checkForBingo() {
  const cells = document.querySelectorAll("#bingo-card td");
  const grid = [...cells];

  // Clear previous bingo highlights
  grid.forEach(cell => cell.classList.remove("bingo"));

  let hasBingo = false;

  const lines = [];

  // Rows
  for (let r = 0; r < 5; r++) {
    lines.push(grid.filter(c => +c.dataset.row === r));
  }

  // Columns
  for (let c = 0; c < 5; c++) {
    lines.push(grid.filter(cel => +cel.dataset.col === c));
  }

  // Diagonals
  lines.push(grid.filter(c => +c.dataset.row === +c.dataset.col));
  lines.push(grid.filter(c => +c.dataset.row + +c.dataset.col === 4));

  // Check each line
  lines.forEach(line => {
    if (line.every(cell => cell.classList.contains("marked"))) {
      hasBingo = true;
      line.forEach(cell => cell.classList.add("bingo"));
    }
  });

  document.getElementById("bingo-status").style.display =
    hasBingo ? "block" : "none";
}

const themeSelect = document.getElementById("theme-select");

themeSelect.addEventListener("change", () => {
  document.body.className = themeSelect.value;
});
document.body.className = "theme-sci-fi";
