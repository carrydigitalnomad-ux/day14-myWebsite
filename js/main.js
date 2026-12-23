// 先聲明 const 變數 = 值;
// const myName = "凱睿";
// 先用 const，要改才用 let
// const 大部分的時候
// let   之後一定會改的值
let myName = "凱睿";
console.log("myName:"+myName);
myName = "Carry";
console.log("myName:"+myName);

document.querySelector("#nav-name").textContent = myName;
document.querySelector("#footer-name").textContent = myName;
document.querySelector("#title").textContent = `這是${myName}的個人網站`;


// =========================================

const moreBtn = document.querySelector("#more-btn");
const moreIntro = document.querySelector("#more-intro");

function toggleIntro() {
    moreIntro.classList.toggle("d-none");
    console.log(moreIntro);
}

moreBtn.addEventListener("click", toggleIntro);