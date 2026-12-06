import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";

import { Receta } from "../data/recetas";
import s from "../styles/InicioStyles";

export default function TarjetaReceta({ receta }: { receta: Receta }) {
  return (
    <View style={s.tarjeta}>
      <Image source={receta.imagen} style={s.foto} resizeMode="cover" />

      <View style={s.cuerpo}>
        <Text style={s.nombre}>{receta.nombre}</Text>
        <Text style={s.descripcion}>{receta.descripcion}</Text>

        {/* Navegar al detalle */}

        <Pressable
          style={({ pressed }) => [s.boton, pressed && s.botonPresionado]}
          onPress={() => router.push(receta.ruta)}
        >
          <Text style={s.textoBoton}>Ver Receta</Text>
        </Pressable>
      </View>
    </View>
  );
}
