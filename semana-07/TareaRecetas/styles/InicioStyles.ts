import { StyleSheet } from "react-native";

export default StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#FFF7ED",
  },

  contenido: {
    padding: 20,
    paddingBottom: 40,
  },

  // Encabezado

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#9A3412",
    textAlign: "center",
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 15,
    color: "#78716C",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 24,
  },

  // Tarjeta

  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#FED7AA",
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },

  foto: {
    width: "100%",
    height: 190,
  },

  cuerpo: {
    padding: 16,
  },

  nombre: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#1C1917",
  },

  descripcion: {
    fontSize: 14,
    color: "#78716C",
    marginTop: 4,
    marginBottom: 14,
  },

  // Botón

  boton: {
    backgroundColor: "#EA580C",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },

  botonPresionado: {
    backgroundColor: "#C2410C",
    transform: [{ scale: 0.98 }],
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
