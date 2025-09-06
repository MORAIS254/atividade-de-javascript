let peso = 70;    // em kg
let altura = 1.75; //em metros 
let imc =  peso /  ( altura* altura);
console.log("peso:",peso, "kg");
console.log("ALtura:", altura, "m");
console.log("IMC:", imc .toFixed(2));
function calcularIMC(){ 
    let peso = parseFloat(document.getElementById("peso").value);
    let altura= parseFloat(document.getElementById("altura").value);
    let imc=peso/(altura);
    console.log("peso:"+ peso + "kg");
    document.getElementById("resultado").value  = "Seu IMC é: " + imc.toFixed(2)
}
    let button= document.getElementById("calcular");
    button.addEventListener("click", calcularIMC);
