import { ScrollView, Text } from "react-native";

import TarjetaReceta from "../components/TarjetaReceta";
import { recetas } from "../data/recetas";
import s from "../styles/InicioStyles";

export default function Inicio() {
  return (
    <ScrollView style={s.pantalla} contentContainerStyle={s.contenido}>
      {/* Encabezado */}

      <Text style={s.titulo}>RECETAS</Text>
      <Text style={s.subtitulo}>Elige un plato y descubre cómo prepararlo</Text>

      {/* Lista de recetas */}

      {recetas.map((receta) => (
        <TarjetaReceta key={receta.id} receta={receta} />
      ))}
    </ScrollView>
  );
}
