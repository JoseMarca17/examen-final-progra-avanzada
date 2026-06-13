document.addEventListener('DOMContentLoaded', () => {
    const btnConsultar = document.getElementById('btnConsultar');
    if (btnConsultar) {
        btnConsultar.addEventListener('click', consultarTramite);
    }
});

function consultarTramite() {
    const tramite = document.getElementById('numTramite').value.trim();
    const resultadoDiv = document.getElementById('resultado');
    
    if (tramite === "") {
        alert("Por favor, ingrese un número de trámite válido.");
        return;
    }

    resultadoDiv.style.display = "block";
    resultadoDiv.className = ""; 
    resultadoDiv.innerText = "Consultando con el servidor del SEGIP...";

    setTimeout(() => {
        const inputMinus = tramite.toUpperCase();
        let statusSimulado;

        if (inputMinus.includes("404") || inputMinus.includes("ERROR") || inputMinus.includes("NO")) {
            statusSimulado = 404;
        } else if (inputMinus.includes("500") || inputMinus.includes("CAIDO") || inputMinus.includes("SERVER")) {
            statusSimulado = 500;
        } else {
            statusSimulado = 200;
        }
        
        switch(statusSimulado) {
            case 200:
                resultadoDiv.innerText = "200 OK - Trámite Listo";
                resultadoDiv.classList.add("status-200");
                break;
            case 404:
                resultadoDiv.innerText = "404 Not Found - No encontrado";
                resultadoDiv.classList.add("status-404");
                break;
            case 500:
                resultadoDiv.innerText = "500 Internal Server Error - Error del servidor";
                resultadoDiv.classList.add("status-500");
                break;
        }
    }, 600);
}