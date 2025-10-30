// 🕒 Vaqtni yangilash
function updateTime() {
    const now = new Date();
    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("time").textContent = `${h}:${m}`;
}
setInterval(updateTime, 1000);
updateTime();

// 🖼️ Rasm o‘zgarishlari (yumshoq o‘tish bilan)
function smoothImageChange(imgId, images, interval) {
    const img = document.getElementById(imgId);
    let index = 0;

    setInterval(() => {
        img.classList.add("fade"); // Fade chiqish
        setTimeout(() => {
            index = (index + 1) % images.length;
            img.src = images[index];
            img.classList.remove("fade"); // Fade kirish
        }, 800);
    }, interval);
}

// 🔁 Har bir karta uchun alohida sikl
smoothImageChange("img1", ["media/image1.png", "media/image2.png", "media/image3.png", "media/image4.png"], 4000);
smoothImageChange("img2", ["media/image2.png", "media/image3.png", "media/image4.png", "media/image1.png"], 6000);
smoothImageChange("img3", ["media/image3.png", "media/image4.png", "media/image1.png", "media/image2.png"], 8000);
smoothImageChange("img4", ["media/image4.png", "media/image1.png", "media/image2.png", "media/image3.png"], 10000);
