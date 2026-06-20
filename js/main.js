//Uso estricto: Obliga a declarar variables correctamente y evita errores silenciosos
"use strict";

// --- SECCIÓN 1: CONVERSOR DE MONEDAS ---
// Función para transformar una cantidad de Bitcoins a diferentes monedas
function transformar() {

  // Paso 1: obtener valor del input
  var numBitcoins = document.getElementById("bitcoin").value;

  // Paso 2: convertir a número
  numBitcoins = Number(numBitcoins);

  // Paso 3: cálculos
  var euros = numBitcoins * 66195.51;
  var dolares = numBitcoins * 76827.76;
  var libras = numBitcoins * 57190.24;
  var rupias = numBitcoins * 7355872;

  // Paso 4: mostrar resultados con 2 decimales y símbolo

  document.getElementById("cantidad-bitcoins").innerHTML =
    numBitcoins.toFixed(2) + " ₿";

  document.getElementById("cantidad-euros").innerHTML =
    euros.toFixed(2) + " €";

  document.getElementById("cantidad-dolares").innerHTML =
    dolares.toFixed(2) + " $";

  document.getElementById("cantidad-libras").innerHTML =
    libras.toFixed(2) + " £";

  document.getElementById("cantidad-rupias").innerHTML =
    rupias.toFixed(2) + " ₹";

  // Otros elementos
  document.getElementById("euros").innerHTML =
    euros.toFixed(2) + " €";

  document.getElementById("euros2").innerHTML =
    euros.toFixed(2) + " €";

  document.getElementById("euros3").innerHTML =
    euros.toFixed(2) + " €";
}


// --- SECCIÓN 2: TRABAJO CON FECHAS Y HORA ---

// Creamos un objeto Date que contiene la fecha y hora actual del sistema
var ahora = new Date();

// Obtenemos los componentes individuales de la hora actual
var hora = ahora.getHours();
var minutos = ahora.getMinutes();
var segundos = ahora.getSeconds();

// Obtenemos el mes (0-11, donde 0 es Enero) y el día del mes (1-31)
var mes = ahora.getMonth();
var diadelmes = ahora.getDate();

// Mostramos la hora por consola para comprobar que funciona (depuración)
console.log("Son las " + hora + " de la mañana y " + minutos + " minutos y " + segundos + "  segundos de la mañana");

// Construimos un mensaje amigable combinando texto y las variables de tiempo
var mensaje = "Son las " + hora + " de la mañana y " + minutos + " minutos y " + segundos + "  segundos de la mañana";

// Muestro la hora en la pagina insertando el texto en el párrafo con id "mensaje"
document.getElementById("mensaje").innerHTML = mensaje;


// Creamos arrays para poder traducir el número del día a su nombre en español e inglés
const diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const diasWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Obtenemos el día de la semana (0 = Domingo, 1 = Lunes, ..., 6 = Sábado)
let dia = ahora.getDay();

var mensajeSemana = "";

// Usamos un switch para evaluar qué día es y mostrar el mensaje correspondiente
// (Nota: Esto se podría simplificar accediendo directamente al array: diasSemana[dia])
switch (dia) {
  case 1:
    console.log("Lunes");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;

    break;

  case 2:
    console.log("Martes");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;

    break;

  case 3:
    console.log("Miércoles");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;
    break;

  case 4:
    console.log("Jueves");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;
    break;

  case 5:
    console.log("Viernes");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;
    break;

  case 6:
    console.log("Sábado");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;
    break;

  case 0:
    console.log("Domingo");
    mensajeSemana = "Hoy es " + diasSemana[dia] + " pero en ingles se dice " + diasWeek[dia];
    document.getElementById("diasemana").innerHTML = mensajeSemana;
    break;

  default:
    console.log("Valor no válido");
}


// Creamos un array con los nombres de los meses del año
const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// Creamos un array paralelo con los nombres de las imágenes correspondientes a cada mes
const imagenesMeses = ["enero.jpg", "febrero.jpg", "marzo.jpg", "abril.jpg", "mayo.jpg", "junio.jpg", "julio.jpg", "agosto.jpg", "septiembre.jpg", "octubre.jpg", "noviembre.jpg", "diciembre.jpg"
];

var mensajeMes = "";

