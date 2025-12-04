// Abrir modal
document.getElementById("openModalBtn").onclick = function () {
    document.getElementById("meuModal").style.display = "block";
};

// Fechar no X
document.querySelector(".close").onclick = function () {
    document.getElementById("meuModal").style.display = "none";
};

// Fechar clicando fora
window.onclick = function (event) {
    let modal = document.getElementById("meuModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};
