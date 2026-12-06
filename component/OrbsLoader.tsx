import { glow } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo, useEffect } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
    cancelAnimation,
    Easing,
    interpolate,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";

/**
 * OrbsLoader: two glowing orbs that drift left and right, overlapping a little
 * more, then a little less, with a honey glow where they meet.
 *
 * It is the brand's "two lights, one conversation" in motion. Use it for
 * splash moments, loading states and the "good chat" screen.
 *
 * Needs: react-native-reanimated and react-native-svg.
 */

/* ------------------------------------- Presets  ------------------------------------- */

export type OrbsLoaderVariant = "hero" | "md" | "sm";

/** Orb diameter in dp for each preset. */
export const ORB_SIZES: Record<OrbsLoaderVariant, number> = {
    hero: 140,
    md: 72,
    sm: 40,
};

/** How far the orbs rest into each other (fraction of the orb diameter). */
const BASE_OVERLAP = 0.08;

/* ------------------------------------------A single orb, drawn with radial gradients-------------------------------- */

interface OrbProps {
    size: number;
    side: "left" | "right";
}

const Orb = memo(({ size, side }: OrbProps) => {
    const left = side === "left";
    return (
        <View
            style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                overflow: "hidden",
                opacity: left ? 1 : 0.94,
            }}
        >
            <LinearGradient
                colors={
                    left
                        ? ["#ffc15c", "#ff9c47", "#ec6d4a"]
                        : ["#5cc2f2", "#8f78ff", "#9a5cf0"]
                }
                start={left ? { x: 0.2, y: 0.15 } : { x: 0.8, y: 0.15 }}
                end={left ? { x: 0.85, y: 0.9 } : { x: 0.15, y: 0.9 }}
                style={{ flex: 1 }}
            />
        </View>
    );
});
Orb.displayName = "Orb";

/** Soft honey light that sits over the place where the orbs meet. */
const MeetingGlow = memo(({ size }: { size: number }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
            <RadialGradient id="meet" cx="50%" cy="50%" rx="50%" ry="50%">
                <Stop offset="0" stopColor="#ffd884" stopOpacity="0.95" />
                <Stop offset="0.5" stopColor="#ffc857" stopOpacity="0.45" />
                <Stop offset="1" stopColor="#ffc857" stopOpacity="0" />
            </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" r="50" fill="url(#meet)" />
    </Svg>
));
MeetingGlow.displayName = "MeetingGlow";

/* -------------------------------------- Loader------------------------------------ */

export interface OrbsLoaderProps {
    /** "hero" is the big screen version, "md" and "sm" suit inline loading. */
    variant?: OrbsLoaderVariant;
    /** Overrides the preset. Orb diameter in dp. */
    size?: number;
    /** One full drift (left to right and back) takes 2 x this many ms. */
    duration?: number;
    /** How far each orb travels, as a fraction of its diameter. */
    travel?: number;
    /** Stop moving and rest in the middle. */
    paused?: boolean;
    className?: string;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}

const OrbsLoader = ({
    variant = "hero",
    size,
    duration = 2600,
    travel = 0.1,
    paused = false,
    className = "",
    style,
    testID,
}: OrbsLoaderProps) => {
    const d = size ?? ORB_SIZES[variant];
    const amplitude = d * travel;
    const reduceMotion = useReducedMotion();
    const still = paused || reduceMotion;

    // 0 -> 1 -> 0 ..., eased, forever
    const p = useSharedValue(0.5);

    useEffect(() => {
        cancelAnimation(p);
        if (still) {
            p.value = withTiming(0.5, { duration: 300 });
            return;
        }
        p.value = 0;
        p.value = withRepeat(
            withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
            -1,
            true,
        );
        return () => cancelAnimation(p);
    }, [still, duration, p]);

    const leftStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(p.value, [0, 1], [-amplitude, amplitude]) },
            { scale: interpolate(p.value, [0, 1], [1, 1.03]) },
        ],
    }));

    const rightStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(p.value, [0, 1], [amplitude, -amplitude]) },
            { scale: interpolate(p.value, [0, 1], [1.03, 1]) },
        ],
    }));

    // The glow brightens as the orbs overlap more
    const glowStyle = useAnimatedStyle(() => ({
        opacity: interpolate(p.value, [0, 1], [0.35, 0.95]),
        transform: [{ scale: interpolate(p.value, [0, 1], [0.8, 1.15]) }],
    }));

    const width = d * (2 - BASE_OVERLAP);
    const rightX = d * (1 - BASE_OVERLAP);

    return (
        <View
            testID={testID}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Two conversation lights drifting together"
            className={className}
            style={[{ width, height: d }, style]}
        >
            <Animated.View
                style={[
                    {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: d,
                        height: d,
                        borderRadius: d / 2,
                        backgroundColor: "#ff9c47",
                    },
                    glow("#ff9a3d", 0.45, d * 0.18),
                    leftStyle,
                ]}
            >
                <Orb size={d} side="left" />
            </Animated.View>

            <Animated.View
                style={[
                    {
                        position: "absolute",
                        left: rightX,
                        top: 0,
                        width: d,
                        height: d,
                        borderRadius: d / 2,
                        backgroundColor: "#8f78ff",
                    },
                    glow("#8f78ff", 0.45, d * 0.18),
                    rightStyle,
                ]}
            >
                <Orb size={d} side="right" />
            </Animated.View>

            <Animated.View
                pointerEvents="none"
                style={[
                    {
                        position: "absolute",
                        left: width / 2 - d * 0.6,
                        top: d / 2 - d * 0.6,
                        width: d * 1.2,
                        height: d * 1.2,
                    },
                    glowStyle,
                ]}
            >
                <MeetingGlow size={d * 1.2} />
            </Animated.View>
        </View>
    );
};

export default memo(OrbsLoader);