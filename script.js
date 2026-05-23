let display = document.getElementById("display");

let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");

let lapList = document.getElementById("lapList");

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay(){

    let h = hours < 10 ? "0" + hours : hours;

    let m = minutes < 10 ? "0" + minutes : minutes;

    let s = seconds < 10 ? "0" + seconds : seconds;

    let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

    display.innerText = `${h}:${m}:${s}:${ms}`;
}

function stopwatch(){

    milliseconds++;

    if(milliseconds == 100){

        milliseconds = 0;

        seconds++;
    }

    if(seconds == 60){

        seconds = 0;

        minutes++;
    }

    if(minutes == 60){

        minutes = 0;

        hours++;
    }

    updateDisplay();
}

startBtn.addEventListener("click", function(){

    if(timer !== null){

        clearInterval(timer);
    }

    timer = setInterval(stopwatch,10);

});

pauseBtn.addEventListener("click", function(){

    clearInterval(timer);

});

resetBtn.addEventListener("click", function(){

    clearInterval(timer);

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    lapList.innerHTML = "";
});

lapBtn.addEventListener("click", function(){

    let li = document.createElement("li");

    li.innerText = display.innerText;

    lapList.appendChild(li);

});