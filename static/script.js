const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateBtn = document.getElementById("translateBtn");
const swapButton = document.getElementById("swapButton");
const copyBtn = document.getElementById("copyBtn");
const charCount = document.getElementById("charCount");


// -------------------------
// Toast Notification
// -------------------------

function showToast(message, success = true) {

    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.top = "30px";
    toast.style.right = "30px";

    toast.style.padding = "14px 22px";

    toast.style.borderRadius = "12px";

    toast.style.background = success ? "#22c55e" : "#ef4444";

    toast.style.color = "white";

    toast.style.fontWeight = "600";

    toast.style.zIndex = "9999";

    toast.style.opacity = "0";

    toast.style.transition = ".3s";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.style.opacity = "1";

    }, 50);

    setTimeout(() => {

        toast.style.opacity = "0";

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2500);

}



// -------------------------
// Character Counter
// -------------------------

inputText.addEventListener("input", () => {

    charCount.innerText = `${inputText.value.length} Characters`;

    inputText.style.height = "auto";
    inputText.style.height = inputText.scrollHeight + "px";

});



// -------------------------
// Translate
// -------------------------

async function translateText() {

    const text = inputText.value.trim();

    if (text === "") {

        showToast("Please enter some text.", false);

        return;

    }

    translateBtn.disabled = true;

    translateBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Translating...
    `;

    try {

        const response = await fetch("/translate", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                text: text,

                source: sourceLanguage.value,

                target: targetLanguage.value

            })

        });

        const data = await response.json();

        if (data.success) {

            outputText.value = data.translated;

            showToast("Translation Complete");

        }

        else {

            showToast(data.message, false);

        }

    }

    catch {

        showToast("Server Error", false);

    }

    translateBtn.disabled = false;

    translateBtn.innerHTML = `
        <i class="fa-solid fa-wand-magic-sparkles mr-2"></i>
        Translate
    `;

}



// -------------------------
// Translate Button
// -------------------------

translateBtn.addEventListener("click", translateText);



// -------------------------
// Ctrl + Enter
// -------------------------

inputText.addEventListener("keydown", (e) => {

    if (e.ctrlKey && e.key === "Enter") {

        translateText();

    }

});



// -------------------------
// Swap Languages
// -------------------------

swapButton.addEventListener("click", () => {

    if (sourceLanguage.value === "auto") {

        showToast("Cannot swap Auto Detect.", false);

        return;

    }

    const tempLang = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;

    targetLanguage.value = tempLang;

    const tempText = inputText.value;

    inputText.value = outputText.value;

    outputText.value = tempText;

});



// -------------------------
// Copy
// -------------------------

copyBtn.addEventListener("click", async () => {

    if (outputText.value === "") {

        showToast("Nothing to copy.", false);

        return;

    }

    await navigator.clipboard.writeText(outputText.value);

    showToast("Copied!");

});