/* === 🔑 LÓGICA DE INICIO DE SESIÓN (ADMIN LOGIN) === */
const btnLogin = document.getElementById('btn-login');
const inputUsuario = document.getElementById('usuario');
const inputClave = document.getElementById('clave');
const mensajeError = document.getElementById('mensaje-error');

if (mensajeError) {
    mensajeError.style.display = 'none';
}

if (btnLogin && inputUsuario && inputClave) {
    btnLogin.addEventListener('click', function() {
        const usuarioIngresado = inputUsuario.value.trim();
        const claveIngresada = inputClave.value.trim();

        if (usuarioIngresado.toLowerCase() === "admin" && claveIngresada === "milestyle2026") {
            sessionStorage.setItem("adminLogueado", "true");
            alert("¡Inicio de sesión correcto! Bienvenido, administrador.");
            window.location.href = "admin-dashboard.html"; 
        } else {
            if (mensajeError) {
                mensajeError.style.display = 'block';
            }
            inputClave.value = ""; 
        }
    });
}

/* === 🔒 PROTECCIÓN DE PÁGINAS PRIVADAS === */
const adminLogueado = sessionStorage.getItem("adminLogueado");
if (adminLogueado !== "true" && window.location.pathname.includes("admin-dashboard.html")) {
    alert("¡Acceso denegado! Por favor, inicia sesión como administrador.");
    window.location.href = "admin-login.html"; 
}

/* === Botón del Cierre de Sesión === */
const btnCerrar = document.getElementById("btn-cerrar");
if (btnCerrar) {
    btnCerrar.addEventListener("click", () => {
        sessionStorage.removeItem("adminLogueado");
        window.location.href = "admin-login.html";
    });
}

/* === 💡 CONTROL SEGMENTADO DEL STOCK === */
const tbodyStock = document.getElementById('tabla-stock');
const filtroCategoria = document.getElementById('filtro-categoria-stock');

const estructuraCatálogos = {
    "hombre": [
        { nombre: "Titan Run", tipo: "👟 Deportivo" }, { nombre: "Black Prestige", tipo: "👟 Deportivo" },
        { nombre: "Velocity X", tipo: "👟 Deportivo" }, { nombre: "Aero Force", tipo: "👟 Deportivo" },
        { nombre: "Storm Runner", tipo: "👟 Deportivo" }, { nombre: "Urban Sand", tipo: "🩴 Sandalia" },
        { nombre: "Coast Walker", tipo: "🩴 Sandalia" }, { nombre: "Desert Step", tipo: "🩴 Sandalia" },
        { nombre: "Adventure Sand", tipo: "🩴 Sandalia" }, { nombre: "Royal Class", tipo: "💼 Formal" },
        { nombre: "Golden Edge", tipo: "💼 Formal" }, { nombre: "Ocean Breeze", tipo: "💼 Formal" },
        { nombre: "Power Max", tipo: "💼 Formal" }, { nombre: "Elite Noir", tipo: "💼 Formal" },
        { nombre: "Executive Style", tipo: "💼 Formal" }
    ],
    "mujer": [
        { nombre: "Stella Run", tipo: "👟 Deportivo" }, { nombre: "Pink run", tipo: "👟 Deportivo" },
        { nombre: "AeroFit", tipo: "👟 Deportivo" }, { nombre: "SkyFit", tipo: "👟 Deportivo" },
        { nombre: "Velvet Green", tipo: "🩴 Sandalia" }, { nombre: "Bella Sand", tipo: "🩴 Sandalia" },
        { nombre: "Rose Gold", tipo: "🩴 Sandalia" }, { nombre: "Lady fine", tipo: "💼 Formal" }, 
        { nombre: "Blue diamond", tipo: "💼 Formal" }, { nombre: "Luna Glow", tipo: "💼 Formal" }, 
        { nombre: "MotionX", tipo: "💼 Formal" }, { nombre: "Aurora Shine", tipo: "💼 Formal" }, 
        { nombre: "Elite black", tipo: "💼 Formal" }, { nombre: "Victoria", tipo: "💼 Formal" }, 
        { nombre: "Aurora Glamour", tipo: "💼 Formal" }
    ],
    "niña": [
        { nombre: "Star Run", tipo: "👟 Deportivo" }, { nombre: "Sky Jump", tipo: "👟 Deportivo" },
        { nombre: "Rainbow Fit", tipo: "👟 Deportivo" }, { nombre: "Power Kids", tipo: "👟 Deportivo" },
        { font: "serif", nombre: "Sweet Bloom", tipo: "🩴 Sandalia" }, { nombre: "Little Daisy", tipo: "🩴 Sandalia" },
        { nombre: "Happy Summer", tipo: "🩴 Sandalia" }, { nombre: "Sunny Glow", tipo: "✨ Casual" },
        { nombre: "Pink Dream", tipo: "✨ Casual" }, { nombre: "Princess Shine", tipo: "✨ Casual" },
        { nombre: "Little Star", tipo: "✨ Casual" }, { nombre: "Butterfly Step", tipo: "✨ Casual" },
        { nombre: "Dream Sprint", tipo: "✨ Casual" }, { nombre: "Candy Walk", tipo: "✨ Casual" },
        { nombre: "Magic Steps", tipo: "✨ Casual" }
    ],
    "niño": [
        { nombre: "Rocket Run", tipo: "👟 Deportivo" }, { nombre: "Speed Kid", tipo: "👟 Deportivo" },
        { nombre: "Turbo Jump", tipo: "👟 Deportivo" }, { nombre: "Flash Runner", tipo: "👟 Deportivo" },
        { nombre: "Beach Star", tipo: "🩴 Sandalia" }, { nombre: "Ocean Kid", tipo: "🩴 Sandalia" },
        { font: "serif", nombre: "Tropical Walk", tipo: "🩴 Sandalia" }, { nombre: "Little Explorer", tipo: "✨ Casual" },
        { nombre: "Urban Boy", tipo: "✨ Casual" }, { nombre: "Sunny Feet", tipo: "✨ Casual" },
        { nombre: "Happy Steps", tipo: "✨ Casual" }, { nombre: "Summer Fun", tipo: "✨ Casual" },
        { nombre: "Super Sprint", tipo: "✨ Casual" }, { font: "serif", nombre: "Junior Walk", tipo: "✨ Casual" },
        { nombre: "Cool Street", tipo: "✨ Casual" }
    ]
};

