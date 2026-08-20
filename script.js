const zooms=[...document.querySelectorAll(".zoom")],box=document.getElementById("lightbox"),large=document.getElementById("large");let cur=0;
function openAt(i){cur=i;large.src=zooms[i].dataset.img;box.classList.add("open")}
zooms.forEach((z,i)=>z.addEventListener("click",()=>openAt(i)));
document.getElementById("close").onclick=()=>box.classList.remove("open");
document.getElementById("prev").onclick=()=>openAt((cur-1+zooms.length)%zooms.length);
document.getElementById("next").onclick=()=>openAt((cur+1)%zooms.length);
box.addEventListener("click",e=>{if(e.target===box)box.classList.remove("open")});
document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")box.classList.remove("open");if(e.key==="ArrowLeft")document.getElementById("prev").click();if(e.key==="ArrowRight")document.getElementById("next").click()});