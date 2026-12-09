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
import Svg, { Defs, LinearGradient as SvgGradient, Path, Circle, Stop } from "react-native-svg";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

/** Lavender used for the small header label. */
const HEADER_LABEL = "#aca7cb";

/* -------------------------------------------------------------------------- */
/*  Brand mark (two overlapping lights with a honey overlap)                   */
/* -------------------------------------------------------------------------- */

export const LogoMark = memo(({ width = 30 }: { width?: number }) => {
    const height = (width * 20) / 30;
    return (
        <Svg width={width} height={height} viewBox="0 0 30 20" accessible={false}>
            <Defs>
                <SvgGradient id="lmL" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#ff9566" />
                    <Stop offset="1" stopColor="#ff6a33" />
                </SvgGradient>
                <SvgGradient id="lmR" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#b793ff" />
                    <Stop offset="1" stopColor="#8556f0" />
                </SvgGradient>
            </Defs>
            <Circle cx={10} cy={10} r={10} fill="url(#lmL)" />
            <Circle cx={20} cy={10} r={10} fill="url(#lmR)" fillOpacity={0.92} />
            <Path d="M15 1.34 A10 10 0 0 1 15 18.66 A10 10 0 0 1 15 1.34 Z" fill="#f0bd62" />
        </Svg>
    );
});
LogoMark.displayName = "LogoMark";

/* -------------------------------------------------------------------------- */
/*  Header                                                                     */
/* -------------------------------------------------------------------------- */

export interface RecapHeaderProps {
    wordmark?: string;
    label?: string;
    className?: string;
}

export const RecapHeader = memo(
    ({ wordmark = "get to know you", label = "Tonight's table", className = "" }: RecapHeaderProps) => (
        <View className={`flex-row items-center justify-between ${className}`}>
            <View className="flex-row items-center gap-3">
                <LogoMark />
                <Text className="text-[18px] leading-[24px] font-display text-cream" style={trim}>
                    {wordmark}
                </Text>
            </View>
            <Text className="text-[14px] leading-[18px] font-sans-medium" style={[trim, { color: HEADER_LABEL }]}>
                {label}
            </Text>
        </View>
    ),
);
RecapHeader.displayName = "RecapHeader";

/* -------------------------------------------------------------------------- */
/*  Small pieces that sit on the right side of a block                         */
/* -------------------------------------------------------------------------- */

const ORB = 32;
const ORB_OVERLAP = 8;

const ORB_GRADIENTS: [string, string][] = [
    ["#f2784a", "#d94f7c"],
    ["#9b6bff", "#7fb0ff"],
    ["#2ec4b6", "#15122e"],
];

/** Three overlapping gradient orbs, the last one on top. */
export const OrbTrio = memo(() => (
    <View className="flex-row items-center" accessible={false}>
        {ORB_GRADIENTS.map((colors, i) => (
            <LinearGradient
                key={i}
                colors={colors}
                start={{ x: 0.1, y: 0.1 }}
                end={{ x: 0.9, y: 0.9 }}
                style={{
                    width: ORB,
                    height: ORB,
                    borderRadius: ORB / 2,
                    marginLeft: i === 0 ? 0 : -ORB_OVERLAP,
                }}
            />
        ))}
    </View>
));
OrbTrio.displayName = "OrbTrio";

export const ArrowRightIcon = ({ color = palette.night, size = 24 }: { color?: string; size?: number }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M4 12h16M13 5l7 7-7 7" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

/* -------------------------------------------------------------------------- */
/*  A colour block                                                             */
/* -------------------------------------------------------------------------- */

export interface RecapBlockProps {
    label: string;
    title: string;
    /** Background colour of the block. */
    color: string;
    /** Something on the right: orbs, an arrow. */
    accessory?: ReactNode;
    /** Makes the whole block tappable. */
    onPress?: () => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}

export const RecapBlock = memo(
    ({ label, title, color, accessory, onPress, className = "", style, testID }: RecapBlockProps) => {
        const content = (
            <>
                <View className="flex-1">
                    <Text className="text-[15px] leading-[20px] font-sans text-night" style={trim}>
                        {label}
                    </Text>
                    <Text className="mt-2 text-[28px] leading-[34px] font-display text-night" style={trim}>
                        {title}
                    </Text>
                </View>
                {accessory ? <View className="ml-4">{accessory}</View> : null}
            </>
        );

        const base = `flex-row items-center rounded-4xl p-6 ${className}`;
        const styles = [{ backgroundColor: color }, glow(color, 0.3, 24), style];

        return onPress ? (
            <Pressable
                testID={testID}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={`${label}. ${title}`}
                className={`${base} active:opacity-90`}
                style={styles}
            >
                {content}
            </Pressable>
        ) : (
            <View testID={testID} accessible accessibilityLabel={`${label}. ${title}`} className={base} style={styles}>
                {content}
            </View>
        );
    },
);
RecapBlock.displayName = "RecapBlock";

/* -------------------------------------------------------------------------- */
/*  The recap                                                                  */
/* -------------------------------------------------------------------------- */

export interface GameRecapProps {
    /** Number of rounds played, e.g. 12. */
    rounds: number;
    /** e.g. "Funniest dare: Tunde". Always positive, never about who skipped. */
    highlight: string;
    /** e.g. "Deepest moment: Level 3". */
    deepest: string;
    onPlayAgain: () => void;
    headerLabel?: string;
    className?: string;
    style?: StyleProp<ViewStyle>;
}

/**
 * Game Night recap. Made to be screenshotted and shared.
 * It is a component: put it on a Night background, inside your screen.
 * Side margins are 36dp as in the design, change them with `className`.
 */
const GameRecap = ({
    rounds,
    highlight,
    deepest,
    onPlayAgain,
    headerLabel,
    className = "",
    style,
}: GameRecapProps) => (
    <View className={`flex-1 px-9 ${className}`} style={style}>
        <RecapHeader label={headerLabel} className="pt-4" />

        <View className="flex-1 justify-center gap-4">
            <RecapBlock
                label="Around the light"
                title={`${rounds} rounds`}
                color={palette.honey}
                accessory={<OrbTrio />}
            />
            <RecapBlock label="Table highlight" title={highlight} color={palette.orchid} />
            <RecapBlock label="Warmest stretch" title={deepest} color={palette.lagoon} />
            <RecapBlock
                label="Same table or new?"
                title="Play again?"
                color={palette.ember}
                accessory={<ArrowRightIcon />}
                onPress={onPlayAgain}
            />
        </View>
    </View>
);

export default memo(GameRecap);

/* Usage:

<View className="flex-1 bg-background">   // wrap in your screen's safe area
    <GameRecap
        rounds={12}
        highlight="Funniest dare: Tunde"
        deepest="Deepest moment: Level 3"
        onPlayAgain={() => {}}
    />
</View>
*/