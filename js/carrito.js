/* ---------- AGREGAR AL CARRITO ---------- */
// Selecciona todos los botones de la página que tengan la clase ".agregar-carrito"
const botones = document.querySelectorAll(".agregar-carrito");

// Verifica si existen botones de compra en la página actual
if (botones.length > 0) {
    // Recorre cada botón encontrado para asignarle un evento de escucha
    botones.forEach(boton => {
        // Escucha el evento "click" en cada botón de compra
        boton.addEventListener("click", () => {
            // Recupera el carrito guardado en el navegador; si no existe, inicializa un arreglo vacío
            const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
            // Obtiene el nombre del producto desde el atributo personalizado "data-nombre" del botón
            const nombreProducto = boton.dataset.nombre;

            // Buscamos si el producto ya existe en el carrito comparando nombres sin espacios y en minúsculas
            const productoExistente = carrito.find(prod => prod.nombre.trim().toLowerCase() === nombreProducto.trim().toLowerCase());

            // Si el producto ya estaba en el carrito, se incrementa su cantidad en 1
            if (productoExistente) {
                productoExistente.cantidad = (productoExistente.cantidad || 1) + 1;
            } else {
                // Si es un producto nuevo, extraemos la ruta de la imagen desde el atributo "data-imagen"
                let rutaLimpia = boton.dataset.imagen;
                // Si la ruta comienza con "../" (indicando subcarpeta), se remueven esos 3 caracteres
                if (rutaLimpia.startsWith("../")) {
                    rutaLimpia = rutaLimpia.substring(3);
                }

                // Inserta el nuevo objeto de producto con sus propiedades iniciales en el arreglo del carrito
                carrito.push({
                    nombre: nombreProducto,
                    precio: Number(boton.dataset.precio), // Convierte el precio a formato numérico
                    imagen: rutaLimpia,
                    cantidad: 1,
                    talla: "" // Se inicializa la talla vacía para ser elegida después
                });
            }

            // Guarda el carrito actualizado en el localStorage convirtiéndolo a texto JSON
            localStorage.setItem("carrito", JSON.stringify(carrito));
            // Muestra una alerta informativa al usuario
            alert("Producto agregado al carrito");
            // Llama a la función que actualiza el número del carrito en la cabecera
            actualizarContadorCarrito();
        });
    });
}

/* ---------- MOSTRAR CARRITO CON SELECCIÓN DE TALLA INTERNA Y 30% DESCUENTO ---------- */
// Obtiene el elemento contenedor donde se pintará la lista del carrito
const lista = document.getElementById("lista-carrito");

