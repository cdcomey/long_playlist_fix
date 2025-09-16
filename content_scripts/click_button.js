(() => {
    // this is only necessary for videos with index >= 300
    const regex = /^https:\/\/www\.youtube\.com\/watch\?v=.*&list=.*&index=([3-9]\d\d)|(\d{4})/;
    const correct_index = regex.test(location.href);
    const video = document.querySelector("video");

    if (video && correct_index) {
        console.log("found video in need of assistance");
        // console.log("Duration: ", video.duration);
        // console.log("Current time: ", video.currentTime);
        video.addEventListener("ended", () => {
        console.log("video ended; moving to next video");
        const nextButton = document.querySelector(".ytp-next-button"); 
        if (nextButton) {
            nextButton.click();
        }
        });
    }
})();