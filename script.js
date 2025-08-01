

const heroImages = document.querySelectorAll('.hero-images');
const navBar = document.querySelector('.nav-bar');
const hero = document.getElementById('hero');

// window.addEventListener("scroll", () => {
//     if(window.scrollY>0){
//         navBar.classList.add("nav-bar-scrolled");
//         hero.style.top = "-100vh";
//     }else {
//         navBar.classList.remove("nav-bar-scrolled");
//         hero.style.top = "0";
//     }
// })

window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
        navBar.classList.add("nav-bar-scrolled");
        requestAnimationFrame(() => {
            hero.style.top = "-100vh";
        });
    } else {
        navBar.classList.remove("nav-bar-scrolled");
        requestAnimationFrame(() => {
            hero.style.top = "0";
        });
    }
});


const length = heroImages.length;
let flag = 0;

function startHeroSlideShow() {
        if(flag === (length - 1)){
            flag = 0;
            heroImages[length - 1].classList.remove('visible');
            heroImages[flag].classList.add('visible');
        }
        else {
            flag++
            heroImages[flag - 1].classList.remove('visible');
            heroImages[flag].classList.add('visible');
        }
    setTimeout(startHeroSlideShow, 5000)
}

startHeroSlideShow();