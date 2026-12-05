import { Dot } from "@/component/common";
import ConversationOpenerCard from "@/component/conversationOpenerCard";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

/* ------------------------------ tab data ------------------------------ */
// Edit this array to add, remove or reorder tabs.
const DEPTH_TABS = [
    { id: "light", label: "Light", dotColor: "sky" },
    { id: "warm", label: "Warm", dotColor: "ember" },
    { id: "candid", label: "Candid", dotColor: "lagoon" },
    { id: "deep", label: "Deep", dotColor: "berry" },
] as const;

type DepthId = (typeof DEPTH_TABS)[number]["id"];

// Content for each tab. Keys must match the ids above.
const OPENERS: Record<
    DepthId,
    { label: string; quote: string; description: string }
> = {
    light: {
        label: "Warm table · 2 people",
        quote: "What small ritual makes a hard week feel softer?",
        description:
            "You'll meet one person as an orb. Take turns, skip anytime, and stay only as long as it feels good.",
    },
    warm: {
        label: "Cozy evening · 3 people",
        quote: "Who's someone that always makes you feel at home?",
        description: "A friendly question that brings people closer.",
    },
    candid: {
        label: "Open table · 4 people",
        quote: "What's something you've changed your mind about lately?",
        description: "Honest, but still easy to answer.",
    },
    deep: {
        label: "Quiet corner · 2 people",
        quote: "What are you most afraid of losing?",
        description: "A heavier question. Best when trust is already there.",
    },
};

/* ------------------------------ tab pills ----------------------------- */
function DepthPills({
    value,
    onChange,
}: {
    value: DepthId;
    onChange: (id: DepthId) => void;
}) {
    return (
        <View>
            <Text className="text-[#ACA7CB] px-5 py-3 ">Depth</Text>
            <View className="flex-row flex-wrap justify-between px-5 ">
                {DEPTH_TABS.map((tab) => {
                    const active = tab.id === value;
                    return (
                        <Pressable
                            key={tab.id}
                            onPress={() => onChange(tab.id)}
                            accessibilityRole="tab"
                            accessibilityState={{ selected: active }}
                            className={`flex-row items-center self-start rounded-full px-3 py-2 border ${active
                                ? "bg-[#3D3170] border-white/40"
                                : "bg-[#2E2551] border-white/10"
                                }`}
                        >
                            <Dot color={tab.dotColor} />
                            <Text
                                className={active ? "text-cream font-bold" : "text-cream/70"}
                            >
                                {tab.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

/* -------------------------------- screen ------------------------------ */
export default function Talk() {
    const [depth, setDepth] = useState<DepthId>("light");
    const opener = OPENERS[depth];

    return (
        <View>
            <DepthPills value={depth} onChange={setDepth} />

            <ConversationOpenerCard
                className="mx-5 mt-4"
                label={opener.label}
                quote={opener.quote}
                description={opener.description}
                onPressButton={() => {
                    // e.g. fetch a gentler opener for the current depth
                }}
            />
        </View>
    );
}