// Verifica si el contenedor de la lista existe en la página actual
if (lista) {
    // Recupera los productos del carrito o define un arreglo vacío
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let subtotal = 0; // Variable acumuladora para el subtotal

    lista.innerHTML = ""; // Limpia cualquier contenido previo del contenedor

    // Si no hay productos, muestra un mensaje indicando que el carrito está vacío
    if (carrito.length === 0) {
        lista.innerHTML = `<p style="text-align:center; color:#6b5b95; font-size:18px; margin: 25px 0;">Tu carrito está vacío.</p>`;
        const totalElem = document.getElementById("total");
        if (totalElem) totalElem.textContent = "Total: $0.00"; // Reinicia el texto del total
    } else {
        // Recorre cada producto del carrito para calcular valores y renderizar su estructura HTML
        carrito.forEach((producto, indice) => {
            const cantidad = producto.cantidad || 1; // Asegura que la cantidad sea mínimo 1
            const precioTotalProducto = producto.precio * cantidad; // Multiplica precio unitario por cantidad
            subtotal += precioTotalProducto; // Acumula el precio en la variable del subtotal general

            const rutaImagen = producto.imagen.toLowerCase(); // Convierte la ruta a minúsculas para evaluar categorías
            let opcionesTallas = "";
            
            // Define el rango de tallas según el nombre del archivo de la imagen (Niños vs Adultos)
            if (rutaImagen.includes("niño") || rutaImagen.includes("niña") || rutaImagen.includes("nino")) {
                opcionesTallas = ['22', '24', '26', '28', '30', '32'];
            } else {
                opcionesTallas = ['36', '37', '38', '39', '40', '41', '42', '43'];
            }

            // Si el producto no tiene una talla asignada, se le asigna la primera opción por defecto
            if (!producto.talla) {
                producto.talla = opcionesTallas[0];
            }

            // Genera las opciones del menú desplegable (<option>) marcando como seleccionada la talla actual
            const selectOptionsHTML = opcionesTallas.map(t => 
                `<option value="${t}" ${producto.talla === t ? 'selected' : ''}>Talla ${t}</option>`
            ).join("");

            // Ajusta dinámicamente la ruta de la imagen si el usuario está dentro de la carpeta /pages/
            let srcImagenCorrecta = producto.imagen;
            if (!srcImagenCorrecta.startsWith("../") && window.location.pathname.includes("/pages/")) {
                srcImagenCorrecta = "../" + srcImagenCorrecta;
            }

            // Inyecta la estructura HTML de la tarjeta del producto dentro del contenedor de la lista
            lista.innerHTML += `
            <article class="item-carrito">
                <img src="${srcImagenCorrecta}" alt="${producto.nombre}">
                <div class="info">
                    <h3>${producto.nombre}</h3>
                    <p style="color:#6b5b95; font-weight:bold; margin-top:5px;">
                        $${precioTotalProducto.toFixed(2)} 
                        <span style="font-size:12px; font-weight:normal; color:#888; margin-left:5px;">($${producto.precio.toFixed(2)} c/u)</span>
                    </p>
                    
                    <div style="margin-top: 8px;">
                        <select onchange="guardarTallaEnCarrito(${indice}, this.value)" style="padding: 5px 8px; border-radius: 8px; border: 2px solid #f0e6f5; color: #6b5b95; font-weight: bold; outline: none; background: white; cursor: pointer; font-size: 13px;">
                            ${selectOptionsHTML}
                        </select>
                    </div>
                </div>
                
                <div class="control-unidades" style="display: flex; align-items: center; gap: 12px; margin-right: 20px; background: #fcf8ff; padding: 6px 12px; border-radius: 12px; border: 2px solid #f0e6f5;">
                    <button onclick="cambiarCantidad(${indice}, -1)" style="background: none; border: none; font-size: 18px; font-weight: bold; color: #7b4ca0; cursor: pointer; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center;">-</button>
                    <span style="font-size: 16px; font-weight: bold; color: #6b5b95; min-width: 20px; text-align: center;">${cantidad}</span>
                    <button onclick="cambiarCantidad(${indice}, 1)" style="background: none; border: none; font-size: 18px; font-weight: bold; color: #7b4ca0; cursor: pointer; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center;">+</button>
                </div>

                <button class="eliminar" onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>
            </article>
            `;
        });

        // Sincroniza el estado del carrito con las tallas por defecto asignadas en el localStorage
        localStorage.setItem("carrito", JSON.stringify(carrito));

        // Realiza los cálculos comerciales aplicando el 30% de descuento
        let descuento = subtotal * 0.30;
        let totalFinal = subtotal - descuento;

        // Renderiza el desglose financiero en el contenedor del total
        const totalElem = document.getElementById("total");
        if (totalElem) {
            totalElem.innerHTML = `
                <div style="font-size: 16px; font-weight: normal; color: #6b5b95; margin-bottom: 5px;">Subtotal: $${subtotal.toFixed(2)}</div>
                <div style="font-size: 16px; font-weight: normal; color: #d9534f; margin-bottom: 5px;">Descuento Web (30%): -$${descuento.toFixed(2)}</div>
                <div style="color: #7b4ca0; font-size: 24px; margin-top: 10px; font-weight: bold;">Total: $${totalFinal.toFixed(2)}</div>
            `;
        }
    }
}

