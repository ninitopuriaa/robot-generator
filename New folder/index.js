let canvas = document.getElementById("myCanvas");
let reloadButton = document.getElementById("reload-button");
let submitButton = document.getElementById("submit-button");
let inputText = document.getElementById("input-text");
let text = "";

const textgenerator = () => {
    let generatedText = "";
    for (let i = 0; i < 3; i++) {
        generatedText += String.fromCharCode(randomNumber(65, 90));
        generatedText += String.fromCharCode(randomNumber(97, 122));
        generatedText += String.fromCharCode(randomNumber(48, 57));
    }
    return generatedText;
}
const randomNumber = (min, max) => 
    Math.floor(Math.random() * (max - min + 1)) + min;

function drawText() {
    let ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const color = ["black", "grey"];

    const spacing = 5/text.length;
    for (let i = 0; i < text.length; i++) {
        const initialspace = 35;
        ctx.font = "20px roboto mono";
        ctx.fillStyle = color[randomNumber(0,1)];
        ctx.fillText(text[i], 
            initialspace * i * spacing,
             randomNumber(25, 40)
            );
    }
}

const triggerReload = () => {
    inputText.value = "";
    text = textgenerator();
    text = text.split("").sort(() => Math.random() - 0.5).join("");
    drawText();
}
reloadButton.addEventListener("click", triggerReload);
submitButton.addEventListener("click", () => {
    if (inputText.value === text) {
        alert("Correct!");
    } else {
        alert("Incorrect, try again.");
    }
});

triggerReload();







