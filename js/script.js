const rightHeart = document.querySelector('.loveright');
const leftHeart = document.querySelector('.loveleft');
const slide = document.querySelector('.img_container');
const close = document.querySelector('.close');

function openHeart(){
    rightHeart.style.marginRight = "100%";
    rightHeart.style.transition = "all 1s ease"
    slide.style.marginTop = "0";
    slide.style.transition = "all 2s ease";
    close.style.display = "block";
}

function closeHeart(){
    rightHeart.style.marginRight = "0";
    rightHeart.style.transition = "all 2s ease"
    slide.style.marginTop = "500px";
    slide.style.transition = "all 1s ease"
    close.style.display = "none";
}
