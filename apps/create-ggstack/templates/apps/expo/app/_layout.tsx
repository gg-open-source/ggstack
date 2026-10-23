import { expoEnv } from "@packages/env/client";
import { Stack } from "expo-router";
import { theme } from "../constants/theme";

void expoEnv;

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.background },
      }}
    />
  );
}
