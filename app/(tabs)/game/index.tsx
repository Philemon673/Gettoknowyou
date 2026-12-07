import { ChevronLeftIcon } from "@/component/ChatParts";
import { colors, fonts, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    LayoutChangeEvent,
    Pressable,
    ScrollView,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, SvgProps } from "react-native-svg";

/**
 * Requires: npx expo install react-native-svg
 * All icons are 24x24 stroke icons. Change size/color through props.
 */

type IconProps = SvgProps & { size?: number; color?: string; strokeWidth?: number };

const base = (size: number, color: string, strokeWidth: number) => ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
});

/* ---------- shield ---------- */
export function ShieldIcon({
    size = 20,
    color = "#2EC4B6",
    strokeWidth = 1.8,
    ...rest
}: IconProps) {
    return (
        <Svg {...base(size, color, strokeWidth)} {...rest}>
            <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </Svg>
    );
}

/* ---------- arrow right ---------- */
export function ArrowRightIcon({
    size = 20,
    color = "#FFB347",
    strokeWidth = 1.8,
    ...rest
}: IconProps) {
    return (
        <Svg {...base(size, color, strokeWidth)} {...rest}>
            <Path d="M5 12h14" />
            <Path d="M12 5l7 7-7 7" />
        </Svg>
    );
}

/* ---------- flame ---------- */
export function FlameIcon({
    size = 20,
    color = "#FF7A3D",
    strokeWidth = 1.8,
    ...rest
}: IconProps) {
    return (
        <Svg {...base(size, color, strokeWidth)} {...rest}>
            <Path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </Svg>
    );
}

/* ---------- circular dark badge that holds an icon ---------- */
export function IconBadge({
    children,
    size = 40,
}: {
    children: React.ReactNode;
    size?: number;
}) {
    return (
        <View
            style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: "#2B2556",
                borderWidth: 1,
                borderColor: "#3A3370",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {children}
        </View>
    );
}



const W = 690;
const H = 450;

/* ---------- soft glow halo built from stacked circles ---------- */
function GlowDot({
    cx,
    cy,
    r,
    color,
    gradient,
    s,
}: {
    cx: number;
    cy: number;
    r: number;
    color: string;
    gradient?: [string, string];
    s: number;
}) {
    const layers = [2.2, 1.7, 1.3];
    return (
        <>
            {layers.map((k, i) => (
                <View
                    key={i}
                    style={{
                        position: "absolute",
                        left: (cx - r * k) * s,
                        top: (cy - r * k) * s,
                        width: r * k * 2 * s,
                        height: r * k * 2 * s,
                        borderRadius: r * k * s,
                        backgroundColor: color,
                        opacity: 0.03 + i * 0.015,
                    }}
                />
            ))}
            {gradient ? (
                <LinearGradient
                    colors={gradient}
                    start={{ x: 0.1, y: 0.9 }}
                    end={{ x: 0.9, y: 0.1 }}
                    style={{
                        position: "absolute",
                        left: (cx - r) * s,
                        top: (cy - r) * s,
                        width: r * 2 * s,
                        height: r * 2 * s,
                        borderRadius: r * s,
                    }}
                />
            ) : (
                <View
                    style={{
                        position: "absolute",
                        left: (cx - r) * s,
                        top: (cy - r) * s,
                        width: r * 2 * s,
                        height: r * 2 * s,
                        borderRadius: r * s,
                        backgroundColor: color,
                    }}
                />
            )}
        </>
    );
}

/* ---------- blurred bar: solid core + feathered edge layers ---------- */
function SoftBar({
    x,
    y,
    w,
    h,
    color,
    opacity,
    s,
}: {
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    opacity: number;
    s: number;
}) {
    const feather = [8, 5, 2.5];
    return (
        <>
            {feather.map((f, i) => (
                <View
                    key={i}
                    style={{
                        position: "absolute",
                        left: (x - f) * s,
                        top: (y - f) * s,
                        width: (w + f * 2) * s,
                        height: (h + f * 2) * s,
                        borderRadius: ((h + f * 2) / 2) * s,
                        backgroundColor: color,
                        opacity: opacity * (0.12 + i * 0.12),
                    }}
                />
            ))}
            <View
                style={{
                    position: "absolute",
                    left: x * s,
                    top: y * s,
                    width: w * s,
                    height: h * s,
                    borderRadius: (h / 2) * s,
                    backgroundColor: color,
                    opacity,
                }}
            />
        </>
    );
}

