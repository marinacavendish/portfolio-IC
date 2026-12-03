document.getElementById("ano").textContent = new Date().getFullYear();

var botao = document.getElementById("botao-oi");
if (botao) {
    botao.onclick = function () {
        document.getElementById("mensagem").textContent = "Thanks for visiting! :)";
    };
}