/* ---------- FUNCIONES AUXILIARES DEL CARRITO ---------- */
// Función para actualizar y persistir la talla elegida por el usuario
function guardarTallaEnCarrito(indice, nuevaTalla) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito[indice]) {
        carrito[indice].talla = nuevaTalla; // Sobrescribe la propiedad talla
        localStorage.setItem("carrito", JSON.stringify(carrito)); // Guarda en almacenamiento local
    }
}

// Función para incrementar o decrementar la cantidad de un artículo
function cambiarCantidad(indice, cambio) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito[indice]) {
        let cantidadActual = carrito[indice].cantidad || 1;
        let nuevaCantidad = cantidadActual + cambio;
        // Si la cantidad llega a 0 o menos, se remueve el producto del arreglo
        if (nuevaCantidad <= 0) {
            carrito.splice(indice, 1);
        } else {
            carrito[indice].cantidad = nuevaCantidad; // Actualiza la cantidad
        }
        localStorage.setItem("carrito", JSON.stringify(carrito)); // Guarda los cambios
        location.reload(); // Recarga la pestaña para recalcular y redibujar la interfaz
    }
}

// Función para eliminar un producto completo usando su posición (índice)
function eliminarProducto(indice) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(indice, 1); // Quita 1 elemento en la posición dada
    localStorage.setItem("carrito", JSON.stringify(carrito)); // Sincroniza la memoria
    location.reload(); // Recarga la ventana
}

// Controla el botón de vaciado total del carrito
const vaciar = document.getElementById("vaciar-carrito");
if (vaciar) {
    vaciar.addEventListener("click", () => {
        localStorage.removeItem("carrito"); // Elimina la clave completa de la memoria
        location.reload(); // Recarga la ventana
    });
}

/* ---------- FINALIZAR COMPRA PASO A PASO CON MAPA INTERACTIVO ---------- */
// Controla el inicio del proceso de checkout y validaciones previas
const botonFinalizar = document.getElementById("finalizar-compra");
if (botonFinalizar) {
    botonFinalizar.addEventListener("click", () => {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        // Evita abrir el formulario si el carrito no tiene ningún producto
        if (carrito.length === 0) {
            alert("Tu carrito está vacío. Agrega calzado antes de finalizar tu compra.");
            return;
        }

        // Carga de forma dinámica los estilos CSS de Leaflet (Librería de mapas) si no están presentes
        if (!document.getElementById("leaflet-css")) {
            const css = document.createElement("link");
            css.id = "leaflet-css";
            css.rel = "stylesheet";
            css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
            document.head.appendChild(css);
        }

        // Carga dinámicamente el script de Leaflet y arranca el modal al terminar la carga
        if (typeof L === "undefined") {
            const script = document.createElement("script");
            script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
            document.head.appendChild(script);
            script.onload = () => inicializarModalCheckout(); // Callback al finalizar la descarga
        } else {
            inicializarModalCheckout(); // Si ya existe la librería, arranca directamente
        }
    });
}

