function upDate(previewPic) {

    console.log("Mouse over or focus event triggered");

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";

    document.getElementById("image").innerHTML =
        previewPic.alt;
}

function unDo() {

    console.log("Mouse leave or blur event triggered");

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Hover over or focus on an image below.";
}

function addTabFocus() {

    console.log("Page loaded successfully");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {

        // Add tabindex
        images[i].setAttribute("tabindex", "0");

        // Mouse events
        images[i].addEventListener("mouseover", function () {
            upDate(this);
        });

        images[i].addEventListener("mouseleave", function () {
            unDo();
        });

        // Keyboard events
        images[i].addEventListener("focus", function () {
            upDate(this);
        });

        images[i].addEventListener("blur", function () {
            unDo();
        });
    }
}