let stockGlobal = JSON.parse(localStorage.getItem("stock-productos")) || {};

Object.keys(estructuraCatálogos).forEach(cat => {
    estructuraCatálogos[cat].forEach(zapato => {
        let nombreLimpio = zapato.nombre.replace(/\s+/g, ' ').trim();
        if (stockGlobal[nombreLimpio] === undefined) {
            stockGlobal[nombreLimpio] = 20; 
        }
    });
});
localStorage.setItem("stock-productos", JSON.stringify(stockGlobal));

function pintarTablaStock() {
    if (!tbodyStock) return; 
    
    const categoriaSeleccionada = filtroCategoria ? filtroCategoria.value : "todos";
    tbodyStock.innerHTML = ""; 
    let sumaStockActual = 0; 

    Object.keys(stockGlobal).forEach(z => sumaStockActual += stockGlobal[z]);
    const statStockGlobal = document.getElementById('stat-stock');
    if (statStockGlobal) statStockGlobal.textContent = sumaStockActual + " uds";

    Object.keys(estructuraCatálogos).forEach(categoria => {
        if (categoriaSeleccionada === "todos" || categoriaSeleccionada === categoria) {
            const listaOrdenada = estructuraCatálogos[categoria].sort((a, b) => a.nombre.localeCompare(b.nombre));

            listaOrdenada.forEach(zapato => {
                let nombreLimpio = zapato.nombre.replace(/\s+/g, ' ').trim();
                let cantidad = stockGlobal[nombreLimpio] !== undefined ? stockGlobal[nombreLimpio] : 20;
                const colorCantidad = cantidad < 5 ? '#d9534f' : '#28a745';
                
                let badgeSeccion = "";
                if (categoria === "hombre") badgeSeccion = "🧔 Hombre";
                if (categoria === "mujer") badgeSeccion = "👩 Mujer";
                if (categoria === "niña") badgeSeccion = "👧 Niña";
                if (categoria === "niño") badgeSeccion = "👦 Niño";

                const filaStock = `
                    <tr>
                        <td><strong>${nombreLimpio}</strong></td>
                        <td style="color: #6b5b95; font-weight: 500;">${badgeSeccion}</td>
                        <td style="color: #555; font-style: italic;">${zapato.tipo}</td> 
                        <td style="color: ${colorCantidad}; font-weight: bold;">${cantidad} uds</td>
                        <td style="text-align: center;">
                            <button class="btn-stock-control" onclick="modificarStockManual('${nombreLimpio}', -1)">-</button>
                            <button class="btn-stock-control" onclick="modificarStockManual('${nombreLimpio}', 1)" style="margin-left: 5px;">+</button>
                        </td>
                    </tr>
                `;
                tbodyStock.insertAdjacentHTML('beforeend', filaStock);
            });
        }
    });
}

