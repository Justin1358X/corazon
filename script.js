for(let s=0; s<150; s++){
  let e=document.createElement("div");
  e.className="estrella";
  let tam=Math.random()*3+1;
  e.style.width=tam+"px";
  e.style.height=tam+"px";
  e.style.left=Math.random()*100+"vw";
  e.style.top=Math.random()*100+"vh";
  document.body.appendChild(e);
}

function abrir(){
  document.getElementById("inicio").style.display="none";
  document.getElementById("sorpresa").style.display="flex";

  const frase="No sé qué tienes, pero no dejo de pensar en ti";
  let i=0;

  let escribir=setInterval(()=>{
    document.getElementById("frase").textContent=frase.slice(0,i+1);
    i++;
    if(i>=frase.length) clearInterval(escribir);
  },120);
}