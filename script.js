// Programa de Operaciones Geométricas y Algebraicas
// Variable para controlar el ciclo principal
let continuar = true;

// Función para calcular el área de un triángulo
function areaTriangulo(base, altura) {
    return (base * altura) / 2;
}

// Función para calcular el área de un rectángulo
function areaRectangulo(largo, ancho) {
    return largo * ancho;
}

// Función para calcular el perímetro de un rectángulo
function perimetroRectangulo(largo, ancho) {
    return 2 * (largo + ancho);
}

// Función para evaluar la expresión cuadrática Y = x² + 10x + 9
function expresionCuadratica(x) {
    return Math.pow(x, 2) + (10 * x) + 9;
}

// Ciclo principal del programa
while (continuar) {
    // Mostrar menú de opciones
    let opcion = prompt(
        "=== MENÚ DE OPERACIONES ===\n\n" +
        "Seleccione una opción:\n\n" +
        "1. Área del triángulo\n" +
        "2. Área del rectángulo\n" +
        "3. Perímetro del rectángulo\n" +
        "4. Cálculo de la expresión cuadrática (Y = x² + 10x + 9)\n" +
        "5. Información del desarrollador\n" +
        "6. Salir\n\n" +
        "Ingrese el número de su opción:"
    );

    // Validar que se ingresó una opción
    if (opcion === null) {
        continuar = false;
        console.log("Programa cancelado por el usuario.");
        break;
    }

    // Convertir la opción a número
    opcion = parseInt(opcion);

    // Evaluar la opción seleccionada
    if (opcion === 1) {
        // Área del triángulo
        console.log("\n--- ÁREA DEL TRIÁNGULO ---");
        
        let base = parseFloat(prompt("Ingrese la base del triángulo:"));
        let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));
        
        if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
            alert("Error: Debe ingresar valores numéricos positivos.");
            console.log("Error: Valores inválidos ingresados.");
        } else {
            let resultado = areaTriangulo(base, altura);
            alert("El área del triángulo es: " + resultado.toFixed(2) + " unidades²");
            console.log("Base: " + base);
            console.log("Altura: " + altura);
            console.log("Área del triángulo: " + resultado.toFixed(2) + " unidades²");
        }
        
    } else if (opcion === 2) {
        // Área del rectángulo
        console.log("\n--- ÁREA DEL RECTÁNGULO ---");
        
        let largo = parseFloat(prompt("Ingrese el largo del rectángulo:"));
        let ancho = parseFloat(prompt("Ingrese el ancho del rectángulo:"));
        
        if (isNaN(largo) || isNaN(ancho) || largo <= 0 || ancho <= 0) {
            alert("Error: Debe ingresar valores numéricos positivos.");
            console.log("Error: Valores inválidos ingresados.");
        } else {
            let resultado = areaRectangulo(largo, ancho);
            alert("El área del rectángulo es: " + resultado.toFixed(2) + " unidades²");
            console.log("Largo: " + largo);
            console.log("Ancho: " + ancho);
            console.log("Área del rectángulo: " + resultado.toFixed(2) + " unidades²");
        }
        
    } else if (opcion === 3) {
        // Perímetro del rectángulo
        console.log("\n--- PERÍMETRO DEL RECTÁNGULO ---");
        
        let largo = parseFloat(prompt("Ingrese el largo del rectángulo:"));
        let ancho = parseFloat(prompt("Ingrese el ancho del rectángulo:"));
        
        if (isNaN(largo) || isNaN(ancho) || largo <= 0 || ancho <= 0) {
            alert("Error: Debe ingresar valores numéricos positivos.");
            console.log("Error: Valores inválidos ingresados.");
        } else {
            let resultado = perimetroRectangulo(largo, ancho);
            alert("El perímetro del rectángulo es: " + resultado.toFixed(2) + " unidades");
            console.log("Largo: " + largo);
            console.log("Ancho: " + ancho);
            console.log("Perímetro del rectángulo: " + resultado.toFixed(2) + " unidades");
        }
        
    } else if (opcion === 4) {
        // Expresión cuadrática
        console.log("\n--- EXPRESIÓN CUADRÁTICA ---");
        console.log("Fórmula: Y = x² + 10x + 9");
        
        let x = parseFloat(prompt("Ingrese el valor de x para evaluar Y = x² + 10x + 9:"));
        
        if (isNaN(x)) {
            alert("Error: Debe ingresar un valor numérico.");
            console.log("Error: Valor inválido ingresado.");
        } else {
            let resultado = expresionCuadratica(x);
            alert("Para x = " + x + ", el resultado de Y = x² + 10x + 9 es: " + resultado.toFixed(2));
            console.log("Valor de x: " + x);
            console.log("Y = x² + 10x + 9");
            console.log("Y = (" + x + ")² + 10(" + x + ") + 9");
            console.log("Resultado: Y = " + resultado.toFixed(2));
        }
        
    } else if (opcion === 5) {
        // Información del desarrollador
        console.log("\n--- INFORMACIÓN DEL DESARROLLADOR ---");
        
        alert(
            "=== INFORMACIÓN DEL DESARROLLADOR ===\n\n" +
            "Programa: Operaciones Geométricas y Algebraicas\n" +
            "Desarrollador: ARTURO GALVAN\n" +
            "Materia: PROGRAMACION WEB II\n" +
            "Institución: UNISIERRA\n" +
            "Fecha: 15 de febrero de 2026\n\n" +
            "Descripción: Este programa permite realizar cálculos\n" +
            "geométricos y algebraicos básicos mediante un menú\n" +
            "interactivo utilizando JavaScript."
        );
        
        console.log("Programa: Operaciones Geométricas y Algebraicas");
        console.log("Desarrollador: ARTURO GALVAN MOLINERO");
        console.log("Fecha: 15 de febrero de 2026");
        
    } else if (opcion === 6) {
        // Salir del programa
        console.log("\n--- SALIENDO DEL PROGRAMA ---");
        alert("¡Gracias por usar el programa! Hasta pronto.");
        console.log("Programa finalizado por el usuario.");
        continuar = false;
        
    } else {
        // Opción inválida
        alert("Opción inválida. Por favor, seleccione una opción del 1 al 6.");
        console.log("Error: Opción inválida seleccionada.");
    }
    
    // Si no se eligió salir, preguntar si desea continuar
    if (continuar && opcion >= 1 && opcion <= 5) {
        let respuesta = prompt("¿Desea realizar otra operación? (Si/No)");
        
        if (respuesta === null || respuesta.toLowerCase() === "no" || respuesta.toLowerCase() === "n") {
            console.log("\n--- SALIENDO DEL PROGRAMA ---");
            alert("¡Gracias por usar el programa! Hasta pronto.");
            console.log("Programa finalizado por el usuario.");
            continuar = false;
        } else {
            console.log("\n==============================================");
        }
    }
}

console.log("\n==============================================");
console.log("FIN DEL PROGRAMA");
console.log("==============================================");
