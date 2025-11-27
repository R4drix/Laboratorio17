try{
    let x = null;
    x.nombre;
} catch(e){
    if(e instanceof TypeError){
        document.getElementById("msg").textContent = "Es un TypeError: " + e.message;
    } else {
        document.getElementById("msg").textContent = "Otro error: " + e.message;
    }
}