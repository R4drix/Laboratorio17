function validarEdad(edad){
    if(isNaN(edad) || edad < 0){
        throw new Error("Edad inválida");
    }
    return edad;
}
try{
    validarEdad(-5);
} catch(e){
    document.getElementById("msg").textContent = e.message;
}