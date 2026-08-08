const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
};

const projectsScroll = document.querySelector('#projects-scroll');
const leftArrow = document.querySelector('#left-arrow');
const rightArrow = document.querySelector('#right-arrow');

const scrollAmount = 400;

// Right Arrow
rightArrow.addEventListener('click', () => {
    projectsScroll.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});


// Left Arrow
leftArrow.addEventListener('click', () => {
    projectsScroll.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});