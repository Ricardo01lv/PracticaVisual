
function numeros(n,l) {

    for(let i = 1; i <= l ; i++) {
      resultado = n * i;
    n=5;
  if (resultado % 2 == 0) 
    document.getElementById("Resultado " + n + " x " + i + " = " + resultado + " par ");

  else 
    document.getElementById("Resultado " + n + " x " + i + " = " + resultado + " impar ");

      }
}

// Parte 2
numero = parseInt(prompt("Ingrese el numero de la tabla que desea multiplicar"));
limite = parseInt(prompt("Ingrese el numero limitante de la tabla"));
numeros(numero,limite);

function compra(){

    n1 = parseInt(document.getElementById("producto").value)
    n2 = parseInt(document.getElementById("iva").value)

    iva = n1 * (n2/100)
    total = n1 + iva
    //mostrar en input
    document.getElementById("resultado2").value = total

    //mostrar en h1
    text = document.getElementById("resultxt2").textContent
    document.getElementById("resultxt2").textContent = text + total
}

// Parte 3
function areaPerimetro(){
    n1 = parseFloat(document.getElementById("cuadrado").value)
    area = n1 * n1
    perimetro = n1 * 4
    document.getElementById("resultado3.1").value = area
    document.getElementById("resultado3.2").value = perimetro
    texto = document.getElementById("resultxt3.1").textContent
    document.getElementById("resultxt3.1").textContent = texto + area
    texto = document.getElementById("resultxt3.2").textContent
    document.getElementById("resultxt3.2").textContent = texto + perimetro
}

// Parte 4
function calcularIngredientes() {
    document.getElementById('Botón de calcular ingredientes presionado');
    const comensales = document.getElementById('comensales').value;
    document.getElementById('Valor de comensales:', comensales); 

    if (comensales > 0) {
        const patatasPorPersona = 200; 
        const huevosPorKilo = 5; 
        const cebollaPorKilo = 300;

        // Calcular los ingredientes totales
        const totalPatatas = comensales * patatasPorPersona; // en gramos
        const kilosPatatas = totalPatatas / 1000; // convertir gramos a kilos
        const totalHuevos = Math.ceil(kilosPatatas * huevosPorKilo); // redondear hacia arriba
        const totalCebolla = kilosPatatas * cebollaPorKilo; // en gramos

        // Mostrar el resultado 
        document.getElementById('resultado').innerHTML =
            `Para ${comensales} comensales necesitas:<br>
            ${totalPatatas} gramos de patatas<br>
            ${totalHuevos} huevos<br>
            ${totalCebolla} gramos de cebolla`;

        document.getElementById('Resultado calculado:', totalPatatas, totalHuevos, totalCebolla);
    } 
    else {
        document.getElementById('resultado').innerHTML = "Por favor, ingresa el numero de comensales.";
    }
}

// Parte 5
const numeroSecreto = Math.floor(Math.random()*100 )+1;
let NumeroIngresados = [];
let Intentos = 15;

function adivinaNum(){
  let num = parseInt(document.getElementById("n").value);
    NumeroIngresados.push(num);
    Intentos = Intentos - 1;
    
  document.getElementById("IntentosRestantes").textContent = "Intentos: " + Intentos;
  document.getElementById("Registrados").textContent = "Numeros usados: " + NumeroIngresados.join("/ ");

  if (num === numeroSecreto){
    document.getElementById("Resultado").textContent = "Buena chino";
  }
  
  else if(num < numeroSecreto){
    document.getElementById("Pista").textContent = "El numero es mayor";
  }
  else {
    document.getElementById("Pista").textContent = "El numero es menor";
  }
  if (Intentos === 0 && num !== numeroSecreto){
    document.getElementById("Resultado").textContent = "El numero era:" + numeroSecreto;
  }
}


// Parte 6

function Fibonacci(){
  let cantidad = document.getElementById("cantidad").value;
  cantidad = parseInt (cantidad);
  let num1 = 0;
  let num2 = 1;
  let ResultadoFCC = "";

  if(cantidad <= 0) {
    document.getElementById("ResultadoFCC").textContent = "Numero mayor a 0";
    return;
  }
  for ( let i = 0; i < cantidad; i++){
    ResultadoFCC += num1 + " ";

    let siguiente = num1 + num2;
    num1 = num2;
    num2 = siguiente;
  }
  document.getElementById("ResultadoFCC").textContent = "Resultado: " + ResultadoFCC ;
}

// Parte 7
function compararNum(){
  let numero1 = document.getElementById("number1").value;
  let numero2 = document.getElementById("number2"). value;
  numero1 = parseFloat(numero1);
  numero2 = parseFloat(numero2);

  if(numero1 > numero2){
    document.getElementById("ResultadoCMN").textContent = "El primer numero es mayor";
    }

  else if (numero2 > numero1){
    document.getElementById("ResultadoCMN").textContent = "El segundo numero es mayor"
    }
  else {
    document.getElementById("ResultadoCMN").textContent = "los numeros son iguales"
  }
  }

// Parte 8
function calcularFactorial(){
  let numero = document.getElementById("numeroFactorial").value;
  numero = parseFloat(numero);
  let factorial = 1;
  for(let i = 1; i <= numero; i++){
    factorial *= i;
  }
  document.getElementById("ResultadoFAC").textContent = "El factorial es:" + factorial;
}

