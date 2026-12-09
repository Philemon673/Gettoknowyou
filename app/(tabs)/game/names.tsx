import { ChevronLeftIcon } from "@/component/ChatParts";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

/* ---------- Data ---------- */

const TOTAL_STEPS = 3;
const CURRENT_STEP = 2;
const INITIAL_PLAYERS = 4;
const MAX_PLAYERS = 12;

// Avatar gradients (cycled by player index)
const AVATAR_GRADIENTS: readonly [string, string, string][] = [
    ["#ff9d4d", "#ffc857", "#ff8a5c"],
    ["#8f8cff", "#b5b0ff", "#d8c878"],
    ["#2ec4b6", "#5fb4e6", "#8f8cff"],
    ["#ff8a45", "#ff6f61", "#b06bd8"],
];

const glow = {
    shadowColor: "#ff7a45",
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
} as const;

type Player = { id: number; name: string };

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

const Avatar = ({ index }: { index: number }) => {
    const colors = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
    return (
        <LinearGradient
            colors={colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                shadowColor: colors[0],
                shadowOpacity: 0.5,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 0 },
                elevation: 4,
            }}
        />
    );
};

type NameRowProps = {
    index: number;
    value: string;
    onChange: (text: string) => void;
};

const NameRow = ({ index, value, onChange }: NameRowProps) => (
    <View className="h-[52px] flex-row items-center gap-4 rounded-full bg-[#2a2350] px-4">
        <Avatar index={index} />
        <TextInput
            value={value}
            onChangeText={onChange}
            placeholder={`Name ${index + 1}`}
            placeholderTextColor="#9b92cc"
            accessibilityLabel={`Player ${index + 1} name`}
            maxLength={20}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            selectionColor="#ff7a45"
            className="h-full flex-1 p-0 text-[17px] font-sans text-cream"
        />
    </View>
);

/* ---------- Screen ---------- */

const PlayerNames = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const nextId = useRef(INITIAL_PLAYERS);
    const [players, setPlayers] = useState<Player[]>(
        Array.from({ length: INITIAL_PLAYERS }, (_, i) => ({ id: i, name: "" }))
    );

    const canAdd = players.length < MAX_PLAYERS;

    const updateName = (id: number, name: string) => {
        setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
    };

    const addPlayer = () => {
        if (!canAdd) return;
        const id = nextId.current++;
        setPlayers((prev) => [...prev, { id, name: "" }]);
    };

    const onNext = () => {
        // TODO: save names (empty ones fall back to "Player N") and go to step 3
        // router.push("/step-3");
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
            <View className="flex-1 px-6">


                {/* Header row */}
                <View className="mt-5 flex-row items-start gap-2">
                    <Pressable
                        onPress={() => router.back()}
                        accessibilityRole="button"
                        accessibilityLabel="Back"
                        className="size-12 items-center justify-center rounded-full bg-[#2a2350] active:opacity-80"
                    >
                        <ChevronLeftIcon size={22} />
                    </Pressable>
                    {/* Title */}
                    <View className="gap-2">
                        <Text className="text-[28px] font-display leading-[36px] text-cream">
                            Who's at the table?
                        </Text>
                        <Text className="text-[15px] font-sans text-[#b9aee6]">
                            First names or nicknames are plenty.
                        </Text>
                    </View>
                </View>



                {/* Names + add button */}
                <ScrollView
                    className="mt-8 flex-1"
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 16 }}
                >
                    <View className="gap-4">
                        {players.map((player, index) => (
                            <NameRow
                                key={player.id}
                                index={index}
                                value={player.name}
                                onChange={(text) => updateName(player.id, text)}
                            />
                        ))}
                    </View>

                    {canAdd ? (
                        <Pressable
                            onPress={addPlayer}
                            accessibilityRole="button"
                            accessibilityLabel="Add someone"
                            className="mt-5 h-12 flex-row items-center gap-2 px-6 active:opacity-70"
                        >
                            <Ionicons name="add" size={22} color="#b9aee6" />
                            <Text className="text-[16px] font-sans-medium text-[#b9aee6]">
                                Add someone
                            </Text>
                        </Pressable>
                    ) : null}
                </ScrollView>

                {/* Next button */}
                <View style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
                    <Pressable
                        onPress={() => router.push("/game/warnup")}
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

export default PlayerNames;