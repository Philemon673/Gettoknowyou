import { palette } from "@/constant/theme";
import React, { memo, useCallback, useState } from "react";
import { Modal, Pressable, Text, View, type TextStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Line, Rect } from "react-native-svg";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

/* ----------------------------------Shuffle icon (your XDotsIcon, with colours that match the design)---------------------------------------- */

type XDotsIconProps = {
    size?: number;
    color?: string; // stroke and dots
    fill?: string; // tint inside the square
    strokeWidth?: number;
};

export const XDotsIcon = ({
    size = 24,
    color = palette.orchid,
    fill = "none",
    strokeWidth = 1.5,
}: XDotsIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Rounded square */}
        <Rect x={1.5} y={1.5} width={21} height={21} rx={5} ry={5} fill={fill} stroke={color} strokeWidth={strokeWidth} />

        {/* X diagonals */}
        <Line x1={8} y1={8} x2={16} y2={16} stroke={color} strokeWidth={strokeWidth + 0.5} strokeLinecap="round" />
        <Line x1={16} y1={8} x2={8} y2={16} stroke={color} strokeWidth={strokeWidth + 0.5} strokeLinecap="round" />

        {/* Corner dots */}
        <Circle cx={8} cy={8} r={1.8} fill={color} />
        <Circle cx={16} cy={8} r={1.8} fill={color} />
        <Circle cx={8} cy={16} r={1.8} fill={color} />
        <Circle cx={16} cy={16} r={1.8} fill={color} />
    </Svg>
);

/* --------------------------------------Starter sentences------------------------------------ */

export const DEFAULT_IDEAS: string[] = [
    "Something I've been curious about lately is…",
    "I'd love to talk about…",
    "Tell me about a place you love…",
    "Lately I've been really into…",
    "A small thing that made my week better was…",
    "I'm new here and I'd love to know…",
    "Something I could talk about for hours is…",
    "Ask me about…",
];

/** Picks `count` different ideas at random. Avoids repeating the current set when it can. */
const pick = (pool: string[], count: number, current: string[] = []): string[] => {
    const n = Math.min(count, pool.length);
    let next: string[] = [];
    for (let attempt = 0; attempt < 6; attempt++) {
        const copy = [...pool];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        next = copy.slice(0, n);
        const same = next.length === current.length && next.every((t) => current.includes(t));
        if (!same || pool.length <= n) break;
    }
    return next;
};

/* ----------------------------------------Sheet content---------------------------------- */

export interface IdeaProps {
    /** The pool of starters to draw from. */
    ideas?: string[];
    /** How many ideas are shown at once. */
    count?: number;
    /** Called with the chosen sentence. Put it in the text box and let the person edit it. */
    onUse: (text: string) => void;
    className?: string;
}

const Idea = ({ ideas = DEFAULT_IDEAS, count = 3, onUse, className = "" }: IdeaProps) => {
    const insets = useSafeAreaInsets();
    // Start with the first few, in order. Shuffle picks new ones at random.
    const [shown, setShown] = useState<string[]>(() => ideas.slice(0, count));

    const shuffle = useCallback(() => setShown((current) => pick(ideas, count, current)), [ideas, count]);

    return (
        <View
            className={`rounded-t-3xl bg-dusk px-6 pt-4 ${className}`}
            style={{ paddingBottom: Math.max(insets.bottom, 8) + 24 }}
        >
            {/* drag handle */}
            <View className="mb-5 h-1 w-10 self-center rounded-full bg-cream/25" />

            <Text
                accessibilityRole="header"
                className="text-[22px] leading-[28px] font-display text-cream"
                style={trim}
            >
                A few ways to begin
            </Text>

            {/* idea cards */}
            <View className="mt-6 gap-[14px]">
                {shown.map((text) => (
                    <View
                        key={text}
                        className="min-h-[82px] flex-row items-center justify-between gap-4 rounded-3xl border border-accent/60 bg-accent/15 px-4 py-3"
                    >
                        <Text className="flex-1 text-[16px] leading-[22px] font-sans text-cream" style={trim}>
                            {text}
                        </Text>
                        <Pressable
                            onPress={() => onUse(text)}
                            accessibilityRole="button"
                            accessibilityLabel={`Use this idea: ${text}`}
                            className="h-12 min-w-[84px] items-center justify-center rounded-full bg-accent px-4 active:opacity-80"
                        >
                            <Text className="text-[14px] leading-[18px] font-sans-medium text-night" style={trim}>
                                Use this
                            </Text>
                        </Pressable>
                    </View>
                ))}
            </View>

            {/* shuffle */}
            <Pressable
                onPress={shuffle}
                accessibilityRole="button"
                accessibilityLabel="Shuffle ideas"
                className="mt-6 h-12 flex-row items-center justify-center gap-3 rounded-full bg-background active:opacity-80"
            >
                <XDotsIcon size={20} />
                <Text className="text-[17px] leading-[22px] font-sans-medium text-cream" style={trim}>
                    Shuffle ideas
                </Text>
            </Pressable>

            {/* reminder */}
            <View className="mt-2 h-6 items-center justify-center self-center rounded-full bg-background px-4">
                <Text className="text-[13px] leading-[16px] font-sans-medium text-accent" style={trim}>
                    Ideas only. You write the rest.
                </Text>
            </View>
        </View>
    );
};

export default memo(Idea);

/* ---------------------------------------Optional: the same content in a bottom sheet that slides up over a screen ----------------------------------- */

export interface IdeasSheetProps extends IdeaProps {
    visible: boolean;
    onClose: () => void;
}

export const IdeasSheet = ({ visible, onClose, onUse, ...rest }: IdeasSheetProps) => (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
        {/* tap outside to close */}
        <Pressable
            className="flex-1 justify-end bg-black/60"
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close ideas"
        >
            {/* this inner Pressable stops taps on the sheet from closing it */}
            <Pressable accessible={false} onPress={() => {}}>
                <Idea
                    {...rest}
                    onUse={(text) => {
                        onUse(text);
                        onClose();
                    }}
                />
            </Pressable>
        </Pressable>
    </Modal>
);




