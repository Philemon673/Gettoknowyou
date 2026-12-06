import OrbsLoader from "@/component/OrbsLoader";
import { glow, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo } from "react";
import { Pressable, Text, useWindowDimensions, View, type TextStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from "react-native-svg";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

const ShieldIcon = ({ color = palette.lagoon, size = 16 }: { color?: string; size?: number }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" fill={color} />
    </Svg>
);

const StarIcon = ({ color = palette.night, size = 22 }: { color?: string; size?: number }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 2.8l2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.6l6.4-.9z"
            fill={color}
            stroke={color}
            strokeWidth={1.5}
            strokeLinejoin="round"
        />
    </Svg>
);

export interface EnjoyConversationScreenProps {
    title?: string;
    note?: string;
    sparkLabel?: string;
    declineLabel?: string;
    /** Private yes. Nothing is shared unless the other person also says yes. */
    onLightSpark: () => void;
    /** Private no. The other person is never told. */
    onNotThisTime: () => void;
    disabled?: boolean;
}

/**
 * "Did you enjoy this conversation?" screen.
 * A component for your route file: render it inside app/.../enjoy.tsx.
 */
const EnjoyConversationScreen = ({
    title = "Did you enjoy this conversation?",
    note = "Only if you both do will anything be shared.",
    sparkLabel = "Light a spark",
    declineLabel = "Not this time",
    onLightSpark,
    onNotThisTime,
    disabled = false,
}: EnjoyConversationScreenProps) => {
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    // Each orb is about 44% of the screen width, capped for tablets
    const orbSize = Math.min(Math.round(width * 0.44), 190);

    return (
        <View className="flex-1 bg-background" style={{ paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 16) }}>
            {/* soft light behind the orbs */}
            <LinearGradient
                pointerEvents="none"
                colors={["rgba(155,107,255,0.16)", "rgba(255,200,87,0.06)", "rgba(21,18,46,0)"]}
                style={{ position: "absolute", top: 0, left: 0, right: 0, height: "62%" }}
            />

            <View className="flex-1 px-6">
                {/* orbs */}
                <View className="flex-[1.25] items-center justify-end">
                    <OrbsLoader size={orbSize} />
                </View>

                {/* question */}
                <View className="mt-16 items-center gap-4">
                    <Text
                        accessibilityRole="header"
                        className="text-center text-[32px] leading-[40px] font-display text-cream"
                        style={trim}
                    >
                        {title}
                    </Text>
                    <View className="flex-row items-center gap-2">
                        <ShieldIcon />
                        <Text className="shrink text-[14px] leading-[20px] font-sans-medium text-safe" style={trim}>
                            {note}
                        </Text>
                    </View>
                </View>

                <View className="flex-1" />

                {/* actions */}
                <View className="items-center gap-3">
                    <View className="relative w-full">
                        {!disabled ? (
                            <View
                                pointerEvents="none"
                                style={{
                                    position: "absolute",
                                    top: -22,
                                    bottom: -22,
                                    left: -18,
                                    right: -18,
                                }}
                            >
                                <Svg
                                    width="100%"
                                    height="100%"
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                >
                                    <Defs>
                                        <RadialGradient
                                            id="sparkGlow"
                                            cx="50%"
                                            cy="50%"
                                            r="50%"
                                        >
                                            <Stop
                                                offset="0"
                                                stopColor={palette.ember}
                                                stopOpacity="0.7"
                                            />
                                            <Stop
                                                offset="0.45"
                                                stopColor={palette.ember}
                                                stopOpacity="0.35"
                                            />
                                            <Stop
                                                offset="0.75"
                                                stopColor={palette.ember}
                                                stopOpacity="0.1"
                                            />
                                            <Stop
                                                offset="1"
                                                stopColor={palette.ember}
                                                stopOpacity="0"
                                            />
                                        </RadialGradient>
                                    </Defs>
                                    <Rect
                                        x="0"
                                        y="0"
                                        width="100"
                                        height="100"
                                        rx="50"
                                        fill="url(#sparkGlow)"
                                    />
                                </Svg>
                            </View>
                        ) : null}
                        <Pressable
                            onPress={onLightSpark}
                            disabled={disabled}
                            accessibilityRole="button"
                            accessibilityLabel={sparkLabel}
                            className={`h-16 w-full flex-row items-center justify-center gap-3 rounded-full bg-primary active:opacity-90 ${
                                disabled ? "opacity-60" : ""
                            }`}
                            style={glow(palette.ember, 0.6, 24)}
                        >
                            <StarIcon />
                            <Text className="text-[19px] leading-[24px] font-sans-bold text-night" style={trim}>
                                {sparkLabel}
                            </Text>
                        </Pressable>
                    </View>

                    <Pressable
                        onPress={onNotThisTime}
                        disabled={disabled}
                        accessibilityRole="button"
                        accessibilityLabel={declineLabel}
                        className="h-12 items-center justify-center px-6 active:opacity-60"
                    >
                        <Text className="text-[16px] leading-[22px] font-sans-medium text-muted-foreground" style={trim}>
                            {declineLabel}
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
};

export default memo(EnjoyConversationScreen);

