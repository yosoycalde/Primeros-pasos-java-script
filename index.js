// ejercicio 1 listo
// let pago = 200;
// let iva = 21;
// let precioTotal = pago + pago * 21 / 100
// console.log("El precio total es:" + precioTotal);

// ejercicio 2 listo
// let lado = 40;
// let area = 1600
// let areaTotal = lado * lado;
// let perimetro = lado * 4;
// console.log("El area total es:" + areaTotal)
// console.log("El perimetro total es:" + perimetro)

// ejercicio 3
// let nombre = prompt("Escribe tu nombre:")
// console.log("Hola:" + nombre)

// ejercio 4
// let num1 = prompt("escribe un numero:")
// let num2 = prompt("escribe un segundo numero:")
// num1 = Number(num1);
// num2 = Number(num2);
// let suma = num1 + num2
// let resta = num1 - num2
// let multiplicacion = num1 * num2
// let divicion = num1 / num2
// console.log("La suma de los dos numeros es:" + suma)
// console.log("la resta de los dos numero es:" + resta)
// console.log("La multiplicaion de los dos numeros es:" + multiplicacion)
// console.log("la division de los dos numero es:" + divicion)

// ejercico 5
// let edad = prompt("Cual es tu edad?:")
// if (edad >= 18) {
//     console.log("Eres mayor de edad")
// } else {
//     console.log("Eres menor de edad")
// }

// ejercicio 6
// for (let i = 1; i <= 10; i++) {
//     console.log("5 X " + i + "=" + (5 * i))
// }

// ejercicio 7
// function cuadrado(numero) {
//     return numero * numero;
// }

// console.log("el cuadrado de 4 es:" , cuadrado (4));

// function areaTriangulo(base, altura) {
//     return (base * altura) /2;
// }

// console.log("El area del triangulo es:" , areaTriangulo(10, 5));

//ejercicio 8
// let productos = ["pan", "leche", "huevos"];

// productos.push("arroz");

// productos.pop();

// console.log("Lista de productos:");
// productos.forEach(function (producto, indice) {
//     console.log(indice + ": " + producto);
// });

//ejercicio 9 
// let conteo = 0;

// const $contador = document.getElementById('contador');
// const $btnSumar = document.getElementById('btnSumar');
// const $btnReset = document.getElementById('btnreset');

// function render() {
//     $contador.textContent = conteo;
// }

// function incrementar() {
//     conteo++;
//     render();
// }

// function resetear() {
//     conteo = 0;
//     render();
// }

// $btnSumar.addEventListener('click', incrementar);
// $btnReset.addEventListener('click', resetear)
// render()

//ejercicio 10 lista
// const input = document.getElementById('nuevaTarea');
// const boton = document.getElementById('btnAgregar');
// const lista = document.getElementById('listaTareas');
// const msg = document.getElementById('msg');

// function agregarTarea() {
//     const tarea = input.value.trim();
//     msg.textContent = '';

//     if (!tarea) {
//         msg.textContent = 'Escribe una tarea antes de agregar.';
//         return;
//     }

//     const textos = Array.from(lista.querySelectorAll('span.texto')).map(s => s.textContent.toLowerCase());
//     if (textos.includes(tarea.toLowerCase())) {
//         msg.textContent = 'Esa tarea ya está en la lista.';
//         return;
//     }

//     const li = document.createElement('li');

//     const span = document.createElement('span');
//     span.className = 'texto';
//     span.textContent = tarea;

//     const btnEliminar = document.createElement('button');
//     btnEliminar.type = 'button';
//     btnEliminar.className = 'btn-eliminar';
//     btnEliminar.textContent = 'Eliminar';
//     btnEliminar.addEventListener('click', () => {
//         li.remove();
//     });

//     li.appendChild(span);
//     li.appendChild(btnEliminar);
//     lista.appendChild(li);

//     input.value = '';
//     input.focus();
// }

// boton.addEventListener('click', agregarTarea);

// input.addEventListener('keydown', (e) => {
//     if (e.key === 'Enter') agregarTarea();
// });
