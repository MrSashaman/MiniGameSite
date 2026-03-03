let health = 5;
let gameOver = false;

function Check() {

    if (gameOver) {
        alert("Game finished!");
        return;
    }

    function getRndInteger(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    const randomNumber = getRndInteger(1, 10);
    console.log("Computer number:", randomNumber);

    const playerNumber = Number(document.getElementById("playerInput").value);

    if (playerNumber === randomNumber) {
        alert("You Win!");
        gameOver = true;
    } else {
        health--;
        alert("Wrong! Health left: " + health);

        if (health <= 0) {
            alert("YOU LOST!!!");
            gameOver = true;
        }
    }
}