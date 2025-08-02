
function upDate(previewPic){
    const imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.innerHTML = previewPic.alt;
    console.log("Image updated to:", previewPic.alt);
}

function unDo(){
    const imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over or focus on an image below to display here.";
    console.log("Image reset to default.");
}

function initializeGallery(){
    console.log("Gallery initialized. Adding tabindex to images.");
    const previews = document.querySelectorAll('.preview');
    for(let i = 0; i < previews.length; i++){
        previews[i].setAttribute('tabindex', '0');
    }
}
