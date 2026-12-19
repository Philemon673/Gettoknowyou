import "@/global.css";
import { OnboardingScreen } from "@/component/Onboarding";
import { colors, fonts, glow, palette } from "@/constant/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function VerifyScreen() {
  const router = useRouter();
  const { countryCode, phone } = useLocalSearchParams<{
    countryCode?: string;
    phone?: string;
  }>();
  const masked = `${countryCode ?? "+237"} ${phone?.[0] ?? "6"}•• ••• •••`;

  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [code, setCode] = useState<string[]>(() => Array(CODE_LENGTH).fill(""));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);
  const countdown = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  const handleResend = () => setSeconds(RESEND_SECONDS);

  const codeString = Array.isArray(code) ? code.join("") : "";

  const handleVerify = () => {
    Keyboard.dismiss();
    if (codeString.length < CODE_LENGTH) return;
    router.push("/(Auth)/birthday");
  };

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/\D/g, "").slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !code[index] && index > 0) {
      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const footer = (
    <View
      style={{
        paddingTop: 16,
        paddingHorizontal: 24,
        paddingBottom: 32,
        backgroundColor: palette.night,
      }}
    >
      <Pressable
        onPress={handleVerify}
        disabled={codeString.length < CODE_LENGTH}
        accessibilityRole="button"
        accessibilityLabel="Verify"
        accessibilityState={{ disabled: codeString.length < CODE_LENGTH }}
        className="h-14 items-center justify-center rounded-full active:opacity-85"
        style={{
          backgroundColor: codeString.length < CODE_LENGTH ? colors.surface : palette.ember,
          ...glow(palette.ember, codeString.length < CODE_LENGTH ? 0 : 0.35, 18),
        }}
      >
        <Text
          style={{
            fontFamily: fonts.sansBold,
            fontSize: 17,
            color: codeString.length < CODE_LENGTH ? colors.mutedForeground : palette.night,
          }}
        >
          Verify
        </Text>
      </Pressable>
    </View>
  );

  return (
    <OnboardingScreen
      step={2}
      title="Enter your code."
      subtitle={`We sent a 6-digit code to ${masked}.`}
      footer={footer}
    >
      {/* Code boxes */}
      <View className="mt-6 flex-row gap-2">
        {Array.from({ length: CODE_LENGTH }).map((_, i) => {
          const active = focusedIndex === i;
          return (
            <TextInput
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              value={code[i]}
              onChangeText={(t) => handleChange(t, i)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
              onFocus={() => {
                const firstEmpty = code.findIndex((d) => d === "");
                const target = firstEmpty === -1 ? CODE_LENGTH - 1 : firstEmpty;
                if (i !== target) {
                  inputRefs.current[target]?.focus();
                } else {
                  setFocusedIndex(i);
                }
              }}
              onBlur={() => setFocusedIndex(null)}
              keyboardType="number-pad"
              maxLength={1}
              textContentType="oneTimeCode"
              caretHidden
              autoFocus={i === 0}
              style={{
                flex: 1,
                height: 56,
                borderRadius: 20,
                borderWidth: 2,
                borderColor: active ? palette.ember : "transparent",
                backgroundColor: code[i] || active ? colors.card : colors.surface,
                fontFamily: fonts.display,
                fontSize: 28,
                color: palette.cream,
                textAlign: "center",
                ...(active ? glow(palette.ember, 0.45, 12) : {}),
              }}
              renderToHardwareTextureAndroid
            />
          );
        })}
      </View>

      {/* Resend */}
      {seconds > 0 ? (
        <Text
          className="mt-6 text-[15px] leading-[22px]"
          style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
        >
          {`Send again in ${countdown}`}
        </Text>
      ) : (
        <Pressable
          onPress={handleResend}
          hitSlop={10}
          accessibilityRole="button"
          className="mt-6 active:opacity-60"
        >
          <Text
            className="text-[15px] leading-[22px]"
            style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
          >
            Send again
          </Text>
        </Pressable>
      )}

      <Pressable
        onPress={() => router.back()}
        hitSlop={10}
        accessibilityRole="button"
        className="mt-3 active:opacity-60"
      >
        <Text
          className="text-[15px] leading-[22px]"
          style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
        >
          Use email instead
        </Text>
      </Pressable>
    </OnboardingScreen>
  );
}
