let valor = document.getElementById("valor");
let desde = document.getElementById("desde");
let hasta = document.getElementById("hasta");
let btnConvertir = document.getElementById("btnConvertir");
let resultado = document.getElementById("resultado");

// el boton solo se activa si los 3 campos estan llenos
function revisarCampos() {
    if (valor.value != "" && desde.value != "" && hasta.value != "") {
        btnConvertir.disabled = false;
    } else {
        btnConvertir.disabled = true;
    }
}

valor.addEventListener("input", revisarCampos);
desde.addEventListener("change", revisarCampos);
hasta.addEventListener("change", revisarCampos);

btnConvertir.addEventListener("click", function () {
    let numero = Number(valor.value);
    let celsius;

    // primero paso todo a celsius
    if (desde.value == "Celsius") {
        celsius = numero;
    } else if (desde.value == "Fahrenheit") {
        celsius = (numero - 32) * 5 / 9;
    } else {
        celsius = numero - 273.15;
    }

    // despues de celsius a la unidad que se eligio
    let final;
    if (hasta.value == "Celsius") {
        final = celsius;
    } else if (hasta.value == "Fahrenheit") {
        final = celsius * 9 / 5 + 32;
    } else {
        final = celsius + 273.15;
    }

    final = Math.round(final * 100) / 100;

    resultado.textContent = numero + " " + desde.value + " es " + final + " " + hasta.value;
});
