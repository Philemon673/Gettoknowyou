import { colors, fonts, palette } from "@/constant/theme";
import "@/global.css";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const TOTAL_STEPS = 6;

type OnboardingScreenProps = {
  step: number;
  title: string;
  subtitle: string;
  children?: ReactNode;
  footer: ReactNode;
};

export function OnboardingScreen({
  step,
  title,
  subtitle,
  children,
  footer,
}: OnboardingScreenProps) {
  const router = useRouter();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: palette.night }}
      edges={["top", "bottom"]}
    >
      <StatusBar style="light" />

      <LinearGradient
        colors={[colors.card, palette.night]}
        locations={[0, 0.5]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      >
        <View
          style={{ flex: 1, paddingHorizontal: 24, paddingTop: 16 }}
        >
          {/* Progress bar */}
          <View
            className="h-1 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: colors.surface }}
          >
            <View
              className="h-full rounded-full"
              style={{
                width: `${(step / TOTAL_STEPS) * 100}%`,
                backgroundColor: palette.honey,
              }}
            />
          </View>

          {/* Back button */}
          <Pressable
            onPress={() => router.canGoBack() && router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="mt-4 size-12 items-center justify-center rounded-full active:opacity-80"
            style={{ backgroundColor: colors.surface }}
          >
            <Feather name="chevron-left" size={26} color={colors.mutedForeground} />
          </Pressable>

          {/* Heading */}
          <Text
            className="mt-4 text-[30px] leading-[38px] text-cream"
            style={{ fontFamily: fonts.display, letterSpacing: -0.3 }}
          >
            {title}
          </Text>
          <Text
            className="mt-1 text-[16px] leading-[22px]"
            style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
          >
            {subtitle}
          </Text>

          {children}
        </View>

        {footer}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
