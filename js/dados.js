function tirarDado() {
    var aleat = Math.random();
    var aleat2 = Math.random();

    var dado1 = Math.floor(1 + aleat * 6);
    var dado2 = Math.floor(1 + aleat2 * 6);

    var mensaje = "";

    mensaje += "<h2>El valor del dado 1 es: " + dado1 + "</h2>";
    mensaje += "<img src='assets/images/ejem-4/" + dado1 + ".jpg'><br><br>";

    mensaje += "<h2>El valor del dado 2 es: " + dado2 + "</h2>";
    mensaje += "<img src='assets/images/ejem-4/" + dado2 + ".jpg'><br><br>";

    if (dado1 == dado2) {
        mensaje += "<h3>Los dados son iguales, más un punto</h3>";
    } else {
        mensaje += "<h3>Los dados no son iguales, desaprobado</h3>";
    }

    document.getElementById("resultado").innerHTML = mensaje;
}