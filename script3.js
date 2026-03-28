const cards = document.querySelectorAll(".card");

cards.forEach((card,i)=>{

setInterval(()=>{

card.style.transform =
`translateY(${Math.sin(Date.now()/600+i)*10}px)`;

},30);

});