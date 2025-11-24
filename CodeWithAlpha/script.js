document.addEventListener("DOMContentLoaded", () => {
    const thumbs = document.querySelectorAll(".imgshow");
    const lightbox = document.getElementById("lightbox");
    const mainImg = document.getElementById("mainImg");

    let currentIndex = 0;

    thumbs.forEach((img, i) => {
        img.addEventListener("click", () => {
            currentIndex = i;
            mainImg.src = thumbs[currentIndex].src;   
            lightbox.style.display = "flex";        
        });
    });

    document.getElementById("nextBtn").onclick = () => {
        currentIndex = (currentIndex + 1) % thumbs.length;
        mainImg.src = thumbs[currentIndex].src;
    };

    document.getElementById("prevBtn").onclick = () => {
        currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
        mainImg.src = thumbs[currentIndex].src;
    };

    document.getElementById("closeBtn").onclick = () => {
        lightbox.style.display = "none";
    };
});
document.addEventListener("DOMContentLoaded", () => {
    const filterBtns = document.querySelectorAll(".filter-btn"); 
    const cards = document.querySelectorAll(".card");           

    filterBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault(); 
            const category = btn.getAttribute("data-category");

            cards.forEach(card => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.style.display = "block"; 
                } else {
                    card.style.display = "none";  
                }
            });
        });
    });
});
