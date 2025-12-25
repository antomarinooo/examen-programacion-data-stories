// EXAMEN PENSAMIENTO COMPUTACIONAL Y PROGRAMACIÓN
//ANTONIA CAJIGAL MARINO

// link carpeta drive con fotos evidencia
// https://drive.google.com/drive/folders/1BbHKyhm6OGavL-yq_vfOx5213NOGi7gB?usp=sharing

// definir variables
let tabla;
let imgMuchoSueño, imgPocoSueño; 
// contenedores para las imágenes de los estados de sueño
let diaActual = 0; 
//  índice numérico (0-20) que controla qué día del csv se está visualizando
let minHoras, maxHoras; // 
let xPos = 590; // cte de posición en x

//cargar tablas y fotos adjuntas
function preload() {
  tablaCalendario = loadTable("calendario.csv", "csv");
  tabla = loadTable("datos.csv", "csv", "header"); // header indica que la primera fila contiene nombres de columna
  imgMuchoSueño = loadImage("img1.jpg"); // se carga la foto inicial
  imgPocoSueño = loadImage("img2.jpg"); //se carga la foto final (modificada)
}

function setup() {
  createCanvas(1000, 1000);
  textFont("DM Sans");
  
minHoras = Infinity;  // el valor más grande posible
maxHoras = -Infinity; // el valor más chico posible

  // el infinity es un valor externo que funciona como el punto de partida para que comience a comparar

 
  // BUSCA Y EXTRAE LOS VALORES DECIMALES
  
  //Recorre todas las filas (21 días) extrayendo valores de la columna horas decimal
  for (let i = 0; i < tabla.getRowCount(); i++) {
  let horas = (tabla.getString(i, "horas_decimal"));
  if (!isNaN(horas)) {
  minHoras = min(minHoras, horas);
  maxHoras = max(maxHoras, horas);
  // lo que hace acá es buscar en el csv el min y max horas de sueño
  //Mínimo: 3.45 horas (día 14)
  // Máximo: 8.87 horas (día 18)
  }}}

