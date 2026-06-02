let gameSeq = [];
let userSeq = [];
let btns = ["blue", "orange", "red", "yellow"]
let start = false;
let level = 0;
let h2 = document.querySelector("h2");
let body = document.querySelector("body")
document.addEventListener("keypress", function () {
    if (start == false) {
        start = true;
        levelUp();
    }
})

function levelUp() {
    userSeq=[]
    level++;
    h2.innerText = "Level " + level
    //random choosing
    let idx = Math.floor(Math.random() * 3);
    let randColor = btns[idx];
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor)
    console.log(gameSeq)
    gameFlash(randBtn);
    screenFlash(randColor);
}

function gameFlash(btn) {
    btn.classList.add("gameFlash");
    setTimeout(function () {
        btn.classList.remove("gameFlash")
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash")
    }, 250);

}

function screenFlash(color) {
    body.classList.add(color);
    setTimeout(function () {
        body.classList.remove(color)
    }, 250);
}
function lostFlash() {
    body.classList.add("lost");
    setTimeout(function () {
        body.classList.remove("lost")
    }, 250);
}

function check(idx) {
    if (gameSeq[idx] == userSeq[idx]) {
        if (gameSeq.length == userSeq.length) {
            setTimeout(levelUp(),800)
        }

    } else {
        h2.innerText = `Game Over! Your score was ${level-1}
          Press any key to restart`;
        lostFlash()
        start=false;
        level=0;
        gameSeq=[];
        userSeq=[]

    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor)

    console.log(userSeq);
    check(userSeq.length-1)
}

let allBtns = document.querySelectorAll("button");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress)
}