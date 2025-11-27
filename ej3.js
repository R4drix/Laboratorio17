try {
    throw new Error("Error provocado manualmente");
} catch(e){
    document.getElementById("msg").textContent = e.message;
}