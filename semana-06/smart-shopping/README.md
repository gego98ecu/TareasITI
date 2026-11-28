# Smart Shopping

Aplicación móvil desarrollada con **React Native + Expo** que calcula el valor total de la compra de un producto a partir de su precio unitario, la cantidad y el IVA del 15%. Los valores se actualizan automáticamente al cambiar el precio o la cantidad.

## Funcionalidades

- Ingreso del nombre del producto y del precio unitario.
- Botones **+** y **−** para cambiar la cantidad (empieza en 1 y nunca baja de 1).
- Cálculo automático con dos decimales:
  - **Subtotal** = precio unitario × cantidad
  - **IVA (15%)** = subtotal × 0.15
  - **Total** = subtotal + IVA
- Botón **Nueva compra**: limpia los campos, deja la cantidad en 1 y reinicia los valores.

## Validaciones

- El precio debe ser numérico, mayor a cero y con máximo 2 decimales (se acepta punto o coma: `25.50` o `25,50`).
- Si el precio está vacío o es incorrecto, los valores se muestran en `$0.00`.
- Si el precio es incorrecto, el campo se marca en rojo y aparece un mensaje de validación.
- Nunca se muestran valores negativos, `NaN` ni `Infinity`.

## Tecnologías

- React Native + Expo
- Hook `useState`
- Componentes `View`, `Text`, `TextInput`, `TouchableOpacity`, `ScrollView`, `StyleSheet`
- `SafeAreaView` (react-native-safe-area-context) y `StatusBar` (expo-status-bar)
- Iconos `Ionicons` (@expo/vector-icons)

## Diseño

Paleta de colores **Fluorescence** (`#00B9E5`, `#E3E82B`, `#FFAB4D`) sobre fondo claro. Usa tarjetas con bordes redondeados y sombras, botones circulares personalizados, iconos en cada sección y una sección del total visualmente diferenciada.

## Requisitos

- Node.js 20 o superior
- Aplicación **Expo Go** en el teléfono ([App Store](https://apps.apple.com/app/expo-go/id982107779) / [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))

## Instalación y ejecución

```bash
npm install
npx expo start
```

Escanear el código QR que aparece en la terminal:

- **iPhone:** con la cámara del teléfono.
- **Android:** desde la aplicación Expo Go.

El teléfono y la computadora deben estar en la misma red Wi-Fi.

> Si Expo Go pide iniciar sesión, ejecutar `npx expo login` en la computadora e ingresar en Expo Go con la misma cuenta.

También se puede abrir en el navegador con `npm run web`.

## Estructura

```
smart-shopping/
├── App.js          Pantalla principal: estados, cálculos, validaciones y estilos
├── index.js        Punto de entrada (registra App)
├── app.json        Configuración de Expo
├── assets/         Iconos de la aplicación
└── evidencias/     Capturas de pantalla
```

## Evidencias

| Prueba | Captura |
|---|---|
| Interfaz inicial | [01-interfaz-inicial.png](evidencias/01-interfaz-inicial.png) |
| Compra calculada ($25.00 × 2 → total $57.50) | [02-compra-calculada.png](evidencias/02-compra-calculada.png) |
| Validación de precio incorrecto | [03-validacion.png](evidencias/03-validacion.png) |
