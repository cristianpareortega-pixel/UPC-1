const servicios = document.querySelector('.nav a[href="#servicios"]')

/*Menú Servicios*/
servicios.addEventListener("click", (s) =>{
    s.preventDefault();
    const section = document.querySelector(".servicios");
    section.scrollIntoView({behavior:"smooth"})

})

/*Menú Novedades*/
const novedades = document.querySelector('.nav a[href="#novedades"]');

novedades.addEventListener("click", (n) =>{
    n.preventDefault();
    const section = document.querySelector(".novedades");
    section.scrollIntoView({behavior:"smooth"})

})
