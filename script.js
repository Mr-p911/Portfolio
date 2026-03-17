const hamburger = document.querySelector('.hamburger');
const menuItems = document.querySelector('.menuItems');
const navLinks = document.querySelectorAll('.menuItems a');

hamburger.addEventListener('click', () =>{
    hamburger.classList.toggle('active');
    menuItems.classList.toggle('active');
})
AOS.init({
    duration: 500,
    once: true,
    offset: 100,
   // disable: 'mobile'
});
navLinks.forEach(link => {
    link.addEventListener('click', () =>{
        hamburger.classList.remove('active');
        menuItems.classList.remove('active');
    })
})