import { ChevronLeftIcon } from "@/component/ChatParts";
import { fonts } from "@/constant/theme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

/* ---------- Data ---------- */

const AGE_OPTIONS = [
    { id: "under18", label: "Under 18" },
    { id: "18to21", label: "18 to under 21" },
    { id: "21plus", label: "21 and over" },
] as const;

const DEPTH_OPTIONS = [
    { id: "warmup", title: "Warm-up", subtitle: "Light and fun", flames: 1, color: "#6ea8ff", bg: "#262a52" },
    { id: "openup", title: "Open up", subtitle: "A bit personal", flames: 2, color: "#ffc857", bg: "#3b3327" },
    { id: "deep", title: "Deep", subtitle: "Real talk", flames: 3, color: "#ff7a45", bg: "#32243f" },
    { id: "raw", title: "Raw", subtitle: "Very honest", flames: 4, color: "#e8457f", bg: "#2e2048" },
] as const;

const ADULT_OPTIONS = [
    { id: "off", label: "Off" },
    { id: "mild", label: "Mild" },
    { id: "spicy", label: "Spicy" },
] as const;

const DARES = ["Silly", "Active", "Creative", "No physical dares"];
const FAMILIARITY = ["Just met", "New friends", "Old friends", "Very close"];
const VIBES = ["Funny", "Nostalgic", "Deep", "Silly", "Mixed"];

type AgeId = (typeof AGE_OPTIONS)[number]["id"];
type DepthId = (typeof DEPTH_OPTIONS)[number]["id"];
type AdultId = (typeof ADULT_OPTIONS)[number]["id"];

/* ---------- Small building blocks ---------- */

const SectionTitle = ({ children }: { children: string }) => (
    <Text className="text-[17px] font-display leading-[22px] text-cream">{children}</Text>
);

const Caption = ({ children }: { children: string }) => (
    <Text className="text-[12px] font-sans leading-4 text-[#b9aee6]">{children}</Text>
);

type ChipProps = {
    label: string;
    selected: boolean;
    onPress: () => void;
    tone?: "orange" | "teal";
    showCheck?: boolean;
    flex?: boolean;
    /** Full literal NativeWind class, e.g. "bg-[#1d1840]" (do not build it dynamically) */
    bgClass?: string;
    /** Border color when the chip is not selected */
    idleBorder?: string;
};

const Chip = ({
    label,
    selected,
    onPress,
    tone = "orange",
    showCheck,
    flex,
    bgClass = "bg-background",
    idleBorder = "transparent",
}: ChipProps) => {
    const borderColor = tone === "teal" ? "#2ec4b6" : "#ff7a45";
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={label}
            style={{
                borderColor: selected ? borderColor : idleBorder,
                borderWidth: 2,
            }}
            className={`h-11 flex-row items-center justify-center gap-1.5 rounded-full ${bgClass} px-4 active:opacity-85 ${
                flex ? "flex-1" : ""
            }`}
        >
            {selected && showCheck ? (
                <Ionicons name="checkmark" size={14} color="#2ec4b6" />
            ) : null}
            <Text className="text-[12px] font-sans-medium text-cream">{label}</Text>
        </Pressable>
    );
};

const Flames = ({ count, color }: { count: number; color: string }) => (
    <View className="w-12 flex-row items-center justify-center">
        {Array.from({ length: count }).map((_, i) => (
            <Ionicons
                key={i}
                name="flame-outline"
                size={count > 3 ? 13 : 16}
                color={color}
                style={{ marginHorizontal: -1 }}
            />
        ))}
    </View>
);

/* ---------- Screen ---------- */

