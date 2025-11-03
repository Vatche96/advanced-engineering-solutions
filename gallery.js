// Javascript for gallery.html

const images = document.querySelectorAll('.product-images img');
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

images.forEach(img =>{
    img.addEventListener("click", () =>{
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
    });
});

lightbox.addEventListener("click", (e) =>{
    if (e.target !== lightboxImg){
        lightbox.classList.remove("active");
    }
});

window.addEventListener("load", () =>{
    document.getElementById("preloader").style.display = "none";
})