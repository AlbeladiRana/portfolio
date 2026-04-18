/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


const showMoreBtn = document.getElementById("showMoreBtn");
const moreInfo = document.getElementById("moreInfo");

showMoreBtn.addEventListener("click", function () {
    if (moreInfo.style.display === "block") {
        moreInfo.style.display = "none";
        showMoreBtn.textContent = "Show More";
    } else {
        moreInfo.style.display = "block";
        showMoreBtn.textContent = "Show Less";
    }
});