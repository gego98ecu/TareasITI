import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#EA580C" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: "#FFF7ED" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Recetas" }} />
        <Stack.Screen name="encebollado" options={{ title: "Encebollado" }} />
        <Stack.Screen name="lasana" options={{ title: "Lasaña" }} />
        <Stack.Screen name="arroz" options={{ title: "Arroz con Pollo" }} />
      </Stack>
    </>
  );
}
