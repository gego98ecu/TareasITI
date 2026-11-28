# Semana 6

Aplicación móvil **Smart Shopping** en React Native + Expo: calcula el subtotal, el IVA (15%) y el total de la compra de un producto según su precio unitario y la cantidad.

## Contenido

- [smart-shopping/](smart-shopping/): proyecto React Native + Expo.

## Actividades

1. Ingreso del nombre y el precio unitario del producto con `TextInput`.
2. Botones + y − para la cantidad (mínimo 1), con `useState`.
3. Cálculo automático del subtotal, IVA y total con dos decimales.
4. Validación del precio: numérico y mayor a cero, sin mostrar `NaN`, `Infinity` ni negativos.
5. Botón **Nueva compra** para reiniciar la información.
6. Diseño propio con la paleta Fluorescence: tarjetas, sombras, iconos y sección del total diferenciada.

## Cómo ejecutarlo

```bash
cd semana-06/smart-shopping
npm install
npx expo start
```

Escanear el código QR con la aplicación **Expo Go** (en iPhone, con la cámara). Más detalles en el [README del proyecto](smart-shopping/README.md).

## Evidencias

| Prueba | Captura |
|---|---|
| Interfaz inicial | [01-interfaz-inicial.png](smart-shopping/evidencias/01-interfaz-inicial.png) |
| Compra calculada | [02-compra-calculada.png](smart-shopping/evidencias/02-compra-calculada.png) |
| Validación | [03-validacion.png](smart-shopping/evidencias/03-validacion.png) |

[Volver al índice](../README.md)
