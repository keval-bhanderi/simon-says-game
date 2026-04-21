let gameSeq = [];
let userSeq = [];

let start = false;
let level = 0;

let btns = ["yellow","red","green","purple"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if( start === false){
        console.log("game is start");
        start = true;

        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },100);
}

function levelUp(){
    userSeq = [];
    level ++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random()*3);
    let randcolor = btns[randIdx];
    let randBtn = document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    // console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx){

    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML = `Game over!<b>Your score was ${level} </b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        } , 150);
        reset();
    }
}

function btnPress(){
    let btn = this;
    btnFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
};

let allBtns = document.querySelectorAll(".btn");

for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    start = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
};