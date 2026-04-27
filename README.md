# Polymarket Live Keep-Alive

Extension de Chrome que mantiene el feed en vivo de Polymarket siempre activo, evitando que el navegador congele el tab y pierda actualizaciones de precios.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-yellow)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-blue)
![Manifest](https://img.shields.io/badge/Manifest-v3-green)

## El problema que resuelve

Chrome reduce la actividad de tabs inactivos para ahorrar recursos. En Polymarket esto causa que el feed de precios en vivo se congele, haciendo que los precios que ves no sean los reales.

## Como funciona

- Monitorea cambios de precio cada 5 segundos
- Si el feed no cambia en 60 segundos → recarga automatica
- Previene el throttling de Chrome con un AudioContext silencioso
- Muestra un indicador visual 🟢/🔴 en la esquina de la pantalla

## Instalacion

1. Clona o descarga este repositorio
2. Abre Chrome y ve a `chrome://extensions/`
3. Activa **Modo desarrollador** (esquina superior derecha)
4. Click en **Cargar descomprimida**
5. Selecciona la carpeta del proyecto

## Uso

Una vez instalada, la extension se activa automaticamente en cualquier pagina de `polymarket.com`. El indicador en la esquina inferior derecha muestra:

- 🟢 **Verde** — Feed activo, precios actualizandose
- 🔴 **Rojo** — Feed congelado, recargando automaticamente

## Archivos

```
polymarket-extension/
├── manifest.json    # Configuracion de la extension (Manifest v3)
├── content.js       # Script principal inyectado en Polymarket
└── popup.html       # Interfaz del popup de la extension
```

## Autor

Bastian — Python Developer
Vina del Mar, Chile