function draw() {
  background(255);
  rect(0, 0, 600, height); // se dibuja el rectangulo donde va la foto
  
  let horas = (tabla.getString(diaActual, "horas_decimal")); // toma el valor del csv
  
  let t = constrain(map(horas, minHoras, maxHoras, 0, 1), 0, 1); // transforma los datos minimos y max en 0 a 1
  
  //convierte el valor de horas a un valor proporcional entre 0 y 1
  
  //si el día tiene pocas horas de sueño, t será cercano a 0; si tiene muchas, t será cercano a 1.
  
  let intensidad = 1 - t; // aca se hace la transición, -t hace que vaya inverso
  
  
  
  // mezcla de imágenes con tint: modifica el aspecto de una imagen
  
  // tint es una herramienta grafica que actúa sobre la imagen, lerp es similar pero solo produce un número.
  tint(255, (1 - t) * 255); // en el caso de t = 0 (muy poco sueño), esta imagen queda con opacidad 255
  // el 1-t permite que vaya "a la otra dirección", o que no desaparezcan o aparezcan al mismo tiempo.
  image(imgPocoSueño, 0, 0, 600, 1000);

  tint(255, t * 255); // en el caso de t = 1 (mucho sueño), esta imagen queda con opacidad 255
  image(imgMuchoSueño, 0, 0, 600, 1000);


  // EFECTO DE DISTORSIÓN
  
  let n = noise(frameCount * 0.08); //perlin noise
  let offset = map(n, 0, 1, -20, 20) * intensidad;
  //offset determina cuánto se mueve la imagen horizontal y verticalmente
  tint(255, intensidad * 180);
  image(imgPocoSueño, offset, offset * 0.5, 600, 1000);
  noTint();

  // se dibuja la interfaz negra de la derecha
  fill(0);
  rect(550, 0, 450, height);
  fill(255);
  
  //TEXTOS
  textSize(16);
  text("Antonia Cajigal Marino\n"+
       "Pensamiento computacional y programación\n"+
       "Docente Matías Ferrari | Nicolás Mena\n"+
       "Miércoles 3 de diciembre de 2025",
       xPos, 50);
  
  textSize(32);
  text("DATA STORIES:\nHORAS DE SUEÑO", xPos, 210);
  
  //descipcion
  textSize(17);
  text("Haz click en los botones 'anterior' y 'siguiente'\n" +
    "para recorrer los registros. Se muestran las horas\n" +
    "de sueño durante 21 días. La imagen cambia\n" +
    "según las horas de sueño: menos horas de sueño\n" +
    "más distorsión y alteración al color.",
       xPos, 300);

  //BOTONES
  // botón día anterior
  stroke(255);
  noFill();
  rect(xPos, 440, 150, 40, 10); // se dibuja el rectangulo del boton (x,y,ancho,alto,radio)
  noStroke();
  fill(255);
  text("← Día anterior", xPos + 15, 466);  // texto boton

  // botón siguiente día
  stroke(255);
  noFill();
  rect(xPos + 170, 440, 160, 40, 10);  // se dibuja el rectangulo del boton (x,y,ancho,alto,radio)
  noStroke();
  fill(255);
  text("Día siguiente  →", xPos + 190, 466); //texto boton



  //CALENDARIO
  text("REGISTROS NOVIEMBRE 2025", xPos, 540);

textSize(16);
for (let r = 0; r < tablaCalendario.getRowCount(); r++) {
  // recorre cada fila de la tabla
  
  for (let c = 0; c < tablaCalendario.getColumnCount(); c++) {
    //aca recorre cada columna dentro de la fila
  
    let numerosCalendario = tablaCalendario.getString(r, c);
    //obtiene el valor del csv, si es que esta vacio o hay datos.
    
    if (numerosCalendario !== "") {
      // si la celda no está vacía, significa que hay un número que mostrar
    
      let x = xPos + c * 50;
      //calcula la posicion horizontal (x)
      
      let y = 580 + r * 45;
      //calcula la posicion vertical (y)
      
    // circulo que indica el dia seleccionado
let numDia = int(numerosCalendario) - 5; // le resta 5 por las celdas vacías que hay antes del primer dato.
if (numDia === diaActual) { // si numdia coincide con el diaactual, le dibuja el circulo
  noFill();
  stroke(255);
  strokeWeight(2);
  circle(x + 7, y - 7, 35);
  noStroke();
  fill(255);
}     
      text(numerosCalendario, x, y); // aca se dibujan los numeros del calendario
}}}
  
  //datos dia seleccionado en un rect blanco
  fill(255);
  noStroke();
  rect(xPos, 810, 375, 150, 10);
  
  fill(0);
  text("Fecha:\n" + tabla.getString(diaActual, "fecha"), xPos + 20, 845); //escribe fecha: y despues el la fecha del dia actual.
  text("Horas de sueño:\n" + tabla.getString(diaActual, "duracion"), xPos + 20, 910); //escribe horas de sueño: y despues duracion
  textSize(18);
}

// posicion boton para recorrer registros
function mousePressed() {
  
  // botón día anterior: xpos, 440, 150, 40
  
  if (mouseX > xPos && mouseX < xPos + 150 && mouseY > 440 && mouseY < 480) {
    //aca se definen los rangos de click, donde detecta que si se hizo click en ese lugar específico, debe ocurrir lo siguiente:
   // && se refiere a que estrictamente debe ser...
    diaActual = (diaActual - 1 + tabla.getRowCount()) % tabla.getRowCount();
  } //el -1 retrocede
  
  // botón siguiente día: rect(xPos + 170, 440, 160, 40)
  if (mouseX > xPos + 170 && mouseX < xPos + 170 + 160 && mouseY > 440 && mouseY < 480) {
   
    diaActual = (diaActual + 1) % tabla.getRowCount();
    //el +1 avanza
  }
}