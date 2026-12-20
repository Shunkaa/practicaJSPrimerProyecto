const display = document.getElementById("slcn");
const btnNumeros = document.querySelectorAll(".num");
const btnOp = document.querySelectorAll(".op");
const operadores = ["+", "-", "*", "/"];

btnNumeros.forEach((boton) => {
    boton.addEventListener("click", () => {
        if (
            display.textContent === "Calculo" ||
            display.textContent === "0" ||
            display.textContent === "Error"
        ) {
            display.textContent = "";
        }
        display.textContent += boton.textContent;
    });
});

btnOp.forEach((boton) => {
    boton.addEventListener("click", () => {
        const ultimoCaracter = display.textContent.slice(-1);
        if (
            display.textContent === "Calculo" ||
            display.textContent === "0" ||
            display.textContent === "Error"
        ) return;

        if (operadores.includes(ultimoCaracter)) {
            display.textContent = display.textContent.slice(0, -1) + boton.textContent;
        } else {
            display.textContent += boton.textContent;
        }
    });
});

document.getElementById("btnFunciones").addEventListener("click", (e) => {
    if (e.target.id === "cancelar") {
        display.textContent = "0";
    } else if (e.target.id === "borrar") {
        display.textContent = display.textContent.slice(0, -1) || "0";
    } else if (e.target.id === "igual") {
        try {
            const expresion = display.textContent.replace(/,/g, ".");
            const resultado = new Function("return " + expresion)();

            display.textContent = Number.isFinite(resultado) ? resultado : "Error";
        } catch {
            display.textContent = "Error";
        }
    }
});
