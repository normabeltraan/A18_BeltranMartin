
function calculadoraSalario(){

    let horas = Number(document.getElementById("horas").value);
    let pago = Number(document.getElementById("pago").value);

    let horasNormales = 40;
    let horasExtras = 0;

    if (horas > 40) {
        horasExtras = horas - 40;
    } else {
        horasNormales = horas;
    }

    let pagoNormal = horasNormales * pago;
    let pagoExtra = horasExtras * (pago * 1.5);
    let total = pagoNormal + pagoExtra;

    console.log("Horas normales: " + horasNormales);
    console.log("Horas extras: " + horasExtras);
    console.log("Pago horas normales: $" + pagoNormal);
    console.log("Pago horas extras: $" + pagoExtra);
    console.log("Total a pagar: $" + total);
}

