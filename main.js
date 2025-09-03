console.log(window.scrollY);
 let sections = document.querySelectorAll(".trans");
 console.log(window.scrollY);
window.addEventListener("scroll", () => {

    window.addEventListener("scroll", () => {
        now = window.scrollY;
        
        if (now > 100) {
            sections[0].classList.add("appear");
        }
        if (now > 550) {
            sections[1].classList.add("appear");
        }
        if (now > 1000) {
            sections[2].classList.add("appear");
        }
});});
