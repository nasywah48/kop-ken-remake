let menu = document.getElementById("menu");
let navbar = document.getElementById("navbar");
let icon = document.querySelector(".ri-close-line")

menu.addEventListener("click", (e) => {
    e.preventDefault(); //mencegah terjadinya reload halaman
    navbar.classList.remove("hidden");
})
icon.addEventListener("click", (e) => {
    e.preventDefault(); //mencegah terjadinya reload halaman
    navbar.classList.add("hidden");
})
