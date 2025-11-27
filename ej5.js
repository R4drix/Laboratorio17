try {
    console.log.xd("probando error");
} catch(e){
    document.getElementById("msg").textContent = "falló";
} finally {
    console.log("siempre se ejecuta");
}