export function TiltedCardIllustration() {
    const [width, setWidth] = useState(0);
    const s = width / W;
    const onLayout = (e: LayoutChangeEvent) =>
        setWidth(e.nativeEvent.layout.width);

    return (
        <View
            onLayout={onLayout}
            style={{ width: "100%", aspectRatio: W / H, }}
        >
            {width > 0 && (
                <>
                    {/* subtle warm halo behind the card */}
                    <View
                        style={{
                            position: "absolute",
                            left: 148 * s,
                            top: 74 * s,
                            width: 390 * s,
                            height: 312 * s,
                            borderRadius: 60 * s,
                            backgroundColor: "#FFB347",
                            opacity: 0.05,
                            transform: [{ rotate: "-3deg" }],
                        }}
                    />

                    {/* the card */}
                    <View
                        style={{
                            position: "absolute",
                            left: 160 * s,
                            top: 82 * s,
                            width: 366 * s,
                            height: 296 * s,
                            borderRadius: 52 * s,
                            backgroundColor: palette.navy,
                            borderWidth: 3.5 * s,
                            borderColor: palette.gold,
                            transform: [{ rotate: "-3deg" }],
                            overflow: "hidden",
                        }}
                    >
                        {/* positions below are relative to the card */}
                        <SoftBar x={52} y={83} w={92} h={16} color="#B98B62" opacity={0.85} s={s} />
                        <SoftBar x={54} y={112} w={252} h={18} color="#7A7096" opacity={0.7} s={s} />
                        <SoftBar x={54} y={154} w={200} h={18} color="#7A7096" opacity={0.7} s={s} />
                        <SoftBar x={58} y={198} w={150} h={16} color="#7A7096" opacity={0.6} s={s} />
                    </View>

                    {/* glowing dots */}
                    <GlowDot cx={88} cy={86} r={24} color="#FF8556" s={s} />
                    <GlowDot cx={584} cy={106} r={20} color="#A97BFF" s={s} />
                    <GlowDot cx={112} cy={374} r={16} color="#4FD1C0" s={s} />
                    <GlowDot
                        cx={592}
                        cy={346}
                        r={28}
                        color="#FFA45C"
                        gradient={["#FF9A5A", "#FFC27A"]}
                        s={s}
                    />
                </>
            )}
        </View>
    );
}

const GameStarter = () => {
    const router = useRouter();

    const onBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/");
        }
    };

    const onSetup = () => {
        router.push("/game/roles");
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
            <ScrollView contentContainerClassName="pb-15">
                <View className="flex-row items-center gap-3 px-4 py-3">
                    <Pressable
                        onPress={onBack}
                        accessibilityRole="button"
                        accessibilityLabel="Back"
                        className="size-10 items-center justify-center rounded-full bg-muted active:opacity-80"
                    >
                        <ChevronLeftIcon size={22} />
                    </Pressable>
                </View>
                <View className="px-5"><TiltedCardIllustration /></View>
                <View className="px-5 items-center">
                    <Text
                        className="mt-6 text-[34px] text-cream"
                        style={{ fontFamily: fonts.display }}
                    >
                        Truth or Dare
                    </Text>
                </View>
                <View className="px-5 py-2">
                    <Text
                        className="text-[#C8C2E7] text-[17px]"
                        style={{ fontFamily: fonts.sansLight }}
                    >
                        A game that asks the questions, so nobody
                    </Text>
                    <Text
                        className="text-[#C8C2E7] text-[17px] text-center mt-1"
                        style={{ fontFamily: fonts.sansLight }}
                    >
                        has to.
                    </Text>
                </View>
                <View className="flex-col gap-6 px-5 py-3">
                    <View className="flex-row items-center gap-3">
                        <IconBadge>
                            <ShieldIcon />
                        </IconBadge>
                        <Text
                            className="flex-1 text-[15px] text-cream"
                            style={{ fontFamily: fonts.sans }}
                        >
                            Everyone sets their own limits, privately.
                        </Text>
                    </View>

                    <View className="flex-row items-center gap-3">
                        <IconBadge>
                            <ArrowRightIcon />
                        </IconBadge>
                        <Text
                            className="flex-1 text-[15px] text-cream"
                            style={{ fontFamily: fonts.sans }}
                        >
                            Everyone sets their own limits, privately.
                        </Text>
                    </View>

                    <View className="flex-row items-center gap-3">
                        <IconBadge>
                            <FlameIcon />
                        </IconBadge>
                        <Text
                            className="flex-1 text-[15px] text-cream"
                            style={{ fontFamily: fonts.sans }}
                        >
                            Everyone sets their own limits, privately.
                        </Text>
                    </View>
                </View>
                <View className="px-5 py-3">
                    <Pressable
                        onPress={onSetup}
                        className="mt-6 items-center justify-center rounded-full active:opacity-80 "
                        style={{ backgroundColor: colors.primary, height: 54 }}
                    >
                        <Text className="text-[16px] font-medium text-[#1B1030]"
                            style={{ fontFamily: fonts.sansSemibold }}>Set up the game</Text>
                    </Pressable>
                </View>
                <View className="px-5 py-2 items-center">
                    <Text
                        className="text-[15px] text-[#FFF7EC]"
                        style={{ fontFamily: fonts.sansLight }}
                    >How it works</Text>
                </View>

                <View className="px-5 py-2 items-center">
                    <Text
                        className="text-[12px] text-lagoon"
                        style={{ fontFamily: fonts.sansMedium }}
                    >Anyone can stop at any time .</Text>
                </View>
            </ScrollView>
        </SafeAreaView>

    )
}

export default GameStarter