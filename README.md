# NASA Explorer

Una plataforma interactiva de exploración espacial que consume datos en tiempo real de las APIs oficiales de la NASA, diseñada para transformar datos astronómicos complejos en visualizaciones comprensibles y atractivas.

---

## Tecnologías Utilizadas

| Categoría             | Herramientas                            |
|                       |                                         |
| **Frontend**          | React 18, Tailwind CSS                  |
| **Visualización**     | Recharts (Radar, Barras), Framer Motion |
| **Estado y Datos**    | Custom Hooks, Fetch API                 |
| **Testing**           | Vitest, React Testing Library, JSDOM    |
| **Herramientas**      | Vite, ESLint                            |

---

## Enfoque de Desarrollo

Para este proyecto, se adoptó una **separación de responsabilidades** estricta para garantizar una experiencia de usuario fluida y un código mantenible.

### Arquitectura de Hooks Personalizados
En lugar de saturar los componentes con lógica, se extrajo toda la comunicación con las APIs en Custom Hooks (`useAsteroids`, `useEarthImages`). Esto permite que los componentes se centren exclusivamente en la **capa de presentación**.

### Diseño de Interfaz
Se optó por un **Modo Oscuro (Dark Mode)** inmersivo acorde a la temática espacial. La integración de **Recharts** permite transformar datos numéricos áridos (diámetros y velocidades de asteroides) en gráficos intuitivos a simple vista.

### Estrategia de Testing "Mock-First"
Dadas las restricciones de la API y la variabilidad de los datos, el desarrollo se centró en la creación de entornos controlados (**Mocks**). Esto garantiza:
* Pruebas rápidas y deterministas.
* Independencia de la conexión a internet.
* Protección contra la **restricción de peticiones** (rate limiting).

### Gestión de Estados Críticos
* **Carga (Loading):** Implementación de *loaders* temáticos para suavizar la transición de datos.
* **Éxito (Success):** Renderizado optimizado y galerías interactivas.
* **Error:** Pantallas de respuesta robustas (ej. estado "Fuera de Rango" en búsquedas por fecha).

---

## Desafíos Técnicos y Aprendizajes

| Desafío Técnico | Solución Implementada | Lección Clave |
| :--- | :--- | :--- |
| **Incompatibilidad de Recharts con JSDOM** | Creación de un *Global Mock* en `setupTests.jsx` para simular el `ResponsiveContainer`. | Librerías que dependen de medidas del navegador necesitan ser "engañadas" en entornos de prueba. |
| **Errores de Sintaxis en Configuración** | Migración de archivos `.js` a `.jsx` para permitir fragmentos de UI en los mocks. | Vite requiere extensiones explícitas (`.jsx`) para procesar archivos con sintaxis de React. |

### Resumen de Decisiones Críticas
* **Mocks sobre Llamadas Reales:** Evitamos el agotamiento de la API Key y garantizamos el funcionamiento *offline*.
* **Modularización de Mocks:** Centralizar la configuración en `setupTests.jsx` mantiene los archivos `.test.jsx` limpios y enfocados.

---

## Problemas Conocidos y Consideraciones

* **Diseño Responsivo (<320px):** Algunos gráficos pueden presentar desbordamientos menores en dispositivos extremadamente pequeños.
* **Restricción de Peticiones:** Realizar múltiples peticiones rápidas (especialmente en la sección *Earth*) puede causar bloqueos temporales por parte de la NASA.
* **Advertencias de Consola:** Pueden aparecer avisos de `width: 0` en Recharts si el contenedor padre no se ha renderizado completamente.

---

## Futuras Actualizaciones
- [ ] **Datos Lunares:** Integración con la API de Artemis para visualizar fases lunares.
- [ ] **Exportación de Datos:** Botón para descargar listas de asteroides en formato JSON.

---

## Configuración y Ejecución

### Requisitos Previos
* Node.js (v18.0 o superior)
* npm o yarn

### Pasos a seguir:

1. **Clonar el Repositorio**
   
   git clone [https://github.com/tu-usuario/nasa-explorer.git](https://github.com/tu-usuario/nasa-explorer.git)
   cd nasa-explorer

2. **Instalar Dependencias**
Instala todas las librerías necesarias (React, Tailwind, Recharts, Vitest, etc.):

    npm install

3. **Lanzar en Modo Desarrollo**
Inicia el servidor local para ver la aplicación en tiempo real:

    npm run dev
    La aplicación estará disponible en http://localhost:5173.

---

## Galería del Proyecto
Muestra de las diferentes interfaces y herramientas desarrolladas:

* **Panel Principal (Home)**
Vista inicial, con seccion de APOD.

    /src/assets/screenshots/home.png

* **Radar de Asteroides**
Visualización interactiva de objetos cercanos a la Tierra. Incluye gráficos de radar para comparar diámetros y velocidades.

    /src/assets/screenshots/asteroids.png

* **Imgenes de la Tierra**
Galería de imágenes satelitales de la Tierra tomadas por el satélite DSCOVR desde el punto de Lagrange L1.

    /src/assets/screenshots/earth.png

---

## Autor

**Horta Olguin Alejandro Emmanuel**

    [LinkedIn] (https://www.linkedin.com/in/alejandro-horta-olguin)
    
    [Portfolio] (https://alehorta.github.io/Portafolio)
    
    [Email] (alex_eho@outlook.com)
