document.getElementById('formulario-pedido').addEventListener('submit', function(event) {
    event.preventDefault();
    const checkboxesMarcados = document.querySelectorAll('input[name="plato"]:checked');
    
    if (checkboxesMarcados.length === 0) {
        alert("¡El mesero no puede ir a la cocina vacío! Elige al menos un plato paceño.");
        return;
    }

    const platosSeleccionados = [];
    let totalPedido = 0;

    checkboxesMarcados.forEach(checkbox => {
        const nombre = checkbox.value;
        const precio = parseFloat(checkbox.getAttribute('data-precio'));
        const id = checkbox.getAttribute('data-id');

        platosSeleccionados.push({
            id_plato: id,
            nombre_plato: nombre,
            precio_unitario_bs: precio
        });

        totalPedido += precio;
    });
    const payloadMesero = {
        protocolo: "HTTP/1.1",
        metodo: "POST",
        endpoint: "/api/v1/cocina/pedidos",
        headers: {
            "Content-Type": "application/json",
            "User-Agent": "Mesero-HTTP-Client-EMI",
            "X-Mesa-Origen": "Mesa-" + Math.floor(Math.random() * 12 + 1)
        },
        body: {
            fecha_pedido: new Date().toISOString().split('T')[0],
            items_seleccionados: platosSeleccionados,
            total_cuenta_bs: totalPedido,
            estado_transaccion: "ENVIADO_A_LOS_CHEFS" 
        }
    };

    console.log("%c[MESERO API] -> Transportando orden HTTP POST hacia los Chefs (Backend)...", "color: #dfb15b; font-weight: bold;");
    console.log(JSON.stringify(payloadMesero, null, 4));

    const cajaConsola = document.getElementById('consola-web');
    cajaConsola.style.display = 'block';
    cajaConsola.textContent = `// Payload JSON capturado por el Mesero:\n` + JSON.stringify(payloadMesero, null, 2);
});