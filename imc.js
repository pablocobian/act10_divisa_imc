class Persona {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
    }

    calcularIMC() {
        return this.peso / (this.altura ** 2);
    }

    calcularCategoria() {
        const imc = this.calcularIMC();
        if (imc < 18.5) {
            return { cat: "Bajo peso, come masssssss" };
        } else if (imc < 24.9) {
            return { cat: "Normal, muy bien bb, sigue asi" };
        } else if (imc < 29.9) {
            return { cat: "Sobrepeso, altiro con lo que comes, come fruta mejor" };
        } else {
            return { cat: "Obesidad deja las hamburguesas y haz ejercicio" };
        }
    }
}

document.getElementById('calcular').addEventListener("click", function(e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultadoIMC");

    const persona = new Persona(peso, altura);
    const imc = persona.calcularIMC();
    const categoria = persona.calcularCategoria();

    resultado.textContent = `Tu IMC es ${imc.toFixed(2)} (${categoria.cat})`;
});
