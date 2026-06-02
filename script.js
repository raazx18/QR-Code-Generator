const inputData = document.getElementById("inputData");
const qrType = document.getElementById("qrType");
const size = document.getElementById("size");
const fgColor = document.getElementById("fgColor");
const bgColor = document.getElementById("bgColor");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

const qrContainer = document.getElementById("qrcode");
const historyList = document.getElementById("historyList");

let currentQRData = "";

loadHistory();

generateBtn.addEventListener("click", generateQR);

inputData.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        generateQR();
    }
});

function buildContent(value) {

    value = value.trim();

    switch (qrType.value) {

        case "url":

            if (
                !value.startsWith("http://") &&
                !value.startsWith("https://")
            ) {
                value = "https://" + value;
            }

            return value;

        case "email":
            return `mailto:${value}`;

        case "phone":
            return `tel:${value}`;

        default:
            return value;
    }
}

function generateQR() {

    const value = inputData.value.trim();

    if (!value) {
        alert("Please enter text or URL");
        return;
    }

    currentQRData = buildContent(value);

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: currentQRData,
        width: parseInt(size.value),
        height: parseInt(size.value),
        colorDark: fgColor.value,
        colorLight: bgColor.value,
        correctLevel: QRCode.CorrectLevel.H
    });

    saveHistory(value);
}

downloadBtn.addEventListener("click", () => {

    const img = qrContainer.querySelector("img");

    if (!img) {
        alert("Generate a QR code first");
        return;
    }

    const link = document.createElement("a");
    link.href = img.src;
    link.download = "QRCode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function saveHistory(value) {

    let history =
        JSON.parse(localStorage.getItem("qrHistory")) || [];

    history.unshift(value);

    history = history.slice(0, 10);

    localStorage.setItem(
        "qrHistory",
        JSON.stringify(history)
    );

    loadHistory();
}

function loadHistory() {

    let history =
        JSON.parse(localStorage.getItem("qrHistory")) || [];

    historyList.innerHTML = "";

    history.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item;

        li.style.cursor = "pointer";

        li.onclick = () => {
            inputData.value = item;
            generateQR();
        };

        historyList.appendChild(li);
    });
}