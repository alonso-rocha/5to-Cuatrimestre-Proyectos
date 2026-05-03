export const projectInfo = {
  appName: "LíneaX App",
  projectName: "Carrito Seguidor de Línea con ESP32",
  teamName: "LíneaX Robotics",
  studentName: "Alonso Rocha Rutiaga",
  group: "5° A TI",
  teacher: "Ing. Ana Laura Lara Chairez",
  subject: "Desarrollo de Aplicaciones Móviles",
  deliveryDate: "Viernes 24 de Abril",
};

export const components = [
  {
    name: "ESP32",
    function:
      "Microcontrolador principal encargado de leer sensores y controlar los motores.",
    icon: "hardware-chip",
  },
  {
    name: "3 sensores de línea",
    function:
      "Detectan la línea negra o blanca para saber si el carrito debe avanzar, girar o corregir trayectoria.",
    icon: "radio-button-on",
  },
  {
    name: "4 motores DC",
    function:
      "Permiten el movimiento del carrito hacia adelante y ayudan en los giros.",
    icon: "settings",
  },
  {
    name: "Puentes H",
    function:
      "Controlan la dirección y velocidad de los motores mediante señales del ESP32.",
    icon: "git-network",
  },
  {
    name: "Chasis",
    function:
      "Estructura física donde se montan los motores, sensores, cables y controlador.",
    icon: "cube",
  },
  {
    name: "Batería",
    function:
      "Fuente de energía para alimentar el circuito y los motores del carrito.",
    icon: "battery-charging",
  },
  {
    name: "Ruedas",
    function:
      "Permiten el desplazamiento físico del carrito sobre la pista.",
    icon: "ellipse",
  },
  {
    name: "Cables jumper",
    function:
      "Conectan sensores, ESP32, puentes H y demás componentes electrónicos.",
    icon: "flash",
  },
];

export const steps = [
  "Los sensores izquierdo, central y derecho leen la superficie de la pista.",
  "El ESP32 interpreta las lecturas para saber si el carrito está centrado o desviado.",
  "Si el sensor central detecta la línea, el carrito avanza.",
  "Si un sensor lateral detecta la línea, el carrito corrige girando hacia el lado necesario.",
  "Si pierde la línea, ejecuta una lógica de búsqueda usando la última dirección conocida.",
  "Los puentes H reciben las señales del ESP32 y controlan los 4 motores.",
];

export const conclusions = [
  "Se reforzó el uso de React Native y Expo para crear aplicaciones móviles funcionales.",
  "Se comprendió mejor cómo presentar información técnica de forma visual y ordenada.",
  "El proyecto permitió relacionar la programación móvil con un prototipo físico real.",
  "Una dificultad importante fue explicar claramente la lógica del carrito y organizarla en pantallas.",
  "Como mejora futura, la app podría mostrar datos reales del carrito mediante Bluetooth o Wi-Fi.",
];