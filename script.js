const btn = document.getElementById("listenBtn");
const output = document.getElementById("result");

btn.addEventListener("click", () => {
    output.innerText = "Listening...";

    const recognition = new(window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        output.innerText = text;
    };

    recognition.onerror = (event) => {
        output.innerText = "Error: " + event.error;
    };
});