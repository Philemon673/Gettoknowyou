import "@/global.css";
import { colors, fonts, glow, palette } from "@/constant/theme";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TOTAL_STEPS = 6;

const formatPhone = (digits: string) =>
    [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 7), digits.slice(7, 9)]
        .filter(Boolean)
        .join(" ");

export default function SignInScreen() {
    const router = useRouter();
    const [countryCode] = useState("+237");
    const [phoneDigits, setPhoneDigits] = useState("");

    const handleSend = () => {
        Keyboard.dismiss();
        router.push({
            pathname: "/(Auth)/verify",
            params: { countryCode, phone: phoneDigits },
        });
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
                                width: `${(1 / TOTAL_STEPS) * 100}%`,
                                backgroundColor: palette.honey,
                            }}
                        />
                    </View>

                    {/* Back */}
                    <Pressable
                        onPress={() => router.canGoBack() ? router.back() : router.replace("/(Auth)/sign-up")}
                        accessibilityRole="button"
                        accessibilityLabel="Go back"
                        className="mt-4 size-12 items-center justify-center rounded-full active:opacity-80"
                        style={{ backgroundColor: colors.surface }}
                    >
                        <Feather name="chevron-left" size={26} color={colors.mutedForeground} />
                    </Pressable>

                    <Text
                        className="mt-4 text-[30px] leading-[38px] text-cream"
                        style={{ fontFamily: fonts.display, letterSpacing: -0.3 }}
                    >
                        Welcome back.
                    </Text>
                    <Text
                        className="mt-1 text-[16px] leading-[22px]"
                        style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
                    >
                        Enter your phone number to sign in.
                    </Text>

                    <View className="mt-6 flex-row gap-2">
                        <Pressable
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
                        onPress={() => router.replace("/(Auth)/sign-up")}
                        accessibilityRole="button"
                        className="mt-5 items-center active:opacity-60"
                        hitSlop={10}
                    >
                        <Text
                            className="text-[15px] leading-[22px]"
                            style={{ fontFamily: fonts.sans, color: colors.mutedForeground }}
                        >
                            Create an account
                        </Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
