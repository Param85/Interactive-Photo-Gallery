function upDate(previewPic) {
    // Update the text and background image of the main display div
    document.getElementById("image").innerHTML = previewPic.alt;
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    // Reset the text and background image of the main display div
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
    document.getElementById("image").style.backgroundImage = "url('')";
}

// Function to add tabindex and verify trigger with console.log
function addTabFocus() {
    console.log("Page loaded: Initializing tabfocus attributes."); // Requirement 9a
    
    // Get all images on the page
    let images = document.getElementsByTagName("img");
    
    // Requirement 9b: Loop through each image to add tabindex
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Added tabindex to image " + (i + 1));
    }
}

// Requirement 8: Add the listener for onload
window.onload = addTabFocus;