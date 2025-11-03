const modal = document.getElementById("emailModal");
const btn = document.getElementById("contact-link");
const closeBtn = document.querySelector(".close");
const galleryButton = document.querySelector(".gallery-button");
const preloader = document.getElementById("preloader");

btn.addEventListener("click", (e) =>{
    e.preventDefault();
    modal.style.display = "block";
});

closeBtn.addEventListener("click", () =>{
    modal.style.display = "none";
});

window.addEventListener("click", (e) =>{
    if(e.target === modal){
        modal.style.display = "none";
    }
});

galleryButton.addEventListener("click", (e) =>{
    e.preventDefault();
    preloader.style.display = "flex";

    setTimeout (() =>{
        preloader.style.display = "none";
        document.querySelector(".gallery").scrollIntoView({behavior: "smooth"});
    }, 2000);
    });


window.addEventListener("load", () =>{
    document.getElementById("preloader").style.display = "none";
})

function updateNavSpacer(){
    const nav = document.querySelector("nav");
    const spacer = document.querySelector(".nav-spacer");
    if(!nav || !spacer) return;
    spacer.style.height = nav.offsetHeight + "px";
}

window.addEventListener("load", updateNavSpacer);
window.addEventListener("resize", updateNavSpacer);