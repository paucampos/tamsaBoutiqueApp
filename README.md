# TamSa Boutique

TamSa Boutique es una aplicación móvil de vestuario y accesorios. Su objetivo es facilitar la consulta del catálogo, la reserva de prendas y el seguimiento de pedidos mediante un flujo de transferencia bancaria con verificación manual.

Esta entrega corresponde a la Unidad 4, Parte A, del Taller de Dispositivos Móviles y continúa la estructura desarrollada en la Unidad 3, incorporando funcionalidades al catálogo, la ficha de producto, la reserva y el historial de pedidos.

**Rama de entrega:** [`Trabajo4PaulaCampos`](https://github.com/paucampos/tamsaBoutiqueApp/tree/Trabajo4PaulaCampos).

## Tecnologías

- Ionic Angular **9.0.11** Angular **22.2.5** y Capacitor **8.6.2**.
- TypeScript y señales de Angular para la gestión del estado.
- Swiper para el carrusel de imágenes.
- LocalStorage para la persistencia de reservas y pedidos.

## Requisitos

- Tener instalado [Node.js 22 LTS](https://nodejs.org/dist/v22.23.5/node-v22.23.5-x64.msi) (22.12 o superior dentro de esa versión) o Node.js 24 LTS, con npm.
- [Git](https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.1/Git-2.56.1-64-bit.exe) es necesario para clonar por terminal. También se puede descargar el código como ZIP desde la rama de entrega.
- Un navegador moderno.

## Instalación y ejecución

Clona la rama de entrega, instala las dependencias e inicia el servidor de desarrollo:

```bash
git clone https://github.com/paucampos/tamsaBoutiqueApp.git
cd tamsaBoutiqueApp
npm ci
npm start
```

Abrir la dirección indicada por `npm start` en la terminal, por lo general <http://localhost:8100>.

Para generar la compilación:

```bash
npm run build
```

Este comando ejecuta `ionic build`. Los archivos compilados se generan en `www/`, directorio configurado en Capacitor.

## Pantallas y navegación

| Pantalla | Ruta | Funcionalidades |
| --- | --- | --- |
| Inicio | `/inicio` | Productos destacados, acceso al catálogo y navegación mediante menú lateral. |
| Catálogo | `/catalogo` | Búsqueda por nombre, filtros por categoría, carga progresiva de productos e imágenes con carga diferida. |
| Detalle de producto | `/catalogo/:id` | Carrusel de imágenes, selección de color y talla, consulta de stock, selección de cantidad y reserva de productos. |
| Mis pedidos | `/mis-pedidos` | Reserva activa, modificación de cantidades, eliminación de productos, cálculo de totales, selección de comprobante e historial de pedidos. |
| Confirmación | `/confirmacion?id=...` | Consulta del estado y resumen de un pedido específico. |
| Perfil | `/perfil` | Vista base reservada para una etapa posterior. |

## Componentes Ionic incorporados

| Componente | Aplicación |
| --- | --- |
| `ion-img` | Visualización de fotografías del catálogo con carga diferida, reduciendo la carga inicial de recursos. |
| `ion-toast` | Retroalimentación al agregar productos a la reserva, mediante mensajes temporales de éxito o error. |
| `ion-searchbar` | Búsqueda de productos por nombre, con un intervalo de espera de 300 ms antes de procesar la entrada. |
| `ion-segment` y `ion-segment-button` | Aplicación de filtros por categoría en el catálogo y separación entre reserva activa e historial de pedidos. |

El uso de estos componentes complementa los elementos de navegación y estructura incorporados en la Unidad 3. En particular, `ion-img` e `ion-toast` constituyen dos incorporaciones de esta etapa.

### Componentes reutilizables

- `HeaderComponent`: encabezado configurable con título, navegación hacia atrás, acceso al menú lateral y acceso a Mis pedidos.
- `CarruselImagenesComponent`: galería reutilizable basada en Swiper, que actualiza las fotografías según el color seleccionado y reinicia la posición del carrusel al cambiar las imágenes.

## Organización del código

```text
src/
├── app/
│   ├── components/    # Encabezado, carrusel y navegación inferior
│   ├── interfaces/    # Modelos de productos, variantes, reservas y pedidos
│   ├── pages/         # Pantallas de la aplicación
│   ├── utils/         # Catálogo de ejemplo, servicio TiendaDemo y utilidades
│   └── app.routes.ts  # Configuración de rutas
├── assets/
│   └── productos/     # Fotografías por categoría, producto y color
└── global.scss        # Estilos compartidos
```

El servicio `TiendaDemo` centraliza la reserva activa, el historial de pedidos y el cálculo de disponibilidad. Utiliza señales y valores calculados de Angular para mantener sincronizada la información entre las pantallas.

## Recorrido sugerido para evaluación

1. Ingresar a Inicio y seleccionar **Ver prendas**.
2. Buscar un producto o aplicar un filtro por categoría. En la categoría Todo, utilizar **Ver más productos** para comprobar la carga progresiva.
3. Abrir **Falda short** para probar el carrusel y la selección de diferentes colores.
4. Seleccionar una talla disponible y una cantidad. Pulsar **Reservar producto** y comprobar la notificación (Toast).
5. Ingresar a **Mis pedidos**, modificar las cantidades y comprobar los subtotales y el total.
6. Recargar la aplicación y verificar que la reserva se conserve.
7. Seleccionar **Continuar a transferencia**, adjuntar una imagen o PDF de prueba y pulsar **Enviar Comprobante**.
8. Comprobar que se genere un pedido con estado **Comprobante en revisión** y que el resumen incluya las cantidades y los precios correspondientes.
9. Volver a Mis pedidos, consultar el historial y realizar una nueva reserva sin perder el pedido anterior.
10. Comprobar que el stock disponible considere las unidades de la reserva activa y de los pedidos anteriores.

## Consideraciones de desarrollo y problemas resueltos

| Dificultad | Solución aplicada |
| --- | --- |
| Mostrar el catálogo sin cargar todos los productos simultáneamente. | Se implementó una visualización progresiva de cuatro productos por página y carga diferida de imágenes mediante `ion-img`. |
| Gestionar diferentes fotografías, colores, tallas y cantidades de stock para un mismo producto. | Se definieron interfaces de productos, variantes y tallas, y se organizaron las imágenes por categoría, producto y color. |
| Actualizar las fotografías al cambiar el color seleccionado. | Se creó un componente reutilizable con Swiper que actualiza las imágenes y reinicia el carrusel al cambiar su contenido. |
| Informar al usuario cuando agrega una prenda sin interrumpir la navegación. | Se incorporó `ion-toast` para mostrar retroalimentación temporal en la ficha del producto. |
| Evitar reservas superiores al stock disponible. | Se centralizó el cálculo de disponibilidad considerando las cantidades de la reserva activa y las comprometidas en pedidos anteriores. |
| Mantener la reserva y los pedidos al recargar la aplicación. | Se incorporó persistencia local mediante LocalStorage, serializando la información en formato JSON. |
| Permitir nuevas reservas después de enviar un comprobante. | Se separó la reserva activa del historial de pedidos. Al crear un pedido, se conserva una copia de sus productos y totales y se libera la reserva activa. |
| Evitar que un comprobante seleccionado quede asociado a una reserva cuyo total cambió. | Se limpia el formulario de transferencia cuando se modifican cantidades, se eliminan productos o se cambia de pestaña. |
| Evitar mostrar el formulario de transferencia con una reserva vacía. | Se reorganizaron las condiciones de la pantalla Mis pedidos, separando el historial, el estado vacío y la reserva activa. |
| Habilitar la navegación desde el menú lateral. | Se asociaron las opciones a sus rutas y se utilizó MenuController para cerrar el menú antes de navegar. |

## Alcance y limitaciones de esta versión

- El catálogo y el inventario utilizan datos de ejemplo locales. No existe sincronización con un inventario real ni una API REST implementada.
- La selección del comprobante simula su envío: se conserva únicamente el nombre del archivo, no su contenido. No se realiza una transferencia bancaria real ni una carga a un servidor.
- Los pedidos se crean en estado `en_revision`. El modelo contempla los estados `confirmado` y `rechazado`, pero la gestión administrativa y la verificación efectiva del abono quedan pendientes.
- La persistencia se realiza en el almacenamiento local del navegador o WebView. No existe sincronización entre dispositivos ni autenticación de usuarios.
- La persistencia local permite recuperar los datos de la reserva, pero no constituye una implementación completa de funcionamiento offline ni garantiza la disponibilidad de la aplicación sin conexión.
- La pantalla de perfil y la integración con servicios externos se abordarán en etapas posteriores.

## Repositorio

https://github.com/paucampos/tamsaBoutiqueApp/tree/Trabajo4PaulaCampos
