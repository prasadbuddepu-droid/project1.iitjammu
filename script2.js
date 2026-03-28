function setView(type){

const gallery = document.getElementById("gallery")

gallery.classList.remove("card-view","list-view","pack-view")

if(type==="list"){

gallery.classList.add("list-view")

}

else if(type==="card"){

gallery.classList.add("card-view")

}

else{

gallery.classList.add("pack-view")

}

const buttons=document.querySelectorAll(".controls button")

buttons.forEach(btn=>btn.classList.remove("active"))

event.target.classList.add("active")

}