// Parte 9
function MultiploSix(){
  let inicio = document.getElementById("numeroInicio").value;
  let fin = document.getElementById("numeroFin").value;

  inicio = parseFloat (inicio);
  fin = parseFloat (fin);

  let multiplo = [];

  for(let i = inicio; i <= fin; i++){
    if(i % 6 === 0){
      multiplo.push(i);
    }
  }
  document.getElementById("ResultadoSIX").textContent = "Numeros encontrados:" + multiplo.join("/ ");
}

// Parte 10
function generarArreglo(){
  let numero = [];
  for(let i = 0 ; i < 20; i++){
    let aleatorio = Math.floor(Math.random()*100);
    numero.push(aleatorio);
  }
  document.getElementById("arregloOriginal").textContent = " Arreglo original: " + numero.join("/ ");

  let par = [];
  let impar = [];
  for( let i = 0; i < numero.length; i ++){
    if (numero[i] % 2 === 0){
      par.push(numero[i]);
    }
    else {
      impar.push(numero[i]);
    }
  }
  document.getElementById("arregloPar").textContent = " Numeros Pares: " + par.join("/ ");
  document.getElementById("arregloImpar").textContent = " Numeros Impares: " + impar.join("/ ");
}

// Parte 11
function ArregloMultiplo3(){
  let numero = [];

  for(let i = 0; i < 10; i++){
    let aleatorio = Math.floor(Math.random()* 11) + 10;
    numero.push(aleatorio);
  }
  document.getElementById("Original").textContent = "Sin arreglo; " + numero.join("/ ");

  let eliminar = [];
  for (let i = 0; i < numero.length; i++) {
    if (numero[i] % 3 !== 0) { 
      eliminar.push(numero[i]);
    }
  }
  document.getElementById("sinMultiplo3").textContent = "Con arreglo: " + eliminar.join("/ ");
}

// Parte12
function calcularTriangulo(){
  let primero = document.getElementById("lado1").value;
  let segundo = document.getElementById("lado2").value;
  let tercero = document.getElementById("lado3").value;

  primero = parseFloat(primero);
  segundo = parseFloat(segundo);
  tercero = parseFloat(tercero);

  let s = (primero + segundo + tercero) / 2;
  let area = Math.sqrt(s * (s - primero) * (s - segundo) * (s - tercero));
  let tipo = "";

  if (primero === segundo && segundo === tercero) {
    tipo = "Equilátero";
  } else if (primero === segundo || primero === tercero || segundo === tercero) {
    tipo = "Isósceles";
  } else {
    tipo = "Escaleno";
  }
  document.getElementById("resultadoTriangulo").textContent = "area: " + area.toFixed(2) + " Tipo: " + tipo;
}

// Parte 13
function procesarPalabras() {
  let texto = document.getElementById("palabras").value;
  let palabras = texto.split(",");
  let longitudes = [];
  let totalCaracteres = 0;

  for (let i = 0; i < palabras.length; i++) {
    let palabra = palabras[i].trim();
    let cantidad = palabra.length;
    longitudes.push(cantidad);
    totalCaracteres += cantidad;
  }
  document.getElementById("original").textContent =
    "Palabras: " + palabras.join(" / ");

  document.getElementById("longitudes").textContent =
    "Cantidad de letras: " + longitudes.join(" / ");

  document.getElementById("total").textContent =
    "Total caracteres: " + totalCaracteres;
}
//Parte 14
function invertirArreglo() {
  let numeros = [];
  for (let i = 0; i < 10; i++) {
    let aleatorio = Math.floor(Math.random() * 100);
    numeros.push(aleatorio);
  }
  let invertidoManual = [];

  for (let i = numeros.length - 1; i >= 0; i--) {
    invertidoManual.push(numeros[i]);
  }
  let invertidoReverse = numeros.slice().reverse();

  document.getElementById("Normal").textContent =
    "Normal: " + numeros.join(" / ");

  document.getElementById("manual").textContent =
    "Invertido manual: " + invertidoManual.join(" / ");

  document.getElementById("reverse").textContent =
    "Invertido con reverse(): " + invertidoReverse.join(" / ");
}
//15
function calcular() {
  let operacion1 = parseFloat(document.getElementById("operacion1").value);
  let operacion2 = parseFloat(document.getElementById("operacion2").value);
  let operacion = document.querySelector('input[name="operacion"]:checked');
  if (isNaN(operacion1) || isNaN(operacion2)) {
    document.getElementById("resultadoCalc").textContent =
      "Ingrese ambos números";
    return;
  }
  if (!operacion) {
    document.getElementById("resultadoCalc").textContent =
      "Seleccione una operación";
    return;
  }
  let resultado = 0;
  if (operacion.value === "suma") {
    resultado = operacion1 + operacion2;
  } else if (operacion.value === "resta") {
    resultado = operacion1 - operacion2;
  } else if (operacion.value === "multiplicar") {
    resultado = operacion1 * operacion2;
  } else if (operacion.value === "dividir") {
    resultado = operacion1 / operacion2;
  }
  document.getElementById("resultadoCalc").textContent =
    "Resultado: " + resultado;
}