const display = document.getElementById("slcn");
const btnNumeros = document.getElementById("#operacionNumerica .num");
const btnOp = document.getElementById("#operacionNumerica .op")

btnNumeros.forEach((boton) => {
    boton.addEventListener("click", ()=> {
        if(display.textContent === "Calculo") display.textContent = "";
        display.textContent += boton.textContent;
    });
});

botonesOperadores.forEach((boton) => {
    boton.addEventListener("click", () => {
        display.textContent += boton.textContent;
    });
});

document.getElementById("btnFunciones").addEventListener("click", (e) => {
    if (e.target.id === "cancelar") {
        display.textContent = "0";
    } else if (e.target.id === "borrar") {
        display.textContent = display.textContent.slice(0, -1) || "0";
    } else if (e.target.id === "igual") {

    }
});