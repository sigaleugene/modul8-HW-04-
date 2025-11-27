 const startBtn = document.querySelector(".start-btn");
// const interruptBtn = document.querySelector(".interrupt-btn");
 const wrap = document.querySelector(".wrap");

//показываем loader
function showLoader() {
    document.getElementById("loader").style.display = "flex";
  }

//скрываем loader
function hideLoader() {
    document.getElementById("loader").style.display = "none";
  }


function createImg(data) {
  for (const element of data) {
    let img= `<img src='${element.url}'></img>`;
    wrap.innerHTML = img + wrap.innerHTML;
  }
}

function startLoad() {
    console.log("Выполнение асинхронной операции");
    showLoader();

    fetch("https://api.thecatapi.com/v1/images/search?limit=50")
      .then(res => res.json()).then(data=>{
        createImg(data);
      })
      .finally( ()=>{ hideLoader(); console.log("finally");});
}

startBtn.addEventListener("click", () => {
    startLoad();
});
