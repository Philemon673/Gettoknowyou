import { glow, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo } from "react";
import {
    Pressable,
    Text,
    TextInput,
    View,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

/**
 * Custom fonts add extra ascent and descent. Every Text sets an explicit line
 * height, and this style removes Android's extra font padding.
 */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

export type GradientStops = [string, string, ...string[]];

export interface ChatMessage {
    id: string;
    from: "me" | "them";
    text: string;
}

/* -------------------------------------------------------------------------- */
/*  Icons                                                                      */
/* -------------------------------------------------------------------------- */

interface IconProps {
    color?: string;
    size?: number;
}

export const ChevronLeftIcon = ({ color = palette.cream, size = 20 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M15 5l-7 7 7 7" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ArrowRightIcon = ({ color = palette.night, size = 20 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const SparkleIcon = ({ color = palette.night, size = 14 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"
            stroke={color}
            strokeWidth={2.2}
            strokeLinejoin="round"
            strokeLinecap="round"
        />
    </Svg>
);

/* -------------------------------------------------------------------------- */
/*  Orb avatar                                                                 */
/* -------------------------------------------------------------------------- */

export interface ChatAvatarProps {
    colors: GradientStops;
    size?: number;
}

/** Soft gradient avatar with a gentle glow. Never a photo. */
export const ChatAvatar = memo(({ colors, size = 36 }: ChatAvatarProps) => (
    <View
        accessible={false}
        style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors[0],
            ...glow(colors[colors.length - 1], 0.4, 8),
        }}
    >
        <LinearGradient
            colors={colors}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={{ flex: 1, borderRadius: size / 2 }}
        />
    </View>
));
ChatAvatar.displayName = "ChatAvatar";

/* -------------------------------------------------------------------------- */
/*  Time ring: a thin ring around the partner's avatar that slowly fills       */
/* -------------------------------------------------------------------------- */

export interface TimeRingAvatarProps {
    colors: GradientStops;
    /** 0 to 1. How much of the first chat's time box has passed. No numbers shown. */
    progress?: number;
    size?: number;
}

export const TimeRingAvatar = memo(({ colors, progress = 0.6, size = 52 }: TimeRingAvatarProps) => {
    const stroke = 3;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const p = Math.min(Math.max(progress, 0), 1);

    return (
        <View accessible={false} style={{ width: size, height: size }} className="items-center justify-center">
            <Svg width={size} height={size} style={{ position: "absolute" }}>
                <Circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,247,236,0.15)" strokeWidth={stroke} fill="none" />
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    stroke={palette.honey}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={`${c * p} ${c}`}
                    rotation={-90}
                    origin={`${size / 2}, ${size / 2}`}
                    fill="none"
                />
            </Svg>
            <ChatAvatar colors={colors} size={size - 12} />
        </View>
    );
});
TimeRingAvatar.displayName = "TimeRingAvatar";

/* -------------------------------------------------------------------------- */
/*  Header                                                                     */
/* -------------------------------------------------------------------------- */

export interface ChatHeaderProps {
    partnerName: string;
    partnerColors: GradientStops;
    youColors: GradientStops;
    progress?: number;
    stepAwayLabel?: string;
    /** Pass the top safe-area inset so the bar sits under the status bar. */
    topInset?: number;
    onBack?: () => void;
    onStepAway?: () => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
}

export const ChatHeader = memo(
    ({
        partnerName,
        partnerColors,
        youColors,
        progress = 0.6,
        stepAwayLabel = "Step away",
        topInset = 0,
        onBack,
        onStepAway,
        className = "",
        style,
    }: ChatHeaderProps) => (
        <View
            className={`flex-row items-center justify-between gap-3 bg-dusk px-4 pb-3 ${className}`}
            style={[{ paddingTop: topInset + 12 }, style]}
        >
            <Pressable
                onPress={onBack}
                accessibilityRole="button"
                accessibilityLabel="Back"
                className="size-10 items-center justify-center rounded-full bg-muted active:opacity-80"
            >
                <ChevronLeftIcon />
            </Pressable>

            <View className="flex-1 flex-row items-center justify-center gap-3">
                <View className="flex-row items-center gap-2">
                    <ChatAvatar colors={youColors} size={32} />
                    <Text className="text-[14px] leading-[18px] font-sans-medium text-cream" style={trim}>
                        You
                    </Text>
                </View>
                <View className="flex-row items-center gap-2">
                    <TimeRingAvatar colors={partnerColors} progress={progress} />
                    <Text
                        numberOfLines={1}
                        className="shrink text-[20px] leading-[26px] font-display text-cream"
                        style={trim}
                    >
                        {partnerName}
                    </Text>
                </View>
            </View>

            <Pressable
                onPress={onStepAway}
                accessibilityRole="button"
                accessibilityLabel={stepAwayLabel}
                className="h-10 items-center justify-center rounded-full bg-muted px-5 active:opacity-80"
            >
                <Text className="text-[14px] leading-[18px] font-sans-medium text-cream" style={trim}>
                    {stepAwayLabel}
                </Text>
            </Pressable>
        </View>
    ),
);
ChatHeader.displayName = "ChatHeader";

