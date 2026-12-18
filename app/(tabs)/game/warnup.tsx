import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { colors, fonts, palette } from "@/constant/theme";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

/* ---------- Data ---------- */

type TurnType = "truth" | "dare";

const TYPE_STYLES: Record<TurnType, { label: string; bg: string }> = {
    truth: { label: "TRUTH", bg: "#9b5cff" },
    dare: { label: "DARE", bg: "#2ec4b6" },
};
// Card border + glow color for each turn type
const TRUTH_ACCENT = "#ffc857"; // yellow
const DARE_ACCENT = "#6ec1ff"; // light blue
const LEVEL = { number: 2, name: "Open up", flames: 2, color: "#ffc857" };

// Placeholder content, replace with your real question/dare source
const PLAYER_NAME = "Ada";
const INITIAL_PROMPT = "What's something you used to be afraid of that doesn't scare you now?";
const INITIAL_SWAPS = 2;
const INITIAL_FLIPS = 1;

const glow = (color: string, opacity = 0.35, radius = 20) =>
    ({
        shadowColor: color,
        shadowOpacity: opacity,
        shadowRadius: radius,
        shadowOffset: { width: 0, height: 0 },
        elevation: 8,
    }) as const;

/* ---------- Small building blocks ---------- */

const LevelPill = () => (
    <View
        style={glow(LEVEL.color, 0.3, 14)}
        className="h-6 flex-row items-center rounded-full bg-[#2a2350] px-4"
    >
       
        <Text
            style={{ color: LEVEL.color }}
            className="ml-2 text-[13px] font-sans-medium"
        >
            Level {LEVEL.number} · {LEVEL.name}
        </Text>
    </View>
);

type ActionButtonProps = {
    label: string;
    count: number;
    onPress: () => void;
};

const ActionButton = ({ label, count, onPress }: ActionButtonProps) => {
    const disabled = count <= 0;
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{ disabled }}
            accessibilityLabel={`${label}, ${count} left`}
            className={`h-12 flex-1 items-center justify-center rounded-full bg-[#2a2350] active:opacity-85 ${
                disabled ? "opacity-50" : ""
            }`}
        >
            <Text className="text-[16px] font-sans text-cream">
                {label} · {count} left
            </Text>
        </Pressable>
    );
};

/* ---------- Screen ---------- */

const GameTurn = () => {
    const insets = useSafeAreaInsets();

    const [type, setType] = useState<TurnType>("truth");
    const [prompt, setPrompt] = useState(INITIAL_PROMPT);
    const [swaps, setSwaps] = useState(INITIAL_SWAPS);
    const [flips, setFlips] = useState(INITIAL_FLIPS);

    const badge = TYPE_STYLES[type];

    // Truth -> yellow card, Dare -> blue card
    let cardAccent: string;
    if (type === "dare") {
        cardAccent = DARE_ACCENT;
    } else {
        cardAccent = TRUTH_ACCENT;
    }

    const onSwap = () => {
        if (swaps <= 0) return;
        setSwaps((n) => n - 1);
        // TODO: load another prompt of the same type
        setPrompt(prompt);
    };

    const onFlip = () => {
        if (flips <= 0) return;
        setFlips((n) => n - 1);
        // TODO: load a prompt of the other type
        setType((t) => (t === "truth" ? "dare" : "truth"));
    };

    const onDone = () => {
        // TODO: pass the device to the next player
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
            <View className="flex-1 px-6">
                {/* Top row */}
                <View className="mt-3 flex-row items-starter justify-between">
                    <LevelPill />
                    <Pressable
                    onPress={() => router.push("/game/end")}
                        accessibilityRole="button"
                        accessibilityLabel="Pause"
                        className="px-4 py-1 items-center  rounded-full bg-[#2a2350] active:opacity-80"
                    >
                       <Text className="text-[#b9aee6]">End Game</Text>
                    </Pressable>
                </View>

                {/* Turn content, vertically centered */}
                <View className="flex-1 justify-center">
                    {/* Whose turn */}
                    <View
                        style={glow("#ffc857", 0.35, 18)}
                        className="h-[52px] items-center justify-center self-center rounded-full border-2 border-[#ffc857] bg-[#2a2350] px-6"
                    >
                        <Text className="text-[28px] font-display text-cream">
                            {PLAYER_NAME}, you're up.
                        </Text>
                    </View>

                    {/* Truth / Dare badge */}
                    <View
                        style={{ backgroundColor: badge.bg }}
                        className="mt-4 h-6 items-center justify-center self-center rounded-full px-4"
                    >
                        <Text
                            style={{ letterSpacing: 1 }}
                            className="text-[12px] font-sans-medium text-[#1a1530]"
                        >
                            {badge.label}
                        </Text>
                    </View>

                    {/* Question card */}
                    <View
                        style={glow("#ffc857", 0.3, 28)}
                        className="mt-6 h-[322px] items-center justify-center rounded-[32px] border-2 border-[#ffc857] bg-[#2a2350] px-8"
                    >
                        <Text className="text-center text-[34px] font-display leading-[40px] text-cream">
                            {prompt}
                        </Text>
                    </View>

                    {/* Swap / Flip */}
                    <View className="mt-6 flex-row gap-4">
                        <ActionButton label="Swap" count={swaps} onPress={onSwap} />
                        <ActionButton label="Flip" count={flips} onPress={onFlip} />
                    </View>
                </View>

                {/* Done button */}
                <View style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
                    <Pressable
                        onPress={onDone}
                        accessibilityRole="button"
                        accessibilityLabel="Done"
                        style={glow("#ff7a45", 0.45, 16)}
                        className="h-12 w-full items-center justify-center rounded-full bg-[#ff7a45] active:opacity-85"
                    >
                        <Text className="text-[16px] text-[#1a1530]"
                        style={{ fontFamily: fonts.sansMedium }}>
                            Next
                        </Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default GameTurn;