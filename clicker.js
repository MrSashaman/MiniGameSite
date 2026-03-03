let count = 0;
let gameOver = false;

function addClick() {

    if (!gameOver) {

        count++;

        if (count < 10) {
            document.getElementById("Level").innerText = "Level: Junior";
        }
        else if (count < 50) {
            document.getElementById("Level").innerText = "Level: Middle";
        }
        else if (count < 90) {
            document.getElementById("Level").innerText = "Level: Senior";
        }
        else if (count < 150) {
            document.getElementById("Level").innerText = "Level: Magister";
        }
        else {
            document.getElementById("Level").innerText = "YOU WIN!";
            gameOver = true;
        }

        document.getElementById("counter").innerText = "Clicks: " + count;
    }
    else {
        alert("Game already finished!");
    }
}