// Construimos el mensaje con el nombre del mes sacado del array y el día del mes
mensajeMes = "Estamos en " + meses[mes] + " concretamente en el dia " + diadelmes;

// Usamos un switch para actualizar el elemento en pantalla según el mes
switch (mes) {
  case 0:
    console.log("Enero");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 1:
    console.log("Febrero");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 2:
    console.log("Marzo");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 3:
    console.log("Abril");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 4:
    console.log("Mayo");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 5:
    console.log("Junio");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 6:
    console.log("Julio");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 7:
    console.log("Agosto");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 8:
    console.log("Septiembre");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 9:
    console.log("Octubre");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 10:
    console.log("Noviembre");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  case 11:
    console.log("Diciembre");
    document.getElementById("mesactual").innerHTML = mensajeMes;
    break;

  default:
    console.log("Valor no válido");
}

// Mostramos la imagen correspondiente al mes actual dinámicamente
const fotoContainer = document.getElementById("foto");
const imagenSrc = `img/${imagenesMeses[mes]}`;
fotoContainer.innerHTML = `
  <img src="${imagenSrc}"
       alt="Imagen de ${meses[mes]}"
       width="300"
       onerror="this.onerror=null;this.replaceWith(document.createTextNode('Imagen no disponible para ${meses[mes]}.'))">
`;


// --- SECCIÓN 3: CÁLCULO DE DIFERENCIAS ENTRE FECHAS ---
// Función para calcular cuántos días han pasado entre dos fechas introducidas
function evaluar() {

  const fecha1Value = document.getElementById("fecha1").value;
  const fecha2Value = document.getElementById("fecha2").value;
  const resultado = document.getElementById("resultadoFechas");

  if (!fecha1Value || !fecha2Value) {
    resultado.innerHTML = "Por favor selecciona las dos fechas.";
    return;
  }

  const fecha1 = new Date(fecha1Value);
  const fecha2 = new Date(fecha2Value);
  const diferenciaMs = Math.abs(fecha2 - fecha1);
  const dias = Math.round(diferenciaMs / (1000 * 60 * 60 * 24));

  resultado.innerHTML =
    "La diferencia entre " + fecha1Value + " y " + fecha2Value + " es de " + dias + " día" + (dias === 1 ? "" : "s") + ".";
}



// --- SECCIÓN 4: TRABAJO CON CADENAS DE TEXTO ---

// Declaración de variables de texto básicas
let texto = "Hola mundo";
let nombre = 'Alfonso';

// Uso de template literals (comillas invertidas) para meter variables dentro del texto fácilmente
let mensajeTexto = `Hola ${nombre}`;

let apellido1 = "Rubio";
let apellido2 = "Rioseras";

// Ejemplo 1: Imprimir texto básico en pantalla
document.getElementById("ejemplo1").innerHTML = mensajeTexto;

// La propiedad .length nos da la longitud (cantidad de caracteres) de la cadena
let numLetras = nombre.length;
let ap1 = apellido1.length;
let ap2 = apellido2.length;

// Ejemplo 2: Mostrar el resultado de las longitudes
document.getElementById("ejemplo2").innerHTML = "Tu nombre tiene " + numLetras + " letras y tu primer apellido " + ap1 + " y el segundo apellido tiene " + ap2 + " letras";

// toUpperCase(): Convierte absolutamente todas las letras a MAYÚSCULAS
let nombreMayusculas = nombre.toUpperCase();
let ape1May = apellido1.toUpperCase();
let ape2May = apellido2.toUpperCase();

// Ejemplo 3: Mostrar los textos convertidos a mayúsculas
document.getElementById("ejemplo3").innerHTML = "Tu nombre escrito en mayusculas es: " + nombreMayusculas + " los apellidos en mayusculas son " + ape1May + " y " + ape2May;

// replace(): Busca una palabra o fragmento y la sustituye por otra (solo la primera que encuentre)
let reemplazo = texto.replace("mundo", "a todos");
document.getElementById("ejemplo4").innerHTML = "Usando <b>replace()</b> para cambiar 'mundo' por 'a todos' en '" + texto + "': " + reemplazo;

let subcadena = nombre.substring(0, 3);
document.getElementById("ejemplo5").innerHTML = "Usando <b>substring(0, 3)</b> para sacar las 3 primeras letras de tu nombre ('" + nombre + "'): " + subcadena;

