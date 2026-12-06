import { StyleSheet } from "react-native";

export default StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#FFF7ED",
  },

  contenido: {
    paddingBottom: 40,
  },

  // Foto grande

  foto: {
    width: "100%",
    height: 280,
  },

  // Contenido

  tarjeta: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: -30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FED7AA",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#9A3412",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  descripcion: {
    fontSize: 15,
    color: "#78716C",
    textAlign: "center",
    marginTop: 6,
  },

  separador: {
    height: 1,
    backgroundColor: "#FED7AA",
    marginVertical: 18,
  },

  // Secciones

  seccion: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#EA580C",
    letterSpacing: 1,
    marginBottom: 12,
  },

  fila: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  vineta: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EA580C",
    marginRight: 12,
  },

  numero: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#EA580C",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 28,
    marginRight: 12,
    overflow: "hidden",
  },

  texto: {
    flex: 1,
    fontSize: 16,
    color: "#44403C",
  },

  // Botón volver

  boton: {
    backgroundColor: "#EA580C",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 20,
  },

  botonPresionado: {
    backgroundColor: "#C2410C",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