const ComfortZone = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [age, setAge] = useState<AgeId>("18to21");
    const [depth, setDepth] = useState<DepthId>("openup");
    const [adult, setAdult] = useState<AdultId>("off");
    const [dares, setDares] = useState<string[]>(["Silly", "Creative"]);
    const [familiarity, setFamiliarity] = useState("Old friends");
    const [vibe, setVibe] = useState("Nostalgic");

    // Spicy is only available to 21 and over
    const spicyLocked = age !== "21plus";

    const onSelectAge = (id: AgeId) => {
        setAge(id);
        if (id !== "21plus" && adult === "spicy") setAdult("off");
    };

    const toggleDare = (label: string) => {
        setDares((prev) =>
            prev.includes(label) ? prev.filter((d) => d !== label) : [...prev, label]
        );
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-[#1d1840]">
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) + 16 }}
            >
                {/* ===== Top section (personal settings) ===== */}
                <View className="bg-[#1d1840] px-5 pb-6">
                    {/* Header row */}
                    <View className="flex-row items-center justify-between gap-2 py-3">
                        <Pressable
                            onPress={() => router.back()}
                            accessibilityRole="button"
                            accessibilityLabel="Back"
                            className="size-10 items-center justify-center rounded-full bg-[#2a2350] active:opacity-80"
                        >
                            <ChevronLeftIcon size={22} />
                        </Pressable>
                        {/* Title */}
                        <Text className="text-[28px] font-display leading-[36px] text-cream">
                            Set your comfort zone
                        </Text>
                    </View>

                    <Text className="mt-1 text-[14px] font-sans text-[#b9aee6]">
                        Tunde, this is just for you.
                    </Text>

                    {/* Privacy banner */}
                    <View className="mt-4 flex-row items-center gap-3 rounded-2xl border border-[#2ec4b6] bg-[#2a2350] px-4 py-3">
                        <Ionicons name="lock-closed-outline" size={16} color="#2ec4b6" />
                        <Text className="flex-1 text-[12px] font-sans leading-4 text-[#2ec4b6]">
                            Nobody sees your choices. The group uses the gentlest setting.
                        </Text>
                    </View>

                    {/* Age group */}
                    <View className="mt-7 gap-3">
                        <SectionTitle>Your age group</SectionTitle>
                        <View className="flex-row gap-2">
                            {AGE_OPTIONS.map((opt) => (
                                <Chip
                                    key={opt.id}
                                    label={opt.label}
                                    selected={age === opt.id}
                                    tone="teal"
                                    showCheck
                                    flex
                                    onPress={() => onSelectAge(opt.id)}
                                />
                            ))}
                        </View>
                        <Caption>Questions are chosen for the youngest person at the table.</Caption>
                    </View>

                    {/* Depth */}
                    <View className="mt-7 gap-3">
                        <SectionTitle>How deep are you comfortable going?</SectionTitle>
                        <View className="gap-2.5">
                            {DEPTH_OPTIONS.map((opt) => {
                                const selected = depth === opt.id;
                                return (
                                    <Pressable
                                        key={opt.id}
                                        onPress={() => setDepth(opt.id)}
                                        accessibilityRole="button"
                                        accessibilityState={{ selected }}
                                        accessibilityLabel={`${opt.title}, ${opt.subtitle}`}
                                        style={{
                                            backgroundColor: opt.bg,
                                            borderColor: selected ? "#ffc857" : "transparent",
                                            borderWidth: 2,
                                        }}
                                        className="flex-row items-center gap-3 rounded-2xl px-3 py-3 active:opacity-90"
                                    >
                                        <Flames count={opt.flames} color={opt.color} />
                                        <View>
                                            <Text className="text-[15px] font-sans-medium text-cream">
                                                {opt.title}
                                            </Text>
                                            <Text
                                                style={{ color: opt.color }}
                                                className="text-[12px] font-sans"
                                            >
                                                {opt.subtitle}
                                            </Text>
                                        </View>
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>

                    {/* Adult content */}
                    <View className="mt-7 gap-3">
                        <SectionTitle>Adult or romantic content</SectionTitle>
                        <View className="h-12 flex-row rounded-full bg-[#2a2350] p-1">
                            {ADULT_OPTIONS.map((opt) => {
                                const selected = adult === opt.id;
                                const locked = opt.id === "spicy" && spicyLocked;
                                return (
                                    <Pressable
                                        key={opt.id}
                                        disabled={locked}
                                        onPress={() => setAdult(opt.id)}
                                        accessibilityRole="button"
                                        accessibilityState={{ selected, disabled: locked }}
                                        accessibilityLabel={opt.label}
                                        className={`flex-1 flex-row items-center justify-center gap-1.5 rounded-full ${
                                            selected ? "bg-[#ff7a45]" : ""
                                        }`}
                                    >
                                        {locked ? (
                                            <Ionicons name="lock-closed-outline" size={12} color="#8f85bf" />
                                        ) : null}
                                        <Text
                                            className={`text-[14px] font-sans-medium ${
                                                selected
                                                    ? "text-[#1a1530]"
                                                    : locked
                                                    ? "text-[#8f85bf]"
                                                    : "text-cream"
                                            }`}
                                        >
                                            {opt.label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                        <Caption>Available for 21 and up, when everyone agrees.</Caption>
                    </View>

                    {/* Dares */}
                    <View className="mt-7 gap-3">
                        <SectionTitle>Dares you're up for</SectionTitle>
                        <View className="flex-row flex-wrap gap-2">
                            {DARES.map((label) => (
                                <Chip
                                    key={label}
                                    label={label}
                                    bgClass="bg-[#1d1840]"
                                    idleBorder="#2a2350"
                                    selected={dares.includes(label)}
                                    onPress={() => toggleDare(label)}
                                />
                            ))}
                        </View>
                    </View>
                </View>

                {/* ===== Group section (darker background) ===== */}
                <View className="bg-background px-5 pb-6 pt-5">
                    <Text className="text-[12px] font-sans text-[#b9aee6]">Set once for the group</Text>

                    <View className="mt-4 gap-3">
                        <SectionTitle>How well does everyone know each other?</SectionTitle>
                        <View className="flex-row flex-wrap gap-2">
                            {FAMILIARITY.map((label) => (
                                <Chip
                                    key={label}
                                    label={label}
                                    selected={familiarity === label}
                                    onPress={() => setFamiliarity(label)}
                                />
                            ))}
                        </View>
                    </View>

                    <View className="mt-7 gap-3">
                        <SectionTitle>What's the vibe tonight?</SectionTitle>
                        <View className="flex-row flex-wrap gap-2">
                            {VIBES.map((label) => (
                                <Chip
                                    key={label}
                                    label={label}
                                    selected={vibe === label}
                                    onPress={() => setVibe(label)}
                                />
                            ))}
                        </View>
                    </View>
                </View>

                {/* ===== Footer ===== */}
                <View className="items-center gap-3 bg-[#15112b] px-5 pb-4 pt-2">
                    <Pressable
                        onPress={() => router.push("/game/people")}
                        accessibilityRole="button"
                        accessibilityLabel="Done, pass it on"
                        style={{
                            shadowColor: "#ff7a45",
                            shadowOpacity: 0.45,
                            shadowRadius: 16,
                            shadowOffset: { width: 0, height: 0 },
                            elevation: 8,
                        }}
                        className="h-14 w-full items-center justify-center rounded-full bg-[#ff7a45] active:opacity-85"
                    >
                        <Text
                            className="text-[17px] text-[#1a1530]"
                            style={{ fontFamily: fonts.sansSemibold }}
                        >
                            Done, pass it on
                        </Text>
                    </Pressable>
                    <Text className="text-center text-[12px] font-sans text-[#b9aee6]">
                        Your choices clear from the screen when you tap.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ComfortZone;