/* 📈 MODIFICAR STOCK MANUALMENTE */
window.modificarStockManual = function(nombreZapato, cambio) {
    let stockActualizado = JSON.parse(localStorage.getItem("stock-productos")) || {};
    if (stockActualizado[nombreZapato] !== undefined) {
        stockActualizado[nombreZapato] = Math.max(0, stockActualizado[nombreZapato] + cambio);

        window.registrarNuevaAccionBitacora("Modificación de Inventario", `El administrador alteró el stock del calzado "${nombreZapato}" (Modificación manual aplicada).`);
        
        localStorage.setItem("stock-productos", JSON.stringify(stockActualizado));
        stockGlobal = stockActualizado; 
        pintarTablaStock(); 
    }
};

if (tbodyStock && filtroCategoria) {
    filtroCategoria.addEventListener('change', pintarTablaStock);
}

/* === 👥 CONTROL Y RENDERIZADO DE LA TABLA DE CLIENTES Y ESTADÍSTICAS === */
const tbodyClientes = document.getElementById('tabla-clientes');

function pintarTablaClientesYEstadisticas() {
    const listaPedidos = JSON.parse(localStorage.getItem("pedidos-admin")) || [];
    let totalGanado = 0; 
    let totalClientesUnicos = new Set(); 

    listaPedidos.forEach(pedido => {
        totalGanado += Number(pedido.total || 0); 
        if (pedido.cliente) totalClientesUnicos.add(pedido.cliente.trim().toLowerCase()); 
    });

    const txtGanancias = document.getElementById("stat-ganancias");
    if (txtGanancias) txtGanancias.textContent = `$${totalGanado.toFixed(2)}`;

    const txtClientes = document.getElementById("stat-clientes");
    if (txtClientes) txtClientes.textContent = totalClientesUnicos.size;

    const metaObjetivo = 2000; 
    const porcentajeCalculado = Math.min(100, (totalGanado / metaObjetivo) * 100);
    
    const txtPorcentaje = document.getElementById("porcentaje-meta");
    if (txtPorcentaje) txtPorcentaje.textContent = `${porcentajeCalculado.toFixed(1)}% completado`;
    
    const divBarra = document.getElementById("barra-progreso-llenado");
    if (divBarra) divBarra.style.width = `${porcentajeCalculado}%`;

    if (!tbodyClientes) return; 
    tbodyClientes.innerHTML = ""; 

    if (listaPedidos.length === 0) {
        tbodyClientes.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#888; padding: 15px;">No hay órdenes procesadas en la tienda aún.</td></tr>`;
        return;
    }

    const copiaPedidos = [...listaPedidos].reverse();
    
    copiaPedidos.forEach((pedido, idx) => {
        let productosTexto = "Varios Productos";
        if (pedido.productosComprados && Array.isArray(pedido.productosComprados)) {
            productosTexto = pedido.productosComprados.map(p => `${p.cantidad}x ${p.nombre}`).join(", ");
        }
        
        const totalFila = typeof pedido.total === 'number' ? `$${pedido.total.toFixed(2)}` : pedido.total;
        const indiceRealEnBase = listaPedidos.length - 1 - idx;

        const filaHtml = `
            <tr>
                <td><strong>#MS-${1000 + indiceRealEnBase}</strong></td>
                <td><span style="background:#e3f2fd; color:#0d47a1; padding:4px 8px; border-radius:6px; font-weight:500;">👤 ${pedido.cliente || 'Anónimo'}</span></td>
                <td style="color: #555; font-size:14px;">${productosTexto}</td>
                <td><span style="color:#28a745; font-weight:bold;">${totalFila}</span></td>
                <td style="color:#6b5b95; font-size:13px; font-weight:500;">${pedido.entrega || 'No especificado'}</td>
                <td>
                    <button class="btn-completar-pedido" onclick="eliminarPedidoManual(${indiceRealEnBase})">Completar ✓</button>
                </td>
            </tr>
        `;
        tbodyClientes.insertAdjacentHTML('beforeend', filaHtml);
    });
}

