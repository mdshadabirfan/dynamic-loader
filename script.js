const text = document.querySelector(".card p");
const outer = document.querySelector(".outer");
const inner = document.querySelector(".inner");
const percent = document.querySelector(".inner h4");
const btn = document.querySelector(".download");


btn.addEventListener("click", increasePercent);


function increasePercent(){

    buttonStyle();

    outer.style.height = "20px";
    percent.style.display = "block";

    let randomTime = Math.floor(Math.random() * (100 + 1 - 50)) + 50;
    let loaderPercent = 0;

    let increment = setInterval(()=>{
        loaderPercent++;
        percent.textContent = loaderPercent + "%";
        inner.style.width = loaderPercent + "%";
    }, randomTime)

    setTimeout(()=>{
        clearInterval(increment);
        btn.textContent = "Downloaded";
        text.innerHTML = `Your <span>song.mp3</span> downloaded in ${randomTime/10}`;
    }, randomTime*100)
}

function buttonStyle(){
    btn.style.pointerEvents = 'none';
    btn.style.opacity = 0.5;
    btn.textContent = "Downloading";
}
