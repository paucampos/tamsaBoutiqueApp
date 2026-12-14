# TamSa Boutique

TamSa Boutique es una aplicación móvil de vestuario y accesorios. Su objetivo es facilitar la consulta del catálogo, la reserva de prendas y el seguimiento de pedidos mediante un flujo de transferencia bancaria con verificación manual.

Esta entrega corresponde a la Unidad 4, Parte B, del Taller de Dispositivos Móviles y completa las funcionalidades desarrolladas durante las unidades anteriores. Se incorpora la gestión de perfiles, la administración de pedidos, el almacenamiento y visualización de comprobantes, la confirmación y rechazo de reservas y la compilación de la aplicación para dispositivos Android.

**Rama de entrega:** [Trabajo4PaulaCampos-B](https://github.com/paucampos/tamsaBoutiqueApp/tree/Trabajo4PaulaCampos-B).

## Tecnologías

- Ionic Angular **9.0.11** Angular **22.2.5** y Capacitor **8.6.2**.
- TypeScript y señales de Angular para la gestión del estado.
- Swiper para el carrusel de imágenes.
- LocalStorage para la persistencia de reservas y pedidos.
- IndexedDB para el almacenamiento de archivos de comprobantes.
- PDF.js (pdfjs-dist 6.5.438) para la visualización de documentos PDF.
- Android Studio y Gradle para la compilación de la aplicación Android.

## Requisitos

### Ejecución en navegador

- Tener instalado [Node.js 22 LTS](https://nodejs.org/dist/v22.23.5/node-v22.23.5-x64.msi) (22.12 o superior dentro de esa versión) o Node.js 24 LTS, con npm.
- [Git](https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.1/Git-2.56.1-64-bit.exe) es necesario para clonar por terminal. También se puede descargar el código como ZIP desde la rama de entrega.
- Un navegador moderno.

### Compilación y ejecución en Android

- [Android Studio](https://developer.android.com/studio).
- Android SDK y herramientas de compilación requeridas por el proyecto.
- JDK 21.
- Un emulador Android o dispositivo físico compatible.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone --branch Trabajo4PaulaCampos-B https://github.com/paucampos/tamsaBoutiqueApp.git
cd tamsaBoutiqueApp
```

### 2. Instalar las dependencias

```bash
npm ci
```

Este comando instala las dependencias utilizando las versiones registradas en `package-lock.json`.

### 3. Ejecutar en navegador

```bash
npm start
```

Este comando ejecuta `ionic serve`.

Abrir la dirección indicada en la terminal, generalmente <http://localhost:8100>.

### 4. Compilar la aplicación

```bash
npm run build
```

Este comando ejecuta `ionic build`. Los archivos compilados se generan en `www/`, directorio configurado en Capacitor.

### 5. Ejecutar en Android

El proyecto incluye la plataforma Android configurada mediante Capacitor.

Después de instalar las dependencias y compilar la aplicación, ejecutar:

```bash
npx cap sync android
npx cap open android
```

Android Studio abrirá el proyecto nativo. Una vez finalizada la sincronización de Gradle, seleccionar un emulador o dispositivo físico y ejecutar la aplicación mediante la opción Run.

Si se modifica el código Angular o Ionic, se debe volver a compilar y sincronizar:

```bash
npm run build
npx cap sync android
```

No es necesario volver a agregar la plataforma Android.

## APK de la aplicación

Los archivos APK se encuentran disponibles en el directorio `APK/` del repositorio.

| Archivo | Descripción |
| --- | --- |
| `tamsa-debug.apk` | Versión firmada automáticamente con la clave de depuración de Android. Permite instalar y evaluar la aplicación. |
| `tamsa-release-unsigned.apk` | Versión release sin firma digital, generada para cumplir con el requisito de entrega de la evaluación. |

### Instalación del APK

Para evaluar la aplicación sin instalar las herramientas de desarrollo:

1. Descargar `tamsa-debug.apk` desde el directorio `APK/`.
2. Transferir el archivo a un dispositivo Android compatible.
3. Abrir el archivo y autorizar la instalación desde esa fuente, si el sistema lo solicita.
4. Instalar y ejecutar TamSa Boutique.

También se puede instalar en un emulador Android arrastrando el archivo APK sobre su ventana.

El APK release sin firmar no puede instalarse directamente, debido a que Android requiere una firma digital válida. Por este motivo, se incluyen ambas variantes.

### Generación de los APK

Desde Android Studio, seleccionar la variante correspondiente mediante Build Variants y utilizar la opción de generación de APK.

También es posible utilizar Gradle desde el directorio `android/`.

En Windows:

```powershell
.\gradlew.bat assembleDebug
.\gradlew.bat assembleRelease
```

En macOS o Linux:

```bash
./gradlew assembleDebug
./gradlew assembleRelease
```

Para ejecutar estos comandos, Gradle debe utilizar un JDK compatible con Java 21.

Los archivos generados se encuentran en:

```text
android/app/build/outputs/apk/debug/app-debug.apk
android/app/build/outputs/apk/release/app-release-unsigned.apk
```

## Pantallas y navegación

| Pantalla | Ruta | Funcionalidades |
| --- | --- | --- |
| Inicio | `/inicio` | Productos destacados, acceso al catálogo y menú lateral adaptado al perfil activo. |
| Catálogo | `/catalogo` | Búsqueda por nombre, filtros por categoría, carga progresiva de productos e imágenes con carga diferida. |
| Detalle de producto | `/catalogo/:id` | Carrusel de imágenes, selección de color y talla, consulta de stock, selección de cantidad y reserva de productos para clientes. |
| Mis pedidos | `/mis-pedidos` | Reserva activa, modificación de cantidades, eliminación de productos, cálculo de totales, selección de comprobante e historial de pedidos. |
| Confirmación | `/confirmacion?id=...` | Consulta del estado y resumen del pedido, instrucciones de retiro y motivo del rechazo, cuando corresponda. |
| Perfil | `/perfil` | Visualización de datos del perfil y selección entre cliente y administrador para efectos de demostración. |
| Administración | `/administracion` | Consulta y filtrado de pedidos, visualización de comprobantes, confirmación y rechazo de pedidos. |

## Perfiles de usuario

La aplicación incorpora dos perfiles de demostración que pueden seleccionarse desde la pantalla Mi perfil.

No se requiere ingresar credenciales, debido a que el cambio de perfil tiene como finalidad facilitar la evaluación de las funcionalidades de ambos roles.

| Funcionalidad | Cliente | Administrador |
| --- | --- | --- |
| Consultar catálogo | Sí | Sí |
| Consultar productos y stock | Sí | Sí |
| Reservar productos | Sí | No |
| Modificar reserva activa | Sí | No |
| Adjuntar comprobantes | Sí | No |
| Consultar historial de pedidos propios | Sí | No |
| Acceder a la administración de pedidos | No | Sí |
| Visualizar comprobantes de clientes | No | Sí |
| Confirmar o rechazar pedidos | No | Sí |

La navegación se adapta al perfil seleccionado. Se incorporan restricciones de acceso mediante guards de Angular y validaciones en los servicios que gestionan las operaciones.

Estas restricciones corresponden a una simulación local de roles y no sustituyen un sistema de autenticación y autorización implementado en un servidor.

## Flujo de reserva y confirmación de pedidos

1. El cliente consulta el catálogo y selecciona un producto, color, talla y cantidad.
2. El producto se incorpora a la reserva activa, considerando el stock disponible.
3. El cliente consulta su reserva y continúa al formulario de transferencia.
4. Se presentan los datos bancarios ficticios y el monto total del pedido.
5. El cliente adjunta un comprobante de transferencia en formato JPG, JPEG, PNG o PDF, con un tamaño máximo de 5 MB.
6. El archivo se almacena localmente en IndexedDB y se genera un pedido en estado `en_revision`.
7. El administrador consulta el pedido y visualiza el comprobante desde la pantalla de administración.
8. El administrador confirma o rechaza el pedido mediante una alerta de confirmación.
9. Si el pedido es rechazado, se debe ingresar un motivo y se liberan las unidades comprometidas.
10. El cliente puede consultar el estado actualizado del pedido desde su historial.

### Estados del pedido

| Estado | Descripción | Efecto sobre el stock |
| --- | --- | --- |
| `en_revision` | Comprobante recibido y pendiente de verificación manual. | Las unidades permanecen comprometidas. |
| `confirmado` | El administrador confirma la revisión del comprobante y del abono simulado. | Las unidades permanecen comprometidas. |
| `rechazado` | El administrador rechaza el pedido e indica el motivo. | Las unidades vuelven a estar disponibles. |

Los pedidos confirmados o rechazados no pueden procesarse nuevamente. También se registra la fecha de revisión y el identificador del administrador responsable.

## Componentes Ionic incorporados

### Unidad 4, Parte A

| Componente | Aplicación |
| --- | --- |
| `ion-toast` | Retroalimentación al agregar productos a la reserva, mediante mensajes temporales de éxito o error. |
| `ion-searchbar` | Búsqueda de productos por nombre, con un intervalo de espera de 300 ms antes de procesar la entrada. |
| `ion-segment` y `ion-segment-button` | Aplicación de filtros por categoría en el catálogo y separación entre reserva activa e historial de pedidos. |

El uso de estos componentes complementa los elementos de navegación y estructura incorporados en la Unidad 3. En particular, `ion-segment` e `ion-toast` constituyen dos incorporaciones de esta etapa.

### Unidad 4, Parte B

| Componente | Aplicación |
| --- | --- |
| `ion-select` y `ion-select-option` | Selección del perfil activo entre cliente y administrador. |
| `ion-alert` | Confirmación de eliminación de productos, aprobación de pedidos y rechazo con ingreso obligatorio de un motivo. |
| `ion-modal` | Visualización de comprobantes de transferencia sin abandonar la pantalla de administración. |
| `ion-accordion` y `ion-accordion-group` | Presentación compacta de pedidos, permitiendo expandir o contraer su información detallada. |

Adicionalmente, se reutilizan `ion-toast` para informar el resultado de las operaciones administrativas e `ion-segment` para filtrar los pedidos según su estado.

### Componentes reutilizables

- `HeaderComponent`: encabezado configurable con título, navegación hacia atrás, acceso al menú lateral y acceso a Mis pedidos.
- `CarruselImagenesComponent`: galería reutilizable basada en Swiper, que actualiza las fotografías según el color seleccionado y reinicia la posición del carrusel al cambiar las imágenes.
- `AcordeonComponent`: componente genérico que utiliza proyección de contenido mediante `ng-content`, separando el encabezado visible del contenido desplegable.
- `VisorPdfComponent`: componente que utiliza PDF.js para renderizar documentos PDF mediante canvas, con navegación entre páginas y liberación de recursos al cerrar el visor.

## Organización del código

```text
tamsaBoutiqueApp/
├── android/                 # Proyecto nativo Android
├── APK/                     # APK de entrega
├── src/
│   ├── app/
│   │   ├── components/      # Componentes reutilizables
│   │   ├── guards/          # Restricciones de acceso por rol
│   │   ├── interfaces/      # Modelos de datos
│   │   ├── pages/           # Pantallas de la aplicación
│   │   ├── services/        # Gestión de perfiles y comprobantes
│   │   ├── utils/           # Catálogo, TiendaDemo y utilidades
│   │   └── app.routes.ts    # Configuración de rutas
│   ├── assets/
│   │   └── productos/       # Fotografías de productos
│   └── global.scss          # Estilos compartidos
├── angular.json
├── capacitor.config.ts
├── ionic.config.json
├── package.json
├── package-lock.json
└── README.md
```

### Gestión del estado y persistencia

| Servicio | Responsabilidad |
| --- | --- |
| `TiendaDemo` | Centraliza el catálogo, la reserva activa, los pedidos, el cálculo de stock y las transiciones de estado. |
| `PerfilService` | Gestiona los perfiles de demostración, el rol activo y su persistencia local. |
| `ComprobanteService` | Valida, almacena, recupera y elimina archivos de comprobantes mediante IndexedDB. |

Se utilizan señales y valores calculados de Angular para mantener sincronizada la información entre las pantallas.

Los datos de reservas, pedidos y perfil activo se almacenan en LocalStorage en formato JSON. Los archivos de comprobantes se almacenan en IndexedDB como objetos Blob, evitando incorporar archivos binarios directamente en LocalStorage.

Cada pedido conserva el identificador de su comprobante, permitiendo recuperar el archivo cuando el administrador lo solicita.

## Consideraciones de conectividad y recursos

En continuidad con las situaciones de borde identificadas durante la Unidad 3, se incorporaron las siguientes medidas:

- Persistencia de la reserva activa para evitar la pérdida de información al cerrar o recargar la aplicación.
- Almacenamiento local de pedidos y comprobantes.
- Validación del formato y tamaño máximo de los comprobantes para controlar el uso de almacenamiento.
- Carga progresiva del catálogo, mostrando cuatro productos por página.
- Carga diferida de imágenes mediante el atributo `loading="lazy"`.
- Visualización de una sola página del PDF a la vez para reducir el consumo de memoria.
- Liberación de las URL temporales y recursos utilizados al visualizar comprobantes.
- Prevención de envíos simultáneos mediante el bloqueo de acciones mientras se almacena un comprobante.
- Inclusión local del worker de PDF.js, evitando depender de una CDN o conexión externa para visualizar documentos.

La versión Android incorpora los recursos de la aplicación dentro del APK, lo que permite utilizar las funcionalidades locales sin depender de un servidor remoto.

## Recorrido sugerido para evaluación

### Perfil cliente

1. Ingresar a Mi perfil y seleccionar Cliente.
2. Acceder al catálogo desde Inicio.
3. Buscar un producto o aplicar un filtro por categoría.
4. Utilizar Ver más productos para comprobar la carga progresiva.
5. Abrir Falda short para probar el carrusel y la selección de colores.
6. Seleccionar una talla disponible y una cantidad.
7. Pulsar Reservar producto y comprobar la notificación.
8. Ingresar a Mis pedidos, modificar las cantidades y verificar los totales.
9. Intentar eliminar un producto y comprobar la alerta de confirmación.
10. Cerrar o recargar la aplicación y verificar que la reserva se conserve.
11. Seleccionar Continuar a transferencia y adjuntar una imagen o PDF de prueba.
12. Enviar el comprobante y comprobar que el pedido quede en revisión.
13. Generar un segundo pedido para evaluar los flujos de confirmación y rechazo.

### Perfil administrador

1. Ingresar a Mi perfil y seleccionar Administrador.
2. Verificar que las opciones de reserva no estén disponibles.
3. Acceder a la pantalla de administración.
4. Comprobar los indicadores y filtros de pedidos.
5. Expandir un pedido mediante el acordeón.
6. Seleccionar Ver comprobante y comprobar la visualización de la imagen o PDF.
7. Confirmar el primer pedido.
8. Rechazar el segundo pedido indicando un motivo.
9. Verificar que se actualicen los estados, indicadores y filtros.
10. Comprobar que los pedidos revisados no puedan procesarse nuevamente.

### Verificación final

1. Cambiar nuevamente al perfil cliente.
2. Consultar el historial de pedidos.
3. Verificar el estado confirmado del primer pedido.
4. Consultar el motivo del rechazo del segundo pedido.
5. Comprobar que las unidades del pedido rechazado vuelvan a estar disponibles en el catálogo.
6. Cerrar y volver a abrir la aplicación para comprobar la persistencia de los cambios.

## Consideraciones de desarrollo y problemas resueltos

Durante el desarrollo se identificaron dificultades relacionadas con la gestión del estado, la navegación, la persistencia de datos y la compatibilidad entre el navegador y Android.

| Dificultad | Solución aplicada |
| --- | --- |
| Diferenciar las funcionalidades del cliente y del administrador. | Se implementó un servicio de perfiles mediante señales de Angular, adaptando la navegación e incorporando guards y validaciones por rol. |
| Evitar la eliminación accidental de productos. | Se incorporó `ion-alert` para solicitar confirmación antes de eliminar una línea de la reserva. |
| Almacenar el contenido de los comprobantes sin sobrecargar LocalStorage. | Se implementó IndexedDB para almacenar los archivos como objetos Blob y asociarlos a los pedidos mediante identificadores. |
| Evitar archivos incompatibles o excesivamente grandes. | Se incorporaron validaciones de tipo MIME, tamaño máximo de 5 MB y archivos vacíos. |
| Evitar la creación de pedidos cuando falla el almacenamiento del comprobante. | Se reorganizó el flujo para guardar primero el archivo y posteriormente crear el pedido, conservando la reserva ante errores. |
| Mantener la consistencia del stock después de revisar un pedido. | Se incorporaron transiciones de estado controladas. Los pedidos rechazados se excluyen automáticamente del cálculo de unidades comprometidas. |
| Evitar la revisión repetida de pedidos. | Se restringieron las transiciones a pedidos en estado `en_revision` y se registraron los datos de revisión. |
| Evitar la saturación visual de la pantalla de administración. | Se creó un componente acordeón reutilizable que muestra inicialmente un resumen y permite consultar el detalle cuando se requiere. |
| Visualizar comprobantes sin abandonar la pantalla de administración. | Se incorporó `ion-modal` y se generaron URL temporales a partir de los archivos recuperados de IndexedDB. |
| Advertencia de obsolescencia de `ion-img` en Ionic 9. | Se reemplazó el componente por el elemento HTML `img` con carga diferida, manteniendo la optimización de imágenes. |
| Incompatibilidad del visor PDF basado en iframe con Android WebView. | Se implementó un componente reutilizable mediante PDF.js y canvas, priorizando la visualización de documentos en Android. Sin embargo, la visualización de archivos PDF en el navegador presenta problemas de compatibilidad que quedan pendientes de resolución. |
| Incompatibilidad de una propiedad de configuración de PDF.js con la versión instalada. | Se eliminó la propiedad `isEvalSupported`, que no estaba disponible en la interfaz `DocumentInitParameters` de la versión utilizada. |
| Error de compilación de Gradle por incompatibilidad de Java (`invalid source release: 21`). | Se utilizó el entorno de compilación configurado en Android Studio, que permitió generar los APK con el JDK compatible requerido por Capacitor. |
| Diferencia entre un APK no firmado y un APK instalable. | Se generaron dos variantes: release sin firmar para cumplir el requisito de entrega y debug para permitir la instalación y evaluación. |

## Pruebas de ejecución

La aplicación fue ejecutada durante su desarrollo mediante Ionic CLI en navegador y posteriormente en un emulador Android mediante Android Studio.

Durante las pruebas en Android se identificó una incompatibilidad en la visualización de documentos PDF mediante iframe. Esta dificultad fue solucionada incorporando PDF.js, permitiendo visualizar los comprobantes dentro de la aplicación Android.

Si bien las funcionalidades principales se encuentran disponibles en ambas plataformas, la visualización de comprobantes PDF presenta actualmente problemas en la versión web. Se priorizó su funcionamiento en Android, debido a que corresponde a la plataforma objetivo de esta entrega.

Se generaron las variantes APK debug y release sin firmar como archivos de entrega.

## Alcance y limitaciones

- El catálogo y el inventario utilizan datos de ejemplo locales. No existe sincronización con un inventario real ni una API REST implementada.
- Los perfiles de cliente y administrador son de demostración. No existe autenticación mediante credenciales ni autorización respaldada por un servidor.
- Los datos bancarios son ficticios. No se deben realizar transferencias reales utilizando la información presentada.
- La confirmación del pago corresponde a una simulación de verificación manual. No existe integración con entidades bancarias ni validación automática de transferencias.
- Los comprobantes se almacenan localmente y no se transmiten a un servidor.
- Los pedidos, reservas y comprobantes se conservan dentro del almacenamiento del navegador o WebView utilizado. No existe sincronización entre dispositivos.
- La eliminación de los datos de la aplicación o su desinstalación puede provocar la pérdida de la información almacenada localmente.
- Los pedidos generados en versiones anteriores pueden no disponer del archivo original del comprobante.
- El funcionamiento sin conexión se limita a las funcionalidades y recursos locales de la aplicación.
- Las pruebas realizadas en un emulador no garantizan la compatibilidad con todos los modelos de dispositivos Android.
- La visualización de comprobantes en formato PDF se encuentra operativa en Android, pero presenta problemas de compatibilidad en la ejecución mediante navegador web. Para evaluar esta funcionalidad, se recomienda utilizar el APK debug proporcionado.

Estas limitaciones corresponden al alcance académico del proyecto. Una implementación productiva requeriría servicios backend, autenticación, autorización de operaciones, almacenamiento seguro de comprobantes, validación de pagos y sincronización de inventario.

## Repositorio

Código fuente y archivos APK:

https://github.com/paucampos/tamsaBoutiqueApp/tree/Trabajo4PaulaCampos-B
