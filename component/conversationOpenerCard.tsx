import { glow, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo, type ReactNode } from "react";
import {
    Pressable,
    Text,
    View,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from "react-native";
import Svg, { Path } from "react-native-svg";

/**
 * Custom fonts (DM Sans, Fraunces) carry extra built-in ascent and descent.
 * On Android that shows up as empty space above and below every line, and on
 * iOS a missing line-height does the same. Every Text below therefore sets an
 * explicit line height, and this style removes Android's extra font padding.
 */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

/** Lavender for supporting text on the Dusk card (matches the design). */
const MIST = "#c9c0e8";

/*  Orbs                                                                       */

export interface OrbConfig {
    /** Gradient stops for the orb. */
    colors: [string, string, ...string[]];
    /** Solid fallback behind the gradient (gives iOS a surface for the glow). */
    base: string;
    /** Glow color, opacity and blur radius. */
    glowColor: string;
    glowOpacity?: number;
    glowRadius?: number;
    /** Gradient direction, 0–1 in both axes. */
    start?: { x: number; y: number };
    end?: { x: number; y: number };
}

export interface GradientOrbsProps {
    size?: number;
    overlap?: number;
    /** Left orb first, right orb on top. */
    orbs?: [OrbConfig, OrbConfig];
}

const DEFAULT_ORBS: [OrbConfig, OrbConfig] = [
    {
        colors: ["#ff8e3c", "#ffc857", "#f2a0b8"],
        base: "#ffa24f",
        glowColor: "#ff9a3d",
        glowOpacity: 0.35,
        glowRadius: 8,
        start: { x: 0.1, y: 0.1 },
        end: { x: 0.9, y: 0.9 },
    },
    {
        colors: [palette.lagoon, "#7c8cf0"],
        base: "#4cc4c8",
        glowColor: "#5fb4f0",
        glowOpacity: 0.7,
        glowRadius: 10,
        start: { x: 0.2, y: 0 },
        end: { x: 0.8, y: 1 },
    },
];

/** Two overlapping glowing orbs, the right one on top. */
export const GradientOrbs = memo(
    ({ size = 32, overlap = 7, orbs = DEFAULT_ORBS }: GradientOrbsProps) => (
        <View className="flex-row items-center" accessible={false}>
            {orbs.map((orb, index) => (
                <View
                    key={index}
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        marginLeft: index === 0 ? 0 : -overlap,
                        backgroundColor: orb.base,
                        ...glow(orb.glowColor, orb.glowOpacity ?? 0.5, orb.glowRadius ?? 8),
                    }}
                >
                    <LinearGradient
                        colors={orb.colors}
                        start={orb.start ?? { x: 0, y: 0 }}
                        end={orb.end ?? { x: 1, y: 1 }}
                        style={{ flex: 1, borderRadius: size / 2 }}
                    />
                </View>
            ))}
        </View>
    ),
);
GradientOrbs.displayName = "GradientOrbs";

/*  Sparkle icon                                                               */

export interface SparkleIconProps {
    color?: string;
    size?: number;
}

/** Four-point sparkle, outline only. */
export const SparkleIcon = ({ color = palette.night, size = 18 }: SparkleIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
        />
    </Svg>
);

/*  Card                                                                       */

export interface ConversationOpenerCardProps {
    /** Small line at the top left, e.g. "Warm table · 2 people" */
    label: string;
    /** The opener. Shown inside quotes. */
    quote: string;
    /** Supporting text under the quote. */
    description: string;
    /** Text on the button. Pass `null` to hide the button entirely. */
    buttonLabel?: string | null;
    onPressButton?: () => void;
    /** Replace the default sparkle icon in the button. Pass `null` for none. */
    buttonIcon?: ReactNode | null;
    /** Replace the default orbs in the top right. Pass `null` for none. */
    accessory?: ReactNode | null;
    /** Extra classes for the outer container (NativeWind). */
    className?: string;
    /** Extra styles for the outer container. */
    style?: StyleProp<ViewStyle>;
    testID?: string;
}

const ConversationOpenerCard = ({
    label,
    quote,
    description,
    buttonLabel = "Suggest a gentler opener",
    onPressButton,
    buttonIcon,
    accessory,
    className = "",
    style,
    testID,
}: ConversationOpenerCardProps) => (
    <View
        testID={testID}
        className={`rounded-3xl bg-dusk p-6 ${className}`}
        style={[glow(palette.cream, 0.12, 24), style]}
    >
        {/* Header row: exactly as tall as the orbs, label centred against them */}
        <View className="min-h-8 flex-row items-center justify-between gap-4">
            <Text
                className="flex-1 text-[14px] leading-[18px] font-sans-medium text-honey"
                style={trim}
            >
                {label}
            </Text>
            {accessory === undefined ? <GradientOrbs size={32} /> : accessory}
        </View>

        <Text
            className="mt-5 text-[24px] leading-[30px] font-display text-cream"
            style={trim}
        >{`"${quote}"`}</Text>

        <Text
            className="mt-4 text-[16px] leading-[22px] font-sans"
            style={[trim, { color: MIST }]}
        >
            {description}
        </Text>

        {buttonLabel ? (
            <Pressable
                onPress={onPressButton}
                disabled={!onPressButton}
                accessibilityRole="button"
                accessibilityLabel={buttonLabel}
                className="mt-6 h-12 flex-row items-center gap-3 self-start rounded-full bg-accent px-5 active:opacity-80"
                style={glow(palette.orchid, 0.45, 16)}
            >
                {buttonIcon === undefined ? <SparkleIcon /> : buttonIcon}
                <Text
                    className="text-[16px] leading-[20px] font-sans-medium text-night"
                    style={trim}
                >
                    {buttonLabel}
                </Text>
            </Pressable>
        ) : null}
    </View>
);

export default memo(ConversationOpenerCard);