// Función principal que crea e inyecta la interfaz del formulario modal
function inicializarModalCheckout() {
    const modalPago = document.createElement("div");
    modalPago.id = "modal-pago";
    // Inyección de la estructura HTML del formulario
    modalPago.innerHTML = `
        <div class="modal-contenido" style="max-width: 600px; max-height: 85vh; overflow-y: auto;">
            <h2>📝 Formulario de Pedido y Entrega</h2>
            <p class="alerta-academica">⚠️ PROYECTO ACADÉMICO: Simulación de entorno de facturación y despacho.</p>
            
            <form id="form-checkout">
                <fieldset style="border: 2px solid #f0e6f5; border-radius: 12px; padding: 15px; margin-bottom: 15px;">
                    <legend style="color: #7b4ca0; font-weight: bold; padding: 0 10px;">1. Datos Personales</legend>
                    <div class="campo">
                        <label>Correo Electrónico:</label>
                        <input type="email" id="chk-email" placeholder="ejemplo@correo.com" required>
                    </div>
                    <div class="campo">
                        <label>Nombres y Apellidos Completos:</label>
                        <input type="text" id="chk-nombre" placeholder="Juan Pérez Loor" required>
                    </div>
                    <div class="campo">
                        <label>Número de Cédula / Identificación:</label>
                        <input type="text" pattern="\\d{10}" maxlength="10" placeholder="0999999999" required>
                    </div>
                </fieldset>

                <fieldset style="border: 2px solid #f0e6f5; border-radius: 12px; padding: 15px; margin-bottom: 15px;">
                    <legend style="color: #7b4ca0; font-weight: bold; padding: 0 10px;">2. Método de Entrega</legend>
                    <div style="display: flex; gap: 20px; margin-bottom: 15px;">
                        <label style="cursor:pointer; font-weight: bold; color: #6b5b95;">
                            <input type="radio" name="tipo-entrega" value="local" checked style="margin-right: 5px;"> Retirar en Local
                        </label>
                        <label style="cursor:pointer; font-weight: bold; color: #6b5b95;">
                            <input type="radio" name="tipo-entrega" value="envio" style="margin-right: 5px;"> Envío a Domicilio
                        </label>
                    </div>

                    <div id="opciones-local">
                        <div class="campo">
                            <label>Seleccione la Ciudad:</label>
                            <select id="ciudad-local">
                                <option value="guayaquil">Guayaquil</option>
                                <option value="quito">Quito</option>
                                <option value="cuenca">Cuenca</option>
                            </select>
                        </div>
                        <div class="campo">
                            <label>Seleccione el Local Físico:</label>
                            <select id="local-establecimiento">
                            </select>
                        </div>
                    </div>

                    <div id="opciones-envio" style="display: none;">
                        <div class="campo">
                            <label>Provincia / Ciudad:</label>
                            <input type="text" id="ciudad-envio" placeholder="Ej. Guayas / Guayaquil">
                        </div>
                        <div class="campo">
                            <label>Cantón / Sector:</label>
                            <input type="text" id="canton-envio" placeholder="Ej. Samborondón / Centro">
                        </div>
                        <div class="campo">
                            <label>Dirección Domiciliaria Exacta:</label>
                            <input type="text" id="direccion-envio" placeholder="Av. Principal N32 y Calle Secundaria">
                        </div>
                        
                        <div class="campo">
                            <label>Fije su ubicación exacta en el mapa (Haga clic para mover el pin):</label>
                            <div id="mapa-checkout" style="height: 200px; border-radius: 12px; border: 2px solid #f0e6f5; margin-top: 5px; background: #e0e0e0;"></div>
                        </div>
                    </div>
                </fieldset>

                <div class="modal-botones">
                    <button type="button" id="cancelar-pago" class="btn-secundario">Cancelar</button>
                    <button type="submit" class="btn-primario">Procesar Orden</button>
                </div>
            </form>
        </div>
    `;

    // Creación dinámica de estilos CSS específicos para la ventana modal
    const estilosModal = document.createElement("style");
    estilosModal.innerHTML = `
        #modal-pago { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; z-index: 5000; font-family: Arial, sans-serif; }
        .modal-contenido { background: white; padding: 25px; border-radius: 25px; width: 90%; box-shadow: 0px 10px 30px rgba(0,0,0,0.3); box-sizing: border-box; }
        .modal-contenido h2 { color: #7b4ca0; margin-top: 0; text-align: center; font-size: 20px; }
        .alerta-academica { background: #fff3cd; color: #856404; padding: 10px; border-radius: 12px; font-size: 11px; text-align: center; margin-bottom: 15px; font-weight: bold; border: 1px solid #ffeeba; margin-top:0; }
        .campo { margin-bottom: 12px; display: flex; flex-direction: column; text-align: left; }
        .campo label { font-size: 13px; color: #6b5b95; font-weight: bold; margin-bottom: 5px; }
        .campo input, .campo select { padding: 10px; border: 2px solid #f0e6f5; border-radius: 10px; font-size: 14px; outline: none; transition: 0.2s; background: white; }
        .campo input:focus, .campo select:focus { border-color: #e4c1ff; }
        .modal-botones { display: flex; gap: 15px; margin-top: 15px; }
        .modal-botones button { flex: 1; padding: 13px; border: none; border-radius: 12px; font-size: 15px; cursor: pointer; font-weight: bold; transition: 0.2s; }
        .btn-primario { background-color: #7b4ca0; color: white; }
        .btn-primario:hover { background-color: #613982; }
        .btn-secundario { background-color: #f2f2f2; color: #555; }
        .btn-secundario:hover { background-color: #e0e0e0; }
    `;

    // Adds el modal y sus estilos al cuerpo de la página
    document.body.appendChild(modalPago);
    document.body.appendChild(estilosModal);

    // Banco de datos local de las sucursales físicas por cada ciudad
    const localesPorCiudad = {
        guayaquil: ["MileStyle Mall del Sol - Planta Alta", "MileStyle San Marino - Local 14", "MileStyle Centro - Av. 9 de Octubre"],
        quito: ["MileStyle Quicentro Shopping - Nivel 2", "MileStyle El Recreo - Pasillo D", "MileStyle Scala Shopping - Cumbayá"],
        cuenca: ["MileStyle Mall del Río - Bloque B", "MileStyle Centro Histórico - Calle Larga"]
    };

    const selectorCiudad = document.getElementById("ciudad-local");
    const selectorLocal = document.getElementById("local-establecimiento");

    // Función interna encargada de actualizar los locales según la ciudad elegida en el select
    function actualizarLocales() {
        const city = selectorCiudad.value;
        const listaLocales = localesPorCiudad[city] || [];
        selectorLocal.innerHTML = listaLocales.map(loc => `<option value="${loc}">${loc}</option>`).join("");
    }
    
    selectorCiudad.addEventListener("change", actualizarLocales);
    actualizarLocales(); // Execution inicial

    const radios = document.querySelectorAll('input[name="tipo-entrega"]');
    const divLocal = document.getElementById("opciones-local");
    const divEnvio = document.getElementById("opciones-envio");
    
    let mapaInstancia = null;
    let marcadorMapa = null;

    // Escucha el cambio entre las opciones de "Retiro en local" o "Envío a domicilio"
    radios.forEach(radio => {
        radio.addEventListener("change", (e) => {
            if (e.target.value === "local") {
                // Muestra campos de local, oculta envío y quita la obligatoriedad de los campos
                divLocal.style.display = "block";
                divEnvio.style.display = "none";
                document.getElementById("ciudad-envio").removeAttribute("required");
                document.getElementById("canton-envio").removeAttribute("required");
                document.getElementById("direccion-envio").removeAttribute("required");
            } else {
                // Muestra campos de envío, oculta local y hace obligatorios los inputs
                divLocal.style.display = "none";
                divEnvio.style.display = "block";
                document.getElementById("ciudad-envio").setAttribute("required", "true");
                document.getElementById("canton-envio").setAttribute("required", "true");
                document.getElementById("direccion-envio").setAttribute("required", "true");

                // Inicializa el mapa interactivo de OpenStreetMap la primera vez que se abre la sección de envío
                if (!mapaInstancia) {
                    setTimeout(() => {
                        const coordsIniciales = [-1.8312, -78.1834]; // Coordenadas del mapa
                        mapaInstancia = L.map('mapa-checkout').setView(coordsIniciales, 7);

                        // Carga la capa visual del mapa desde los servidores públicos de OpenStreetMap
                        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                            attribution: '© OpenStreetMap contributors'
                        }).addTo(mapaInstancia);

                        // Coloca un marcador arrastrable (pin) en el centro del mapa
                        marcadorMapa = L.marker(coordsIniciales, { draggable: true }).addTo(mapaInstancia);

                        // Permite mover el marcador al hacer clic en cualquier punto del mapa
                        mapaInstancia.on('click', (eventoClic) => {
                            marcadorMapa.setLatLng(eventoClic.latlng);
                        });
                    }, 200); // Pequeño retraso para evitar que el mapa cargue con errores de tamaño
                }
            }
        });
    });

    // Control del botón Cancelar para cerrar y destruir el modal de la pantalla
    document.getElementById("cancelar-pago").addEventListener("click", () => {
        modalPago.remove();
        estilosModal.remove();
    });

    // Evento principal para procesar y consolidar la orden de compra al enviar el formulario
    document.getElementById("form-checkout").addEventListener("submit", (evento) => {
        evento.preventDefault(); // Evita que la página se recargue por defecto

        // Captura los datos ingresados por el cliente mediante selectores específicos
        const correoCliente = document.getElementById("chk-email").value;
        const nombreCliente = document.getElementById("chk-nombre").value;
        const metodoElegido = document.querySelector('input[name="tipo-entrega"]:checked').value;
        let detalleEntrega = "";

        // Construye el texto descriptivo de la entrega
        if (metodoElegido === "local") {
            detalleEntrega = `🏪 Retiro físico: ${selectorLocal.value}`;
        } else {
            const dir = document.getElementById("direccion-envio").value;
            detalleEntrega = `🚚 Envío: ${dir}`;
        }

        // Recupera el carrito y calcula financieramente el total final aplicando el 30% de descuento
        let carritoInterno = JSON.parse(localStorage.getItem("carrito")) || [];
        let subtotalInterno = carritoInterno.reduce((acc, prod) => acc + (prod.precio * (prod.cantidad || 1)), 0);
        let totalConDescuento = subtotalInterno * 0.70;

        // Crea el objeto estructurado de la nueva orden de pedido
        const nuevaOrden = {
            cliente: nombreCliente,
            email: correoCliente,
            entrega: detalleEntrega,
            total: totalConDescuento,
            // Limpia espacios duplicados en los nombres de los productos adquiridos
            productosComprados: carritoInterno.map(p => ({ nombre: p.nombre.replace(/\s+/g, ' ').trim(), cantidad: p.cantidad || 1 }))
        };

        // Almacena la orden en el historial de pedidos destinados al Panel de Administración
        let pedidosEnBase = JSON.parse(localStorage.getItem("pedidos-admin")) || [];
        pedidosEnBase.push(nuevaOrden);
        localStorage.setItem("pedidos-admin", JSON.stringify(pedidosEnBase));

        // ACTUALIZACIÓN DE STOCK GLOBAL: Descuenta las unidades compradas del inventario del administrador
        let stockGlobal = JSON.parse(localStorage.getItem("stock-productos")) || {};
        carritoInterno.forEach(item => {
            let nombreLimpio = item.nombre.replace(/\s+/g, ' ').trim();
            let cantidadComprada = item.cantidad || 1;

            // Si el producto ya tiene un registro de stock, le resta las unidades; si no, asume 20 de stock base
            if (stockGlobal[nombreLimpio] !== undefined) {
                // Math.max(0, ...) actúa como seguro lógico para que el stock jamás decrezca de 0 unidades
                stockGlobal[nombreLimpio] = Math.max(0, stockGlobal[nombreLimpio] - cantidadComprada);
            } else {
                stockGlobal[nombreLimpio] = Math.max(0, 20 - cantidadComprada);
            }
        });
        localStorage.setItem("stock-productos", JSON.stringify(stockGlobal)); // Guarda el nuevo inventario

        // Mensaje de éxito al cliente
        alert(`✨ ¡Orden Procesada con Éxito!\n\n📦 Su pedido de calzado MileStyle se ha generado correctamente.\n${detalleEntrega}\n\n¡Gracias por su compra!`);
        
        // REGISTRO EN BITÁCORA - Llamada segura
        window.registrarNuevaAccionBitacora("Checkout / Compra Realizada", `El cliente ${nombreCliente} procesó un pedido con un total de $${totalConDescuento.toFixed(2)} mediante el método: ${detalleEntrega}.`);
        
        // Limpieza absoluta y redirección de vuelta a la página principal
        localStorage.removeItem("carrito");
        modalPago.remove();
        estilosModal.remove();
        
        // Verifica la ubicación de la ruta para redirigir correctamente al index según la carpeta
        if (window.location.pathname.includes("/pages/")) {
            window.location.href = "../index.html";
        } else {
            window.location.href = "index.html";
        }
    });
}

