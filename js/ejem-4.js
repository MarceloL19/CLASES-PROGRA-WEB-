var aleat = Math.random();

document.writeln("<h2> Aleatorio es : " + aleat + "</h2>");

var dado = Math.floor( 1 + aleat * 6);

document.writeln("<h2>EL valor del dado es " + dado + "</h2>");
document.writeln("<img src='assets/images/ejem-4/" + dado + ".jpg' >");
