import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* ---------- Data ---------- */

const TOTAL_DOTS = 4;
const CURRENT_DOT = 2; // zero-based, so this is the third dot

const glow = (color: string, opacity = 0.45, radius = 16) =>
    ({
        shadowColor: color,
        shadowOpacity: opacity,
        shadowRadius: radius,
        shadowOffset: { width: 0, height: 0 },
        elevation: 8,
    }) as const;

/* ---------- Small building blocks ---------- */

const ProgressDots = ({ total, current }: { total: number; current: number }) => (
    <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: total, now: current + 1 }}
        className="flex-row items-center justify-center gap-2"
    >
        {Array.from({ length: total }).map((_, i) => {
            if (i === current) {
                // Current: orange, slightly larger, with glow
                return (
                    <View
                        key={i}
                        style={glow("#ff7a45", 0.7, 8)}
                        className="size-3 rounded-full bg-[#ff7a45]"
                    />
                );
            }
            // Done: yellow, upcoming: dark purple
            return (
                <View
                    key={i}
                    className={`size-2.5 rounded-full ${
                        i < current ? "bg-[#ffc857]" : "bg-[#2a2350]"
                    }`}
                />
            );
        })}
    </View>
);

/* ---------- Screen ---------- */

const GoDeeper = () => {
    const onGoDeeper = () => {
        // TODO: raise the level and continue
    };

    const onStayHere = () => {
        // TODO: keep the current level and continue
    };

    return (
        <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }} className="bg-black">
            <View className="flex-1 px-6">
                {/* Progress dots */}
                <View className="mt-8">
                    <ProgressDots total={TOTAL_DOTS} current={CURRENT_DOT} />
                </View>

                {/* Content, vertically centered */}
                <View className="flex-1 items-center justify-center">
                    <Text className="max-w-[220px] text-center text-[30px] font-display leading-[34px] text-cream">
                        Ready to go a little deeper?
                    </Text>

                    <Text className="mt-6 max-w-[280px] text-center text-[17px] font-sans leading-[22px] text-[#b9aee6]">
                        Pass the phone around. Nobody sees your answer.
                    </Text>

                    <View className="mt-8 w-full gap-4">
                        <Pressable
                            onPress={onGoDeeper}
                            accessibilityRole="button"
                            accessibilityLabel="Go deeper"
                            style={glow("#ff7a45")}
                            className="h-[52px] w-full items-center justify-center rounded-full bg-[#ff7a45] active:opacity-85"
                        >
                            <Text className="text-[17px] font-sans-medium text-[#1a1530]">
                                Go deeper
                            </Text>
                        </Pressable>

                        <Pressable
                            onPress={onStayHere}
                            accessibilityRole="button"
                            accessibilityLabel="Stay here"
                            className="h-[52px] w-full items-center justify-center rounded-full bg-[#2a2350] active:opacity-85"
                        >
                            <Text className="text-[17px] font-sans-medium text-[#b9aee6]">
                                Stay here
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default GoDeeper;