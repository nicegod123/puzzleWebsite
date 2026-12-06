const rickroll = document.getElementById("bgVid");
rickroll.addEventListener('ended', function() {
    rickroll.style.display = 'none';
});

const stenoButton = document.getElementById("changeTextSteno");
const stenoText = document.getElementById("stenoText");
const stenoInput = document.getElementById("isItRightSteno");
const stenoInputButton = document.getElementById("isItRightStenoGuys");
// e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5 is the steno key

// this is spectro now
const spectroButton = document.getElementById("spectrography");
const spectrotext = document.getElementById("spectroText");
const spectroInput = document.getElementById("isItRightSpectro")
const spectroInputButton = document.getElementById("isItRightSpectroGuys");
// b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9 is spectro key


spectroButton.addEventListener('click', async function() {
	spectrotext.textContent = "go to this url and download the .wav file, thats the start. > https://www.mediafire.com/file/onyw3gxkhiuauh9/imagetoaudio.wav/file";
	console.log("started stimer");
	await sleep(15000);
	spectrotext.textContent = "";
})

spectroInputButton.addEventListener('click', async function() {
	const input = spectroInput.value;

	if (input === "") {
		console.log("this guy jokin around i gotta tell him")
		spectrotext.textContent = "ITSSSSSS RESULT TIMMMMMEEEEEEE";
		await sleep(1000);
		spectrotext.textContent = "yea are you joking around cuz you put NOTHING.";
	} else if (input === "e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5") {
		console.log("ok he got it cool")
		for (let i = 0; i < 5; i++) {
			alert("WOOOO YOU GOT IT");
		}
		rickroll.style.display = 'block';
		rickroll.play();

	} else if (input === "hitler") {
		alert("ok, but its not");
	}  else {
		console.log("nope he got it wrong")
		spectrotext.textContent = "got it wrong"
	}
})


stenoButton.addEventListener('click', async function() { // this is for the start puzzle
	stenoText.textContent = "go to this url and download the photo, that will start the puzzle (lowkey ez) > https://www.mediafire.com/view/gu7nl12l382905q/stenoPuzzle.jpg/file";
	console.log("started timer");
	await sleep(15000);
	stenoText.textContent = "";

})

stenoInputButton.addEventListener('click', async function() {
	const input = stenoInput.value;

	if (input === "") {
		console.log("this guy jokin around i gotta tell him")
		stenoText.textContent = "ITSSSSSS RESULT TIMMMMMEEEEEEE";
		await sleep(1000);
		stenoText.textContent = "yea are you joking around cuz you put NOTHING.";
	} else if (input === "e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5") {
		console.log("ok he got it cool")
		for (let i = 0; i < 5; i++) {
			alert("WOOOO YOU GOT IT");
		}
		rickroll.style.display = 'block';
		rickroll.play();
	} else if (input === "hitler") {
		alert("ok, but its not");
	}  else {
		console.log("nope he got it wrong")
		stenoText.textContent = "got it wrong"
	}
})





function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}