/* ---------- SISTEMA DE CARRUSEL DE IMÁGENES ---------- */
// Selecciona la tira contenedora del carrusel y sus diapositivas individuales
const track = document.querySelector(".carrusel-track");
const diapositivas = document.querySelectorAll(".slide");

if (track && diapositivas.length > 0) {
    let indiceActual = 0;
    const totalDiapositivas = diapositivas.length;

    // Función que desplaza horizontalmente la tira de imágenes aplicando CSS transform
    function moverCarrusel() {
        indiceActual++;
        if (indiceActual >= totalDiapositivas) {
            indiceActual = 0; // Reinicia el ciclo al llegar al final
        }
        track.style.transform = `translateX(-${indiceActual * 100}%)`;
    }
    // Temporizador para ejecutar el cambio automático de imagen cada 4 segundos
    setInterval(moverCarrusel, 4000);
}

/* ---------- ACTUALIZAR CONTADOR GLOBAL DEL HEADER ---------- */
// Función encargada de sumar la cantidad total de calzados y mostrarla en la burbuja del header
function actualizarContadorCarrito() {
    const contador = document.getElementById('contador-carrito');
    if (!contador) return;

    let productosEnCarrito = JSON.parse(localStorage.getItem('carrito')) || [];
    // Suma de manera acumulativa todas las unidades de los productos guardados
    let totalItems = productosEnCarrito.reduce((acc, producto) => acc + (producto.cantidad || 1), 0);
    contador.textContent = totalItems; // Actualiza el número visible
}

