# Análisis Interactivo de Recaudaciones - SENAE 2025

Este proyecto es una experiencia visual, dinámica y narrada (Storytelling con Datos) sobre el comportamiento de las recaudaciones tributarias del Servicio Nacional de Aduana del Ecuador (SENAE) durante el año 2025. 

El objetivo es analizar la descentralización logística, la fluctuación de los ingresos y la brecha de liquidez entre métodos de pago utilizando herramientas avanzadas de visualización.

## 🚀 Instalación y Ejecución
Este proyecto no requiere instalación de dependencias locales complejas. Para visualizarlo:

1. Extraer el archivo `.zip`.
2. Abrir el archivo `index.html` en cualquier navegador web moderno (Google Chrome, Firefox, Edge, Safari).
3. Asegurarse de contar con conexión a Internet para que los iFrames y las librerías CDN carguen correctamente.

**URL Pública (Despliegue):** https://jillder.github.io/senae-dashboard-2025/

## 📂 Estructura del Proyecto
El repositorio sigue la plantilla de la **Categoría C** del Trabajo Autónomo N° 2:

/
├── index.html          # Página principal con la estructura narrativa (scroll vertical)
├── README.md           # Documentación del proyecto
├── assets/
│   ├── css/
│   │   └── styles.css  # Hoja de estilos principal
│   ├── js/
│   │   └── main.js     # Lógica de animación GSAP y cambio de visualizaciones
│   └── embeds/         # Archivos .txt con los códigos iFrame originales de cada hallazgo
└── data/
    ├── agrupaciones.py # Script de Python/Pandas para el procesamiento de los datos
    └── groups/         # Datasets .csv limpios exportados a las nubes de visualización

## 🛠 Herramientas y Librerías Utilizadas
* **Procesamiento de Datos:** Python (Pandas).
* **Maquetación Web:** HTML5, CSS3, JavaScript.
* **Animaciones y Scroll:** [GSAP (GreenSock)](https://greensock.com/gsap/) y su plugin `ScrollTrigger` para la aparición narrativa progresiva.
* **Visualización de Datos en la Nube:**
  * [Flourish Studio](https://flourish.studio/): Utilizado para el *Bar Chart Race* animado.
  * [Datawrapper](https://www.datawrapper.de/): Utilizado para mapas coropléticos, gráficos de donas interactivos y gráficos multivariables (burbujas anidadas).

## 👥 Créditos
* **Universidad:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
* **Facultad:** Ciencias de la Vida y Tecnologías | Carrera de Ingeniería de Software
* **Asignatura:** IS-604 Visualización de Datos (Periodo 2026-1)
* **Docente:** Ing. Anthony Christopher Legarda Albiño, Mg.
* **Integrantes (Grupo 3):**
  * Naomi Carolina Delgado Anchundia
  * Juan Manuel Murillo Lozano
  * Jordan Alexis Meza Guerrero
