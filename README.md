# MileStyle – Tienda Virtual de Calzado

## Descripción del proyecto

MileStyle es un prototipo funcional de una tienda virtual especializada en la comercialización de calzado. El proyecto permite a los usuarios explorar diferentes categorías de productos, buscar zapatos, gestionar un carrito de compras y realizar pedidos mediante un formulario de entrega.

Además, cuenta con un panel de administración privado que permite gestionar pedidos, consultar información de ventas y controlar el inventario de productos.

El desarrollo se realizó utilizando tecnologías web del lado del cliente, sin depender de frameworks externos.

## Objetivos

- **Cliente:** ofrecer una experiencia de compra sencilla e intuitiva, facilitando la búsqueda de productos y la gestión de pedidos.
- **Administrador:** proporcionar herramientas para supervisar las ventas, procesar pedidos y controlar el inventario.

## Tecnologías utilizadas

- **HTML5:** estructura de las páginas y catálogo de productos.
- **CSS3:** diseño visual y adaptación a diferentes dispositivos.
- **JavaScript Vanilla:** funcionalidades e interactividad de la aplicación.
- **LocalStorage:** persistencia del carrito, inventario y pedidos en el navegador.
- **SessionStorage:** gestión de la sesión temporal del administrador.

## Funcionalidades principales

### Tienda virtual

- Catálogo de productos organizado por categorías: hombre, mujer, niño y niña.
- Búsqueda de productos por nombre.
- Filtros por categorías.
- Carrito de compras interactivo.
- Agregar, eliminar y modificar cantidades de productos.
- Persistencia del carrito al navegar entre secciones.
- Formulario para registrar pedidos y datos de entrega.

### Panel de administración

- Acceso privado al panel administrativo.
- Visualización de información de ventas.
- Seguimiento de metas mensuales.
- Gestión de pedidos recibidos.
- Control y actualización del inventario.
- Alertas relacionadas con los niveles de stock.

## Estructura del proyecto

```text
MileStyle-Tienda-virtual-de-calzado/
│
├── index.html
├── hombre.html
├── Mujer.html
├── Niño.html
├── Niña.html
│
├── css/
│   ├── admin.css
│   └── ...
│
├── js/
│   ├── carrito.js
│   └── admin.js
│
├── img/
│   └── ...
│
└── README.md
```

## Lógica de funcionamiento

El proyecto utiliza JavaScript para gestionar las interacciones de los usuarios y el almacenamiento de información en el navegador.

Se implementaron mecanismos para:

- Mantener los productos del carrito al cambiar de página.
- Combinar los filtros de búsqueda por texto y categoría.
- Actualizar el inventario después de confirmar un pedido.
- Evitar que las cantidades disponibles del inventario sean negativas.
- Adaptar la interfaz a diferentes tamaños de pantalla.

## Diseño responsivo

La interfaz incorpora ajustes de diseño para facilitar la navegación y visualización del catálogo en dispositivos móviles y computadoras.

## Cómo ejecutar el proyecto

1. Descarga o clona este repositorio.
2. Abre la carpeta del proyecto.
3. Ejecuta el archivo `index.html` en un navegador web.
4. Explora las categorías, agrega productos al carrito y prueba las funcionalidades disponibles.

## Mejoras futuras

Entre las posibles mejoras para futuras versiones se encuentran:

- Integración de una base de datos para centralizar la información.
- Implementación de una API para gestionar clientes, productos y pedidos.
- Incorporación de pasarelas de pago.
- Fortalecimiento de la seguridad del panel administrativo mediante autenticación del lado del servidor.

## Aprendizajes

Este proyecto permitió aplicar conocimientos de desarrollo web, manipulación del DOM, almacenamiento local, organización modular del código, diseño responsivo y resolución de problemas relacionados con la lógica de una tienda virtual.

## Autoría

Proyecto académico desarrollado como parte del aprendizaje de desarrollo de aplicaciones web y móviles.
