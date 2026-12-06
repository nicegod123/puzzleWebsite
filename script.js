// some parts are vibe coded, but others are not. also if you are not river, then, WHO ARE YOU

// ==========================================
// 1. ELEMENT SELECTORS
// ==========================================
const rickroll = document.getElementById("bgVid");

// Steno Puzzle Elements
const stenoButton = document.getElementById("changeTextSteno");
const stenoText = document.getElementById("stenoText");
const stenoInput = document.getElementById("isItRightSteno");
const stenoInputButton = document.getElementById("isItRightStenoGuys");

// Spectro Puzzle Elements
const spectroButton = document.getElementById("spectrography");
const spectrotext = document.getElementById("spectroText");
const spectroInput = document.getElementById("isItRightSpectro");
const spectroInputButton = document.getElementById("isItRightSpectroGuys");

// Frame Puzzle Elements
const frameButton = document.getElementById("oneFrame")
const frameText = document.getElementById("frameText")
const frameInput = document.getElementById("isItRightFrame")
const frameInputButton = document.getElementById("isItRightFrameGuys")

// extras
const headerText = document.getElementById("afterRickroll")

// ==========================================
// 2. KEYS & TARGETS
// ==========================================
// e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5 is the steno key
// b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9 is spectro key
// fd79757d98d22c6a6c08f8965b0c960222d4ae2399d36adbb05f2a2c3b7c958b is frame key

// The exact name of the file the user must upload for the new puzzle
const targetFileName = "feodoric_secret.wav"; 

// 3 is gone idk why

// ==========================================
// 4. ONE FRAME PUZZLE
// ==========================================
frameButton.addEventListener('click', async function() {
    frameText.textContent = "url is https://www.mediafire.com/file/yyk749f3nrwiwqr/Framed.mp4/file"
    console.log("started ftimer")
    await sleep(15000);
    frameText.textContent = ""
})

frameInputButton.addEventListener('click', async function() {
    const input = frameInput.value;
    if (input === "") {
        console.log("this guy jokin around i gotta tell him");
        frameText.textContent = "ITSSSSSS RESULT TIMMMMMEEEEEEE";
        await sleep(1000);
        frameText.textContent = "yea are you joking around cuz you put NOTHING.";
    } else if (input === "fd79757d98d22c6a6c08f8965b0c960222d4ae2399d36adbb05f2a2c3b7c958b") {
        console.log("ok he got it cool");
        for (let i = 0; i < 5; i++) {
            alert("WOOOO YOU GOT IT");
        }
        rickroll.style.display = 'block';
        rickroll.play();
    } else if (input === "hitler") {
        alert("ok, but its not");
    } else {
        console.log("nope he got it wrong");
        frameText.textContent = "got it wrong";
    }
})

// ==========================================
// 5. SPECTROGRAPHY PUZZLE
// ==========================================
spectroButton.addEventListener('click', async function() {
    spectrotext.textContent = "go to this url and download the .wav file, thats the start. > https://www.mediafire.com/file/onyw3gxkhiuauh9/imagetoaudio.wav/file";
    console.log("started stimer");
    await sleep(15000);
    spectrotext.textContent = "";
});

spectroInputButton.addEventListener('click', async function() {
    const input = spectroInput.value;
    if (input === "") {
        console.log("this guy jokin around i gotta tell him");
        spectrotext.textContent = "ITSSSSSS RESULT TIMMMMMEEEEEEE";
        await sleep(1000);
        spectrotext.textContent = "yea are you joking around cuz you put NOTHING.";
    } else if (input === "e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5") {
        console.log("ok he got it cool");
        for (let i = 0; i < 5; i++) {
            alert("WOOOO YOU GOT IT");
        }
        rickroll.style.display = 'block';
        rickroll.play();
    } else if (input === "hitler") {
        alert("ok, but its not");
    } else {
        console.log("nope he got it wrong");
        spectrotext.textContent = "got it wrong";
    }
});

// ==========================================
// 6. STENOGRAPHY PUZZLE
// ==========================================
stenoButton.addEventListener('click', async function() {
    stenoText.textContent = "go to this url and download the photo, that will start the puzzle (lowkey ez) > https://www.mediafire.com/view/gu7nl12l382905q/stenoPuzzle.jpg/file";
    console.log("started timer");
    await sleep(15000);
    stenoText.textContent = "";
});

stenoInputButton.addEventListener('click', async function() {
    const input = stenoInput.value;
    if (input === "") {
        console.log("this guy jokin around i gotta tell him");
        stenoText.textContent = "ITSSSSSS RESULT TIMMMMMEEEEEEE";
        await sleep(1000);
        stenoText.textContent = "yea are you joking around cuz you put NOTHING.";
    } else if (input === "e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5") {
        console.log("ok he got it cool");
        for (let i = 0; i < 5; i++) {
            alert("WOOOO YOU GOT IT");
        }
        rickroll.style.display = 'block';
        rickroll.play();
    } else if (input === "hitler") {
        alert("ok, but its not");
    } else {
        console.log("nope he got it wrong");
        stenoText.textContent = "got it wrong";
    }
});

// ==========================================
// 7. UTILITY FUNCTIONS
// ==========================================
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

rickroll.addEventListener('ended', function() {
    rickroll.style.display = 'none';
    headerText.textContent = "matteo asked me to put this"
    stenoText.textContent = "scroll down"
})

