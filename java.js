function abrirModal(id) {
    document.getElementById(id).style.display = "block";
}

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

window.onclick = function(event){

    let modais = document.querySelectorAll(".modal");

    modais.forEach(function(modal){

        if(event.target === modal){
            modal.style.display = "none";
        }

    });

};