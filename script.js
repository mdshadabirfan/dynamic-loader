const inner = document.querySelector(".inner");
const outer = document.querySelector(".outer");
const downloadBtn = document.querySelector(".download");
const percent = document.querySelector(".container h2")
const innerPercent = document.querySelector(".inner h4");
const progressText = document.querySelector("main p");


downloadBtn.addEventListener("click", increaseLoader);

function increaseLoader(){
    outer.style.height = "20px";
    innerPercent.style.display = "block";
    percent.style.opacity = 1;
    downloadBtn.textContent = "Download Now"
    let loaderPercent = 0;
    let randomTime = Math.floor(Math.random() * (100 + 1 - 50)) + 50;
    downloadBtn.pointerEvents = "none";

   let loaderInc =  setInterval(()=>{
        loaderPercent++;
        percent.textContent = loaderPercent + "%"
        innerPercent.textContent = loaderPercent + "%"
        inner.style.width = loaderPercent + "%";
        downloadBtn.textContent = "Downloading..."
        downloadBtn.style.pointerEvents = "none";
        downloadBtn.style.backgroundColor = "rgba(84, 133, 11, 0.32)"
    }, randomTime);

    setTimeout(()=>{
        clearInterval(loaderInc);
        downloadBtn.textContent = "Downloaded";
        
        progressText.innerHTML = `Your <span>song.mp3</span> downloaded in ${randomTime/10}s`;
    }, randomTime*100)


}