let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "green", "purple"];

let started = false;
let level = 0;
let highScore = 0;

let score = document.querySelector(".highScore");

let h2 = document.querySelector("h2");


//Selecting the full webpage for when user clicks on any button the game starts.
document.addEventListener("keypress", () => {
    if (started == false) {
        started = true;
        levelUp();
    }
});

//Game Generating Sequence
function gameFlash(btn) {
    btn.classList.add("gameflash");
    setTimeout(() => {
        btn.classList.remove("gameflash");
    }, 250)
}


//User Flash Button
function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, 250)
}


//Game Generating Sequence
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`

    let randomIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randomIdx];
    let randbtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
    
    gameFlash(randbtn);
};


// Function to check User answers are equal to Game sequence.
function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]) {
        // console.log("Same Value");
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if(level > highScore) {
            highScore = level;
            score.innerText = `High Score: ${highScore}`;
        }

        h2.innerHTML = `Game Over! Your score was <b>${level}</b>. <br>Press any key to start`;

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor = "white";
        }, 250)
        reset();
    }
    
}


//User Click Buttons
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
  
    checkAns(userSeq.length - 1);
}

// Selecting all the buttons to addd an event listener on them.
let allBtns = document.querySelectorAll(".btn");

for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
};


//When game over this functoin gets called to reset everything to start.
function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}
