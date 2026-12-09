import { ChevronLeftIcon } from "@/component/ChatParts";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

/* ---------- Data ---------- */

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 12;
const COLUMNS = 3;
const TOTAL_STEPS = 3;
const CURRENT_STEP = 1;

const PLAYER_COUNTS = Array.from(
    { length: MAX_PLAYERS - MIN_PLAYERS + 1 },
    (_, i) => MIN_PLAYERS + i
);

// Split into rows of 3 so every pill keeps the same width, even in the last row
const ROWS: (number | null)[][] = [];
for (let i = 0; i < PLAYER_COUNTS.length; i += COLUMNS) {
    const row: (number | null)[] = PLAYER_COUNTS.slice(i, i + COLUMNS);
    while (row.length < COLUMNS) row.push(null);
    ROWS.push(row);
}

const glow = {
    shadowColor: "#ff7a45",
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
} as const;

/* ---------- Small building blocks ---------- */

const ProgressBar = ({ step, total }: { step: number; total: number }) => (
    <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: total, now: step }}
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#2a2350]"
    >
        <View
            style={{ width: `${(step / total) * 100}%` }}
            className="h-full rounded-full bg-[#ffc857]"
        />
    </View>
);

type CountPillProps = {
    value: number;
    selected: boolean;
    onPress: () => void;
};

const CountPill = ({ value, selected, onPress }: CountPillProps) => (
    <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        accessibilityLabel={`${value} people`}
        style={selected ? glow : undefined}
        className={`h-[60px] flex-1 items-center justify-center rounded-full active:opacity-85 ${selected ? "bg-[#ff7a45]" : "bg-[#2a2350]"
            }`}
    >
        <Text
            className={`text-[26px] font-display ${selected ? "text-[#1a1530]" : "text-cream"
                }`}
        >
            {value}
        </Text>
    </Pressable>
);

/* ---------- Screen ---------- */

const PlayerCount = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [count, setCount] = useState(4);

    const onNext = () => {
        // TODO: save the player count and go to step 2
        // router.push("/step-2");
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
            <View className="flex-1 px-6">


                {/* Header row */}
                <View className="mt-5 flex-row items-start justify-between gap-2">
                    <Pressable
                        onPress={() => router.back()}
                        accessibilityRole="button"
                        accessibilityLabel="Back"
                        className="size-12 items-center justify-center rounded-full bg-[#2a2350] active:opacity-80"
                    >
                        <ChevronLeftIcon size={22} />
                    </Pressable>
                    {/* Title */}
                    <View className=" gap-2">
                        <Text className="text-[25px] font-display leading-[36px] text-cream">
                            How many people are playing?
                        </Text>
                        <Text className="text-[16px] font-sans text-lagoon">
                            Everyone can stop at any time.
                        </Text>
                    </View>
                </View>



                {/* Grid */}
                <View className="mt-8 gap-4">
                    {ROWS.map((row, rowIndex) => (
                        <View key={rowIndex} className="flex-row gap-4">
                            {row.map((value, colIndex) =>
                                value === null ? (
                                    <View key={`empty-${colIndex}`} className="flex-1" />
                                ) : (
                                    <CountPill
                                        key={value}
                                        value={value}
                                        selected={count === value}
                                        onPress={() => setCount(value)}
                                    />
                                )
                            )}
                        </View>
                    ))}
                </View>

                {/* Spacer pushes the button to the bottom */}
                <View className="flex-1" />

                {/* Next button */}
                <View style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
                    <Pressable
                        onPress={() => router.push("/game/names")}
                        accessibilityRole="button"
                        accessibilityLabel="Next"
                        style={glow}
                        className="h-12 w-full items-center justify-center rounded-full bg-[#ff7a45] active:opacity-85"
                    >
                        <Text className="text-[16px] font-sans-medium text-[#1a1530]">
                            Next
                        </Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default PlayerCount;