// Escucha cuando el documento está completamente cargado para inicializar la burbuja del carrito
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);


/* ==========================================================================
   🔍 FILTRO INTELIGENTE SIMULTÁNEO CON SEGUROS (EVITA ERRORES)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const buscador = document.getElementById('buscador');
    const contenedorProductos = document.querySelector('.productos');
    
    // Inyecta dinámicamente un elemento de texto oculto para alertar si la búsqueda no arroja coincidencias
    if (contenedorProductos && !document.getElementById('no-results')) {
        contenedorProductos.insertAdjacentHTML('beforeend', '<p id="no-results" style="display:none; color:#6b5b95; font-weight:bold; grid-column:1/-1; text-align:center; padding: 20px;">No se encontraron resultados</p>');
    }
    
    const mensajeNoResultados = document.getElementById('no-results');

    // FUNCIÓN CORE: Cruza en tiempo real el término del buscador y los checkboxes activos
    function filtrarCatalogo() {
        const productosVisibles = document.querySelectorAll('.producto');
        if (productosVisibles.length === 0) return; // Termina la función si no hay catálogo en esta página

        // Captura el término escrito en el buscador, limpio y en minúsculas
        const textoBusqueda = buscador ? buscador.value.toLowerCase().trim() : "";
        const checkboxes = document.querySelectorAll('.filtros input[type="checkbox"]');
        let categoriasSeleccionadas = [];
        
        // Almacena en un arreglo los nombres de las categorías que estén marcadas
        checkboxes.forEach(cb => {
            if (cb.checked) {
                const nombreCategoria = cb.parentElement.textContent.toLowerCase().trim();
                categoriasSeleccionadas.push(nombreCategoria);
            }
        });

        let tarjetasVisibles = 0; // Contador de control

        // Recorre uno por uno los zapatos expuestos en el HTML
        productosVisibles.forEach(producto => {
            // Lee el nombre del zapato dentro de la etiqueta <p>
            const nombreZapato = producto.querySelector('p')?.textContent.toLowerCase() || "";
            // Condición 1: Comprueba si el texto del buscador está incluido en el nombre del calzado
            const coincideTexto = nombreZapato.includes(textoBusqueda);

            // Condición 2: Comprueba si el producto pertenece a las categorías marcadas
            let coincideCategoria = true;
            if (categoriasSeleccionadas.length > 0) {
                coincideCategoria = categoriasSeleccionadas.some(cat => {
                    // Remueve la 's' final del nombre del checkbox para emparejarlo con las clases en singular del HTML
                    const catLimpia = cat.endsWith('s') ? cat.slice(0, -1) : cat;
                    return producto.classList.contains(catLimpia);
                });
            }

            // EVALUACIÓN DE FILTRO CRUZADO SIMULTÁNEO: Debe cumplir rigurosamente ambas condiciones
            if (coincideTexto && coincideCategoria) {
                producto.style.setProperty('display', 'flex', 'important'); // Muestra la tarjeta
                tarjetasVisibles++;
            } else {
                producto.style.setProperty('display', 'none', 'important'); // Oculta la tarjeta
            }
        });

        // Si el contador final quedó en 0, despliega el mensaje de "No se encontraron resultados" en la pantalla
        if (mensajeNoResultados) {
            mensajeNoResultados.style.display = (tarjetasVisibles === 0) ? "block" : "none";
        }
    }

    // Asigna el evento input a la barra de búsqueda para filtrar inmediatamente al presionar cada letra
    if (buscador) {
        buscador.addEventListener('input', filtrarCatalogo);
    }

    // Asigna el evento change a todos los checkboxes para recalcular la visibilidad al marcar o desmarcar una casilla
    // Asigna el evento change a todos los checkboxes para recalcular la visibilidad al marcar o desmarcar una casilla
    const listaCheckboxes = document.querySelectorAll('.filtros input[type="checkbox"]');
    if (listaCheckboxes.length > 0) {
        listaCheckboxes.forEach(cb => {
            cb.addEventListener('change', filtrarCatalogo);
        });
    }
}); 
/* ==========================================================================
   📋 RÚBRICA: FUNCIÓN GLOBAL DE REGISTRO EN BITÁCORA
   ========================================================================== */
window.registrarNuevaAccionBitacora = function(nombreAccion, descripcion) {
    // Recupera la bitácora actual o inicia un arreglo vacío si no hay registros
    let historial = JSON.parse(localStorage.getItem("bitacora-sistema")) || [];
    
    // Captura la fecha y hora exacta del momento de la acción
    const momentoActual = new Date().toLocaleString('es-ES', { 
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        day: '2-digit', month: '2-digit', year: 'numeric'
    });
    
    // Crea el objeto con la estructura exacta exigida por el requerimiento
    const nuevoRegistro = {
        fechaHora: momentoActual,
        accion: nombreAccion,
        detalle: descripcion
    };
    
    // Inserta el registro al principio del arreglo (.unshift) para que lo más nuevo se vea arriba
    historial.unshift(nuevoRegistro);
    
    // Guarda los datos serializados en texto JSON dentro del localStorage
    localStorage.setItem("bitacora-sistema", JSON.stringify(historial));
};