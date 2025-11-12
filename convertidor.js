class Conversion{
    constructor(c){
        this.cantidad=c;
    }

    generarResultado(){
        const monedaDolar=(this.cantidad*1/18.40).toFixed(2);
        const monedaEuro=(this.cantidad*1/21.18).toFixed(2);
        const monedaLibra=(this.cantidad*1/24.23).toFixed(2);
        const monedaYen=(this.cantidad*1/.12).toFixed(2);


        return `Conversion a dolar:$ <strong>${monedaDolar}</strong> <br>
                Conversion a Euro:$ <strong>${monedaEuro}</strong> <br>
                Conversion a Libra:$ <strong>${monedaLibra}</strong> <br>
                Conversion a Yen:$ <strong>${monedaYen}</strong>`;
    }
}
document.getElementById('forma').addEventListener("submit", function(e){
    e.preventDefault();

    const cantidad=parseFloat(document.getElementById('cantidad').value);

    const objConversion=new Conversion(cantidad)

    document.getElementById('resultado').innerHTML=objConversion.generarResultado();
});