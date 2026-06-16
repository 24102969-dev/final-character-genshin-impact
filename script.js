function upDate(previewPic){

    console.log("Image Selected");

    let imageDiv =
        document.getElementById("image");

    let imageText =
        document.getElementById("imageText");

    imageDiv.style.backgroundImage =
        "url('" + previewPic.src + "')";

    imageText.innerHTML =
        previewPic.alt;
}

function unDo(){

    console.log("Image Removed");

    let imageDiv =
        document.getElementById("image");

    let imageText =
        document.getElementById("imageText");

    imageDiv.style.backgroundImage =
        "url('')";

    imageText.innerHTML =
        "Hover over an image below to display here.";
}

function addTabFocus(){

    let images =
        document.querySelectorAll(".gallery img");

    for(let i = 0; i < images.length; i++){

        images[i].setAttribute(
            "tabindex",
            "0"
        );
    }
}