window.onload = function(){

    const intro=document.getElementById("inicio");
    const content=document.getElementById("content");

    setTimeout(()=>{
        intro.classList.add("efeito-out")
        setTimeout(()=>{
            intro.style.display="none";
            if(content){
                content.classList.remove("hidden");
                content.classList.add("efeito-in");
            }
        },1000)
    },3000)
    
    //MENU HAMBURGUER
    const menuIcone= document.getElementById("menu-icone");
    const navMenu=document.querySelector("nav");
    if(menuIcone && navMenu){
        menuIcone.addEventListener("click",()=>{
            navMenu.classList.toggle("active");
            menuIcone.classList.toggle("open");
        })
    }
}





function trocar(cor){
    document.body.style.background = cor;
}
            





function trocar(cor){
    document.body.style.background = cor;
}