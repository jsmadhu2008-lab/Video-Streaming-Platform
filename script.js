<h1>Hello!</h1>
// Welcome Message
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Video Streaming Platform!");
});

// Search Videos
function searchVideos() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let videos = document.querySelectorAll(".card");

    videos.forEach(function (video) {
        let title = video.querySelector("h3").textContent.toLowerCase();

        if (title.includes(search)) {
            video.style.display = "block";
        } else {
            video.style.display = "none";
        }
    });
}

// Video Upload Validation
function validateUpload() {
    let file = document.getElementById("videoFile").files[0];

    if (!file) {
        alert("Please select a video!");
        return false;
    }

    let allowedTypes = ["video/mp4", "video/webm", "video/ogg"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select MP4, WEBM or OGG video!");
        return false;
    }

    alert("Video uploaded successfully!");
    return true;
}

// Video Player
function playVideo() {
    let video = document.getElementById("videoPlayer");

    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}
