const inputField = document.querySelector("input");
const button = document.querySelector("button");
const convertedLink = document.querySelector("#converted-link");

function transformLink(link) {
    // Entrada: https:/www.youtube.com/shorts/11x
    // Salida: https:/www.youtube.com/watch?v=11x

    // Extraer las letras importantes
    const code = link.slice(-11);

    // Si el formato no es válido
    if (link.slice(0, 31) !== "https://www.youtube.com/shorts/") {
        alert("Invalid syntax!!");
    } else {
        return `https:/www.youtube.com/watch?v=${code}`;
    }
}

button.addEventListener("click", () => {
    let userInput = inputField.value;

    let newLink = transformLink(userInput);
    convertedLink.textContent = newLink;

    inputField.value = "";
});

