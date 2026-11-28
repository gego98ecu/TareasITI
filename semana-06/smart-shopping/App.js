import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

// Porcentaje del IVA (15%)
const IVA = 0.15;

// Paleta de colores "Fluorescence"
const COLORES = {
  cian: "#00B9E5",
  amarillo: "#E3E82B",
  naranja: "#FFAB4D",
  error: "#E53935",
  fondo: "#F4F6FA",
  blanco: "#FFFFFF",
  texto: "#15132B",
  gris: "#6B7280",
  borde: "#E5E7EB",
};

export default function App() {
  // Estados de la información del producto
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [cantidad, setCantidad] = useState(1);

  // VALIDACIÓN DEL PRECIO
  // Se acepta punto o coma como decimal (ej: 25.50 o 25,50)
  const precioTexto = precio.replace(",", ".");

  // El precio es válido si tiene solo números (máximo 2 decimales) y es mayor a cero
  const precioValido = /^[0-9]+(\.[0-9]{1,2})?$/.test(precioTexto) && Number(precioTexto) > 0;

  // Mensaje de error: solo se muestra si el usuario escribió algo incorrecto
  let mensajeError = "";
  if (precio !== "" && !precioValido) {
    mensajeError = "Ingrese un precio numérico mayor a cero (ej: 25.50).";
  }

  // CÁLCULOS
  // Se calculan de nuevo cada vez que cambia el precio o la cantidad,
  // por eso se actualizan automáticamente.
  // Si el precio no es válido se usa 0 (así nunca sale NaN, Infinity ni negativos)
  const precioUnitario = precioValido ? Number(precioTexto) : 0;
  const subtotal = precioUnitario * cantidad;
  const valorIva = subtotal * IVA;
  const total = subtotal + valorIva;

  // EVENTOS

  // Suma una unidad a la cantidad
  const aumentar = () => {
    setCantidad(cantidad + 1);
  };

  // Resta una unidad (la cantidad nunca baja de 1)
  const disminuir = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  // Limpia los campos y deja la cantidad en 1
  const nuevaCompra = () => {
    setNombre("");
    setPrecio("");
    setCantidad(1);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        {/* ScrollView permite bajar en pantallas pequeñas */}
        <ScrollView contentContainerStyle={styles.contenido}>
          {/* ENCABEZADO */}
          <View style={styles.encabezado}>
            <Ionicons name="cart" size={40} color={COLORES.cian} />
            <View>
              <Text style={styles.titulo}>Smart Shopping</Text>
              <Text style={styles.subtitulo}>Calcula tu compra con IVA</Text>
            </View>
          </View>

          {/* TARJETA: PRODUCTO */}
          <View style={[styles.tarjeta, { borderLeftColor: COLORES.cian }]}>
            <Text style={styles.tituloTarjeta}>
              <Ionicons name="bag-handle-outline" size={18} /> Producto
            </Text>

            <Text style={styles.etiqueta}>Nombre del producto</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Audífonos"
              placeholderTextColor={COLORES.gris}
              value={nombre}
              onChangeText={setNombre}
            />

            <Text style={styles.etiqueta}>Precio unitario ($)</Text>
            <TextInput
              style={[styles.input, mensajeError !== "" && styles.inputError]}
              placeholder="0.00"
              placeholderTextColor={COLORES.gris}
              keyboardType="decimal-pad"
              maxLength={10}
              value={precio}
              onChangeText={setPrecio}
            />

            {/* MENSAJE DE VALIDACIÓN */}
            {mensajeError !== "" && (
              <Text style={styles.textoError}>
                <Ionicons name="alert-circle" size={14} /> {mensajeError}
              </Text>
            )}
          </View>

          {/* TARJETA: CANTIDAD */}
          <View style={[styles.tarjeta, { borderLeftColor: COLORES.amarillo }]}>
            <Text style={styles.tituloTarjeta}>
              <Ionicons name="cube-outline" size={18} /> Cantidad
            </Text>

            {/* Botones y cantidad en forma horizontal */}
            <View style={styles.fila}>
              <TouchableOpacity style={[styles.botonCantidad, { backgroundColor: COLORES.cian }]} onPress={disminuir}>
                <Ionicons name="remove" size={28} color={COLORES.texto} />
              </TouchableOpacity>

              <Text style={styles.cantidad}>{cantidad}</Text>

              <TouchableOpacity style={[styles.botonCantidad, { backgroundColor: COLORES.naranja }]} onPress={aumentar}>
                <Ionicons name="add" size={28} color={COLORES.texto} />
              </TouchableOpacity>
            </View>
          </View>

          {/* TARJETA: IMPUESTOS */}
          <View style={[styles.tarjeta, { borderLeftColor: COLORES.naranja }]}>
            <Text style={styles.tituloTarjeta}>
              <Ionicons name="receipt-outline" size={18} /> Impuestos
            </Text>

            <View style={styles.filaResumen}>
              <Text style={styles.textoResumen}>Subtotal</Text>
              <Text style={styles.valorResumen}>${subtotal.toFixed(2)}</Text>
            </View>

            <View style={styles.filaResumen}>
              <Text style={styles.textoResumen}>IVA (15%)</Text>
              <Text style={styles.valorResumen}>${valorIva.toFixed(2)}</Text>
            </View>
          </View>

          {/* SECCIÓN DEL TOTAL */}
          <View style={styles.total}>
            <Text style={styles.textoTotal}>TOTAL A PAGAR</Text>
            <Text style={styles.valorTotal}>${total.toFixed(2)}</Text>
          </View>

          {/* BOTÓN NUEVA COMPRA */}
          <TouchableOpacity style={styles.botonNuevaCompra} onPress={nuevaCompra}>
            <Ionicons name="refresh" size={22} color={COLORES.texto} />
            <Text style={styles.textoBoton}>Nueva compra</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    padding: 20,
  },

  // ENCABEZADO
  encabezado: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORES.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORES.gris,
  },

  // TARJETAS
  tarjeta: {
    backgroundColor: COLORES.blanco,
    borderRadius: 16,
    borderLeftWidth: 6,
    padding: 16,
    marginBottom: 16,
    // Sombra en iOS
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    // Sombra en Android
    elevation: 3,
  },
  tituloTarjeta: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORES.texto,
    marginBottom: 12,
  },

  // CAMPOS DE TEXTO
  etiqueta: {
    fontSize: 14,
    color: COLORES.gris,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  inputError: {
    borderColor: COLORES.error,
  },
  textoError: {
    color: COLORES.error,
    fontSize: 14,
  },

  // CANTIDAD
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  botonCantidad: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  cantidad: {
    fontSize: 40,
    fontWeight: "bold",
    color: COLORES.texto,
  },

  // RESUMEN
  filaResumen: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  textoResumen: {
    fontSize: 16,
    color: COLORES.gris,
  },
  valorResumen: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORES.texto,
  },

  // TOTAL
  total: {
    backgroundColor: COLORES.cian,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    elevation: 3,
  },
  textoTotal: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORES.texto,
  },
  valorTotal: {
    fontSize: 40,
    fontWeight: "bold",
    color: COLORES.texto,
  },

  // BOTÓN NUEVA COMPRA
  botonNuevaCompra: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORES.naranja,
    borderRadius: 16,
    padding: 16,
  },
  textoBoton: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORES.texto,
  },
});
