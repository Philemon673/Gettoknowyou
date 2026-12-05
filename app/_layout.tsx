import "@/global.css";
import {
  DMSans_300Light,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import {
  Fraunces_400Regular_Italic,
  Fraunces_700Bold,
} from "@expo-google-fonts/fraunces";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

// Keep the native splash screen visible until the fonts are ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "sans-light": DMSans_300Light,
    "sans-regular": DMSans_400Regular,
    "sans-medium": DMSans_500Medium,
    "sans-semibold": DMSans_600SemiBold,
    "sans-bold": DMSans_700Bold,
    "display-bold": Fraunces_700Bold,
    "display-italic": Fraunces_400Regular_Italic,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}