let contieneHola = texto.includes("Hola");
document.getElementById("ejemplo6").innerHTML = "Usando <b>includes('Hola')</b> para saber si el texto original lo contiene: " + (contieneHola ? "Sí lo contiene" : "No lo contiene");

let nombreMinusculas = nombre.toLowerCase();
document.getElementById("ejemplo7").innerHTML = "Usando <b>toLowerCase()</b>: Tu nombre en minúsculas es '" + nombreMinusculas + "'.";

let indice = texto.indexOf("mundo");
document.getElementById("ejemplo8").innerHTML = "Usando <b>indexOf('mundo')</b>: La palabra 'mundo' empieza en la posición (índice) " + indice + ".";

let caracteres = nombre.split("");
document.getElementById("ejemplo9").innerHTML = "Usando <b>split('')</b>: Tu nombre separado en letras es [" + caracteres.join(", ") + "].";

let caracter = nombre.charAt(0);
document.getElementById("ejemplo10").innerHTML = "Usando <b>charAt(0)</b>: La primera letra de tu nombre es '" + caracter + "'.";

let extraerFinal = texto.slice(-5);
document.getElementById("ejemplo11").innerHTML = "Usando <b>slice(-5)</b>: Los últimos 5 caracteres del texto '" + texto + "' son '" + extraerFinal + "'.";



// --- NUEVAS FUNCIONES DE CADENAS DE TEXTO ---

// concat(): Une dos o más cadenas
let textoConcatenado = nombre.concat(" ", apellido1, " ", apellido2);
document.getElementById("ejemplo13").innerHTML = "Usando <b>concat()</b>: Tu nombre completo es '" + textoConcatenado + "'.";

// startsWith(): Comprueba si el texto empieza por una palabra específica
let empiezaConH = texto.startsWith("Hola");
document.getElementById("ejemplo14").innerHTML = "Usando <b>startsWith('Hola')</b> en '" + texto + "': " + (empiezaConH ? "Sí empieza por Hola" : "No empieza");

// endsWith(): Comprueba si el texto termina por una palabra específica
let terminaConMundo = texto.endsWith("mundo");
document.getElementById("ejemplo15").innerHTML = "Usando <b>endsWith('mundo')</b> en '" + texto + "': " + (terminaConMundo ? "Sí termina en mundo" : "No termina");

// replaceAll(): Cambia TODAS las apariciones de una palabra por otra nueva
let textoRepetido = "gato perro gato ratón gato";
let nuevoTextoGatos = textoRepetido.replaceAll("gato", "pájaro");
document.getElementById("ejemplo16").innerHTML = "Usando <b>replaceAll('gato', 'pájaro')</b> en '" + textoRepetido + "': " + nuevoTextoGatos;

// repeat(): Repite la cadena de texto el número de veces indicado
let eco = "Eco! ".repeat(3);
document.getElementById("ejemplo17").innerHTML = "Usando <b>repeat(3)</b>: " + eco;

// padStart(): Rellena el inicio del texto con otro carácter hasta llegar a una longitud máxima
let numeroFactura = "5";
let facturaFormateada = numeroFactura.padStart(4, "0");
document.getElementById("ejemplo18").innerHTML = "Usando <b>padStart(4, '0')</b> en '" + numeroFactura + "': " + facturaFormateada;

// padEnd(): Rellena el final del texto con otro carácter hasta llegar a una longitud máxima
let precio = "15.";
let precioConCeros = precio.padEnd(5, "0");
document.getElementById("ejemplo19").innerHTML = "Usando <b>padEnd(5, '0')</b> en '" + precio + "': " + precioConCeros;

// lastIndexOf(): Devuelve la última posición donde aparece la palabra buscada
let textoConVariosHola = "Hola Juan, Hola María";
let ultimaPosicionHola = textoConVariosHola.lastIndexOf("Hola");
document.getElementById("ejemplo20").innerHTML = "Usando <b>lastIndexOf('Hola')</b> en '" + textoConVariosHola + "': La última vez que aparece es en el índice " + ultimaPosicionHola + ".";

// match(): Busca usando expresiones regulares. Aquí buscamos todas las vocales 'a' o 'e'
let vocalesA = textoConVariosHola.match(/[ae]/g);
document.getElementById("ejemplo21").innerHTML = "Usando <b>match(/[ae]/g)</b> para buscar vocales 'a' o 'e' en '" + textoConVariosHola + "': Encontró [" + vocalesA.join(", ") + "].";