/* 🗑️ ELIMINAR PEDIDO / COMPLETAR ACCIÓN */
window.eliminarPedidoManual = function(indiceOriginal) {
    if (confirm("¿Estás seguro de que deseas marcar esta orden como Completada? Se removerá del panel.")) {
        window.registrarNuevaAccionBitacora("Orden Completada", `Se marcó como despachada y finalizada la orden de compra con el identificador del sistema #MS-${1000 + indiceOriginal}.`);
        let pedidosActuales = JSON.parse(localStorage.getItem("pedidos-admin")) || [];
        pedidosActuales.splice(indiceOriginal, 1);
        localStorage.setItem("pedidos-admin", JSON.stringify(pedidosActuales));
        pintarTablaClientesYEstadisticas();
    }
};

/* ==========================================================================
   📋 RÚBRICA PREMIUM: SISTEMA DE RENDERIZADO Y CONTROL DE BITÁCORA
   ========================================================================== */

// ⚙️ FUNCIÓN PRINCIPAL QUE CREA Y GUARDA LOS REGISTROS DE LA BITÁCORA
window.registrarNuevaAccionBitacora = function(tipoAccion, mensajeDetalle) {
    let historial = JSON.parse(localStorage.getItem("bitacora-sistema")) || [];
    
    // Obtiene la fecha y hora exacta actual de la computadora
    const ahora = new Date();
    const fechaHoraFormateada = ahora.toLocaleString('es-PE', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });

    // Añade el nuevo evento al inicio de la lista para que se vea primero
    historial.unshift({
        fechaHora: fechaHoraFormateada,
        accion: tipoAccion,
        detalle: mensajeDetalle
    });

    // Guarda los cambios y actualiza la tabla
    localStorage.setItem("bitacora-sistema", JSON.stringify(historial));
    renderizarPaginaBitacora();
};

function renderizarPaginaBitacora() {
    const contenedorUI = document.getElementById("lista-actividades");
    if (!contenedorUI) return; 
    
    const historial = JSON.parse(localStorage.getItem("bitacora-sistema")) || [];
    contenedorUI.innerHTML = ""; 
    
    if (historial.length === 0) {
        contenedorUI.innerHTML = `<tr><td colspan="3" style="text-align: center; color: #888; padding: 20px; font-style: italic;">No se han registrado acciones importantes en el sistema todavía.</td></tr>`;
        return;
    }
    
    historial.forEach(item => {
        contenedorUI.innerHTML += `
            <tr class="fila-actividad">
                <td style="font-family: monospace; font-size: 13px; font-weight: bold; color: #555;"><strong>${item.fechaHora}</strong></td>
                <td><span class="badge-accion" style="background: #f3e5f5; color: #7b4ca0; padding: 4px 8px; border-radius: 6px; font-weight: bold; font-size: 12px; display: inline-block;">${item.accion}</span></td>
                <td class="detalle-texto" style="color: #555; font-size: 14px;">${item.detalle}</td>
            </tr>
        `;
    });
}

window.limpiarBitacoraCompleta = function() {
    if (confirm("¿Estás completamente seguro de que deseas vaciar todo el historial de la bitácora del frontend? Esta acción es irreversible.")) {
        localStorage.removeItem("bitacora-sistema");
        renderizarPaginaBitacora(); 
    }
};

window.addEventListener("DOMContentLoaded", () => {
    pintarTablaStock();
    pintarTablaClientesYEstadisticas();
    renderizarPaginaBitacora(); 
});