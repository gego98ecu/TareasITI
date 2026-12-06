# Semana 7

**Estado:** entregado.

## TareaRecetas: aplicación móvil de recetas

Aplicación en React Native con Expo Router que muestra tres recetas de cocina: Encebollado, Lasaña y Arroz con Pollo. La pantalla de inicio presenta cada receta como una tarjeta con foto y botón **Ver Receta**, que abre la pantalla de detalle con `router.push()`.

- Código: [TareaRecetas/](TareaRecetas/)
- Capturas de pantalla: [TareaRecetas/evidencias/](TareaRecetas/evidencias/)

### Estructura

```
TareaRecetas/
├── app/
│   ├── _layout.tsx       Navegación Stack y encabezado
│   ├── index.tsx         Inicio: lista de recetas
│   ├── encebollado.tsx   Detalle
│   ├── lasana.tsx        Detalle
│   └── arroz.tsx         Detalle
├── components/           TarjetaReceta y DetalleReceta
├── data/recetas.ts       Ingredientes y pasos de cada receta
├── styles/               Estilos con StyleSheet.create()
├── assets/images/        Fotos de los platos
└── evidencias/           Capturas de las pantallas
```

Componentes usados: `View`, `Text`, `Image`, `ScrollView` y `Pressable`.

### Ejecutar

Requiere Node.js y la app **Expo Go** en el teléfono.

```bash
cd semana-07/TareaRecetas
npm install
npx expo start
```

Escanee el código QR con Expo Go (Android) o con la cámara (iPhone). También se puede abrir en el navegador con `npm run web`.

Las capturas de `evidencias/` se tomaron con la versión web en tamaño de teléfono (390 × 844).

[Volver al índice](../README.md)
