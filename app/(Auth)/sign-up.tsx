import { colors, fonts, glow, palette } from "@/constant/theme";
import "@/global.css";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Keyboard,
    KeyboardAvoidingView,
    LayoutChangeEvent,
    Platform,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TOTAL_STEPS = 6;
const CURRENT_STEP = 1;
const TOGGLE_PADDING = 4;

type Mode = "phone" | "email";

const formatPhone = (digits: string) =>
    [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 7), digits.slice(7, 9)]
        .filter(Boolean)
        .join(" ");

export default function SignUpScreen() {
    const router = useRouter();

    const [mode, setMode] = useState<Mode>("phone");
    const [countryCode] = useState("+237");
    const [phoneDigits, setPhoneDigits] = useState("");
    const [email, setEmail] = useState("");

    const [toggleWidth, setToggleWidth] = useState(0);
    const slide = useRef(new Animated.Value(0)).current;
    const pillWidth = Math.max((toggleWidth - TOGGLE_PADDING * 2) / 2, 0);

    useEffect(() => {
        Animated.spring(slide, {
            toValue: mode === "phone" ? 0 : 1,
            useNativeDriver: true,
            speed: 18,
            bounciness: 6,
        }).start();
    }, [mode, slide]);

    const onToggleLayout = (e: LayoutChangeEvent) =>
        setToggleWidth(e.nativeEvent.layout.width);

    const handleSend = () => {
        Keyboard.dismiss();
        router.push({
            pathname: "/(Auth)/verify",
            params: { countryCode, phone: phoneDigits },
        });
    };

    const handleHaveAccount = () => {
        router.push("/(Auth)/sign-in");
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: palette.night }} edges={["top", "bottom"]}>
            <StatusBar style="light" />

            <LinearGradient
                colors={[colors.card, palette.night]}
                locations={[0, 0.5]}
                style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                {/* Content */}
                <Pressable
                    style={{ flex: 1, paddingHorizontal: 24, paddingTop: 16 }}
                    onPress={Keyboard.dismiss}
                    accessible={false}
                >
                    {/* Progress bar */}
                    <View
                        className="h-1 w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: colors.surface }}
                    >
                        <View
                            className="h-full rounded-full"
                            style={{
                                width: `${(CURRENT_STEP / TOTAL_STEPS) * 100}%`,
                                backgroundColor: palette.honey,
                            }}
                        />
                    </View>

                    {/* Heading */}
                    <Text
                        className="mt-4 text-[30px] leading-[38px] text-cream"
                        style={{ fontFamily: fonts.display, letterSpacing: -0.3 }}
                    >
                        {"Let's get you in."}
                    </Text>
                    <Text
                        className="mt-1 text-[16px] leading-[22px]"
                        style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
                    >
                        We check everyone so you can relax.
                    </Text>

                    {/* Phone / Email toggle */}
                    <View
                        className="mt-4 h-14 flex-row rounded-full"
                        style={{
                            padding: TOGGLE_PADDING,
                            backgroundColor: colors.surface,
                            ...glow(palette.ember, 0.18, 14),
                        }}
                        onLayout={onToggleLayout}
                    >
                        <Animated.View
                            pointerEvents="none"
                            style={{
                                position: "absolute",
                                top: TOGGLE_PADDING,
                                left: TOGGLE_PADDING,
                                height: 48,
                                width: pillWidth,
                                borderRadius: 24,
                                backgroundColor: palette.ember,
                                transform: [
                                    {
                                        translateX: slide.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0, pillWidth],
                                        }),
                                    },
                                ],
                                ...glow(palette.ember, 0.4, 12),
                            }}
                        />
                        {(["phone", "email"] as Mode[]).map((m) => (
                            <Pressable
                                key={m}
                                onPress={() => setMode(m)}
                                accessibilityRole="tab"
                                accessibilityState={{ selected: mode === m }}
                                style={{ flex: 1, height: 48, alignItems: "center", justifyContent: "center" }}
                            >
                                <Text
                                    style={{
                                        fontFamily: fonts.sansMedium,
                                        fontSize: 16,
                                        color: mode === m ? palette.night : palette.cream,
                                    }}
                                >
                                    {m === "phone" ? "Phone" : "Email"}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    {/* Input */}
                    {mode === "phone" ? (
                        <View className="mt-6 flex-row gap-2">
                            <Pressable
                                onPress={() => {}}
                                accessibilityRole="button"
                                accessibilityLabel={`Country code ${countryCode}`}
                                className="h-14 w-[84px] flex-row items-center justify-center gap-1 rounded-full active:opacity-80"
                                style={{ backgroundColor: colors.surface }}
                            >
                                <Text style={{ fontFamily: fonts.sansBold, fontSize: 17, color: palette.cream }}>
                                    {countryCode}
                                </Text>
                                <Feather name="chevron-down" size={18} color={colors.mutedForeground} />
                            </Pressable>

                            <TextInput
                                style={{
                                    flex: 1,
                                    height: 56,
                                    borderRadius: 28,
                                    paddingHorizontal: 16,
                                    backgroundColor: colors.surface,
                                    fontFamily: fonts.sans,
                                    fontSize: 18,
                                    color: palette.cream,
                                }}
                                value={formatPhone(phoneDigits)}
                                onChangeText={(t) => setPhoneDigits(t.replace(/\D/g, "").slice(0, 9))}
                                placeholder="677 12 34 56"
                                placeholderTextColor={colors.mutedForeground}
                                keyboardType="phone-pad"
                                textContentType="telephoneNumber"
                                autoComplete="tel"
                                selectionColor={palette.ember}
                                accessibilityLabel="Phone number"
                            />
                        </View>
                    ) : (
                        <View className="mt-6">
                            <TextInput
                                style={{
                                    height: 56,
                                    borderRadius: 28,
                                    paddingHorizontal: 16,
                                    backgroundColor: colors.surface,
                                    fontFamily: fonts.sans,
                                    fontSize: 18,
                                    color: palette.cream,
                                }}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="you@example.com"
                                placeholderTextColor={colors.mutedForeground}
                                keyboardType="email-address"
                                textContentType="emailAddress"
                                autoComplete="email"
                                autoCapitalize="none"
                                autoCorrect={false}
                                selectionColor={palette.ember}
                                accessibilityLabel="Email address"
                            />
                        </View>
                    )}

                    {/* Privacy note */}
                    <View className="mt-5 flex-row items-center gap-2">
                        <Ionicons name="lock-closed-outline" size={17} color={palette.lagoon} />
                        <Text
                            className="shrink text-[14px] leading-[20px]"
                            style={{ fontFamily: fonts.sans, color: palette.lagoon }}
                        >
                            Only used to verify you. Never shown to anyone.
                        </Text>
                    </View>
                </Pressable>

                {/* Footer */}
                <View
                    style={{
                        paddingTop: 16,
                        paddingHorizontal: 24,
                        paddingBottom: 16,
                        backgroundColor: palette.night,
                    }}
                >
                    <Pressable
                        onPress={handleSend}
                        accessibilityRole="button"
                        accessibilityLabel="Send my code"
                        className="h-14 items-center justify-center rounded-full active:opacity-85"
                        style={{ backgroundColor: palette.ember, ...glow(palette.ember, 0.35, 18) }}
                    >
                        <Text style={{ fontFamily: fonts.sansBold, fontSize: 17, color: palette.night }}>
                            Send my code
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={handleHaveAccount}
                        accessibilityRole="button"
                        className="mt-5 items-center active:opacity-60"
                        hitSlop={10}
                    >
                        <Text
                            className="text-[15px] leading-[22px]"
                            style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
                        >
                            I already have an account
                        </Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
