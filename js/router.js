const Router={

go(screen){

document

.querySelectorAll(".screen")

.forEach(s=>s.classList.remove("active"));

const page=document.getElementById(screen);

if(page){

page.classList.add("active");

}

}

};