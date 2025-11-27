try {
    JSON.parse("{invalido: true}");
} catch(e){
    document.getElementById("msg").textContent = e.name + " - " + e.message;
}