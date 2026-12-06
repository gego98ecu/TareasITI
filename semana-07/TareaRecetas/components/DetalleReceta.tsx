import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";

import { Receta } from "../data/recetas";
import s from "../styles/DetalleStyles";

export default function DetalleReceta({ receta }: { receta: Receta }) {
  return (
    <ScrollView style={s.pantalla} contentContainerStyle={s.contenido}>
      <Image source={receta.imagen} style={s.foto} resizeMode="cover" />

      <View style={s.tarjeta}>
        <Text style={s.titulo}>{receta.nombre}</Text>
        <Text style={s.descripcion}>{receta.descripcion}</Text>

        <View style={s.separador} />

        {/* Ingredientes */}

        <Text style={s.seccion}>INGREDIENTES</Text>
        {receta.ingredientes.map((ingrediente) => (
          <View key={ingrediente} style={s.fila}>
            <View style={s.vineta} />
            <Text style={s.texto}>{ingrediente}</Text>
          </View>
        ))}

        <View style={s.separador} />

        {/* Preparación */}

        <Text style={s.seccion}>PREPARACIÓN</Text>
        {receta.preparacion.map((paso, i) => (
          <View key={paso} style={s.fila}>
            <Text style={s.numero}>{i + 1}</Text>
            <Text style={s.texto}>{paso}</Text>
          </View>
        ))}

        {/* Volver al inicio */}

        <Pressable
          style={({ pressed }) => [s.boton, pressed && s.botonPresionado]}
          onPress={() => router.back()}
        >
          <Text style={s.textoBoton}>Volver a Recetas</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
