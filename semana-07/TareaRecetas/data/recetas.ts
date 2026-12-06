import { ImageSourcePropType } from "react-native";

export type Receta = {
  id: string;
  nombre: string;
  ruta: "/encebollado" | "/lasana" | "/arroz";
  imagen: ImageSourcePropType;
  descripcion: string;
  ingredientes: string[];
  preparacion: string[];
};

// Encebollado

export const encebollado: Receta = {
  id: "encebollado",
  nombre: "Encebollado",
  ruta: "/encebollado",
  imagen: require("../assets/images/encebollado.jpg"),
  descripcion: "Sopa tradicional ecuatoriana de pescado",
  ingredientes: ["Atún", "Yuca", "Cebolla", "Tomate", "Comino", "Cilantro", "Chifles"],
  preparacion: [
    "Cocinar la yuca",
    "Preparar el refrito",
    "Agregar el atún",
    "Servir caliente",
  ],
};

// Lasaña

export const lasana: Receta = {
  id: "lasana",
  nombre: "Lasaña",
  ruta: "/lasana",
  imagen: require("../assets/images/lasana.jpg"),
  descripcion: "Capas de pasta, carne y queso gratinado",
  ingredientes: [
    "Láminas de lasaña",
    "Carne molida",
    "Salsa de tomate",
    "Cebolla",
    "Ajo",
    "Queso mozzarella",
    "Salsa bechamel",
  ],
  preparacion: [
    "Cocinar las láminas de pasta",
    "Preparar la carne con salsa de tomate",
    "Armar capas de pasta, carne y bechamel",
    "Cubrir con queso mozzarella",
    "Hornear 30 minutos a 180 °C",
  ],
};

// Arroz con pollo

export const arroz: Receta = {
  id: "arroz",
  nombre: "Arroz con Pollo",
  ruta: "/arroz",
  imagen: require("../assets/images/arroz.jpg"),
  descripcion: "Arroz amarillo con pollo y vegetales",
  ingredientes: [
    "Arroz",
    "Pechuga de pollo",
    "Arvejas",
    "Zanahoria",
    "Pimiento",
    "Achiote",
    "Cebolla",
  ],
  preparacion: [
    "Cocinar y desmenuzar el pollo",
    "Preparar el refrito con achiote",
    "Agregar el arroz y los vegetales",
    "Añadir el caldo y cocinar a fuego lento",
    "Mezclar con el pollo y servir",
  ],
};

export const recetas: Receta[] = [encebollado, lasana, arroz];