// --- SECCIÓN 5: CONTADOR DE CARACTERES INTERACTIVO ---
// Función que se activa desde el HTML para contar lo que escribe el usuario
function contar() {

  console.log("estoy dentro de contar");
  // Recogemos lo que el usuario ha escrito en la caja de texto (input)
  const texto = document.getElementById("cadena").value;
  // Calculamos cuántos caracteres tiene usando .length
  const recuento = texto.length;
  // Mostramos el recuento en la pantalla
  document.getElementById("resultado").innerHTML = "La cadena de texto tiene " + recuento + " caracteres.";

}

// --- EJEMPLO EXTRA AL FINAL DEL DOCUMENTO ---

// Declaramos un texto con muchos espacios en blanco al inicio y al final
let textosaludo = "   Hola mundo   ";
// trim(): Elimina todos esos espacios "basura" de los bordes del texto
let resultadofinal = textosaludo.trim();
// Mostramos el resultado
document.getElementById("ejemplo12").innerHTML = "Usando <b>trim()</b>: Quita los espacios extra de '" + textosaludo + "'. Resultado: '" + resultadofinal + "'.";

// --- SECCIÓN 6: TRABAJO CON NÚMEROS Y LIBRERÍA MATH ---

let numeroDecimal = 4.567;
let numeroNegativo = -15;
let textoNumero = "42.5 euros";

// 1. Math.round(): Redondea al entero más cercano (.5 hacia arriba)
document.getElementById("numEjemplo1").innerHTML = "Usando <b>Math.round()</b> con " + numeroDecimal + ": " + Math.round(numeroDecimal);

// 2. Math.ceil(): Redondea siempre hacia arriba al siguiente entero
document.getElementById("numEjemplo2").innerHTML = "Usando <b>Math.ceil()</b> con " + numeroDecimal + ": " + Math.ceil(numeroDecimal);

// 3. Math.floor(): Redondea siempre hacia abajo al entero anterior
document.getElementById("numEjemplo3").innerHTML = "Usando <b>Math.floor()</b> con " + numeroDecimal + ": " + Math.floor(numeroDecimal);

// 4. Math.abs(): Devuelve el valor absoluto (convierte negativos en positivos)
document.getElementById("numEjemplo4").innerHTML = "Usando <b>Math.abs()</b> con " + numeroNegativo + ": " + Math.abs(numeroNegativo);

// 5. Math.pow() y Math.sqrt(): Potencia y raíz cuadrada
document.getElementById("numEjemplo5").innerHTML = "Usando <b>Math.pow(5, 2)</b> (5 al cuadrado): " + Math.pow(5, 2) + " | <b>Math.sqrt(25)</b> (Raíz de 25): " + Math.sqrt(25);

// 6. Math.random(): Genera un número aleatorio decimal entre 0 y 1. 
// Truco para generar uno entre 1 y 10: Math.floor(Math.random() * 10) + 1
let aleatorio = Math.floor(Math.random() * 10) + 1;
document.getElementById("numEjemplo6").innerHTML = "Usando <b>Math.random()</b>: Número aleatorio del 1 al 10: " + aleatorio;

// 7. Math.max() y Math.min(): Encuentra el mayor o el menor de una lista de números
document.getElementById("numEjemplo7").innerHTML = "Usando <b>Math.max(10, 50, 5)</b>: " + Math.max(10, 50, 5) + " | <b>Math.min(10, 50, 5)</b>: " + Math.min(10, 50, 5);

// 8. parseInt(): Extrae la parte entera (número) de una cadena de texto
document.getElementById("numEjemplo8").innerHTML = "Usando <b>parseInt()</b> con '" + textoNumero + "': " + parseInt(textoNumero);

// 9. parseFloat(): Extrae el número incluyendo sus decimales de una cadena de texto
document.getElementById("numEjemplo9").innerHTML = "Usando <b>parseFloat()</b> con '" + textoNumero + "': " + parseFloat(textoNumero);

// 10. toFixed(): Limita el número a la cantidad de decimales especificada (y lo convierte en texto)
document.getElementById("numEjemplo10").innerHTML = "Usando <b>toFixed(1)</b> con " + numeroDecimal + ": " + numeroDecimal.toFixed(1);