/* -------------------------------------------------------------------------- */
/*  Message bubble                                                             */
/* -------------------------------------------------------------------------- */

export interface MessageBubbleProps {
    message: ChatMessage;
    /** Used for the screen reader label of the other person's messages. */
    partnerName?: string;
}

export const MessageBubble = memo(({ message, partnerName = "They" }: MessageBubbleProps) => {
    const mine = message.from === "me";
    return (
        <View className={`flex-row ${mine ? "justify-end" : "justify-start"}`}>
            <View
                accessible
                accessibilityLabel={`${mine ? "You" : partnerName} said: ${message.text}`}
                className={`max-w-[78%] rounded-3xl px-5 py-5 ${mine ? "bg-primary" : "bg-dusk"}`}
                style={mine ? glow(palette.ember, 0.45, 18) : undefined}
            >
                <Text
                    className={`text-[17px] leading-[26px] font-sans-medium ${mine ? "text-night" : "text-cream"}`}
                    style={trim}
                >
                    {message.text}
                </Text>
            </View>
        </View>
    );
});
MessageBubble.displayName = "MessageBubble";

/* -------------------------------------------------------------------------- */
/*  Whisper card: a private suggestion from the helper. Only this person sees. */
/* -------------------------------------------------------------------------- */

export interface WhisperCardProps {
    text: string;
    label?: string;
    onSend?: () => void;
    onEdit?: () => void;
    onDismiss?: () => void;
    className?: string;
}

export const WhisperCard = memo(
    ({ text, label = "Whisper", onSend, onEdit, onDismiss, className = "" }: WhisperCardProps) => (
        <View className={`rounded-3xl bg-dusk p-5 ${className}`}>
            <View className="flex-row items-center gap-3">
                <View className="h-7 flex-row items-center gap-1.5 rounded-full bg-accent px-3">
                    <SparkleIcon />
                    <Text className="text-[13px] leading-[16px] font-sans-medium text-night" style={trim}>
                        {label}
                    </Text>
                </View>
                <Text className="flex-1 text-[16px] leading-[22px] font-sans text-cream" style={trim}>
                    {text}
                </Text>
            </View>

            <View className="mt-4 flex-row items-center gap-3">
                <Pressable
                    onPress={onSend}
                    accessibilityRole="button"
                    accessibilityLabel="Send this suggestion"
                    className="h-11 items-center justify-center rounded-full bg-accent px-6 active:opacity-80"
                >
                    <Text className="text-[15px] leading-[20px] font-sans-bold text-night" style={trim}>
                        Send
                    </Text>
                </Pressable>
                <Pressable
                    onPress={onEdit}
                    accessibilityRole="button"
                    accessibilityLabel="Edit this suggestion"
                    className="h-11 items-center justify-center rounded-full bg-background px-6 active:opacity-80"
                >
                    <Text className="text-[15px] leading-[20px] font-sans-medium text-cream" style={trim}>
                        Edit
                    </Text>
                </Pressable>
                <Pressable
                    onPress={onDismiss}
                    accessibilityRole="button"
                    accessibilityLabel="Dismiss this suggestion"
                    className="h-11 items-center justify-center px-4 active:opacity-60"
                >
                    <Text className="text-[14px] leading-[18px] font-sans-medium text-muted-foreground" style={trim}>
                        Dismiss
                    </Text>
                </Pressable>
            </View>
        </View>
    ),
);
WhisperCard.displayName = "WhisperCard";

/* -------------------------------------------------------------------------- */
/*  Composer                                                                   */
/* -------------------------------------------------------------------------- */

export interface ChatComposerProps {
    value: string;
    onChangeText: (text: string) => void;
    onSend?: () => void;
    placeholder?: string;
    className?: string;
}

export const ChatComposer = memo(
    ({
        value,
        onChangeText,
        onSend,
        placeholder = "Say something gentle...",
        className = "",
    }: ChatComposerProps) => {
        const canSend = value.trim().length > 0;
        return (
            <View className={`h-14 flex-row items-center rounded-full bg-dusk pl-5 pr-2 ${className}`}>
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="rgba(255, 247, 236, 0.6)"
                    selectionColor={palette.ember}
                    returnKeyType="send"
                    onSubmitEditing={canSend ? onSend : undefined}
                    className="flex-1 text-[17px] font-sans-medium text-cream"
                    style={{ paddingVertical: 0 }}
                />
                <Pressable
                    onPress={onSend}
                    disabled={!canSend}
                    accessibilityRole="button"
                    accessibilityLabel="Send message"
                    className={`size-10 items-center justify-center rounded-full bg-primary active:opacity-80 ${
                        canSend ? "" : "opacity-60"
                    }`}
                >
                    <ArrowRightIcon />
                </Pressable>
            </View>
        );
    },
);
ChatComposer.displayName = "ChatComposer";