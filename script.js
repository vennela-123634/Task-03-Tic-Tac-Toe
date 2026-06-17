let cells = document.querySelectorAll(".cell");
let player = "X";

cells.forEach(cell => {
    cell.onclick = function() {

        if (cell.innerHTML == "") {
            cell.innerHTML = player;

            player = player == "X" ? "O" : "X";

            check();
        }
    }
});


function check() {

    let win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];


    for (let x of win) {

        if (
            cells[x[0]].innerHTML &&
            cells[x[0]].innerHTML ==
            cells[x[1]].innerHTML &&
            cells[x[1]].innerHTML ==
            cells[x[2]].innerHTML
        ) {

            document.getElementById("winner").innerHTML =
                cells[x[0]].innerHTML + " Wins";

        }

    }

}