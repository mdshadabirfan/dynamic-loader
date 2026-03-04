const inner = document.querySelector(".inner");
const downloadBtn = document.querySelector(".download");
const percent = document.querySelector(".container h2")
const innerPercent = document.querySelector(".inner h4");
const progressText = document.querySelector("main p");


downloadBtn.addEventListener("click", increaseLoader);

function increaseLoader(){
    innerPercent.style.display = "block";
    downloadBtn.textContent = "Download Now"
    let loaderPercent = 0;
    let randomTime = Math.floor(Math.random() * (100 + 1 - 50)) + 50;
    console.log(`Your song.mp3 downloaded in ${randomTime/10}s`);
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