import { ChevronLeftIcon } from "@/component/ChatParts";
import { components, fonts, fontSize, glow, palette } from "@/constant/theme";
import { useRouter } from "expo-router";
import { memo, useRef, useState } from "react";
import {
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { IdeasSheet } from "./idea";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = { includeFontPadding: false };

/** Lavender for the counter, matching the design. */
const MIST = "#c9c0e8";

const SparkleIcon = ({ color = palette.night, size = 18 }: { color?: string; size?: number }) => (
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

const CheckIcon = ({
    color = "#55D6C2",
    size = 15,
}: {
    color?: string;
    size?: number;
}) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M5 12.5L10 17L19 7"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
const ChevronUpIcon = ({
    color = '#C9C0E8',
    size = 20,
}: {
    color?: string;
    size?: number;
}) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M6 14L12 8L18 14"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
const ShieldIcon = ({
    color = palette.lagoon,
    size = 25,
}: {
    color?: string;
    size?: number;
}) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const Topics = ['Books', 'Music', 'Food', 'Travel', 'Life'] as const;

const verificationOptions = [
    'Everyone verified',
    'Similar age',
    'Shared interests',
] as const;

const availabilityOptions = ['Tonight', '24 hours'] as const;

// 2. Reusable selection button
type OptionButtonProps = {
    label: string;
    selected: boolean;
    onPress: () => void;
};

const OptionButton = ({
    label,
    selected,
    onPress,
}: OptionButtonProps) => (
    <Pressable
        onPress={onPress}
        className={`flex-row items-center justify-center gap-2 rounded-full border-2 px-5 py-3.5 ${selected
            ? 'bg-[#39306A] border-[#F47B54]'
            : 'bg-[#29234F] border-transparent'
            }`}
    >
        {selected && label === 'Everyone verified' ? <CheckIcon /> : null}
        <Text className="text-white text-center font-sans-medium" style={trim}>
            {label}
        </Text>
    </Pressable>
);

// 3. Main component
type TopicPreferencesProps = {
    selectedVerification: string | null;
    onSelectVerification: (value: string) => void;
    selectedAvailability: string | null;
    onSelectAvailability: (value: string) => void;
};

const TopicPreferences = ({
    selectedVerification,
    onSelectVerification,
    selectedAvailability,
    onSelectAvailability,
}: TopicPreferencesProps) => {
    const [topicsOpen, setTopicsOpen] = useState(true);
    const [selectedTopic, setSelectedTopic] = useState('Books');

    return (
        <View className="mt-6 gap-7 px-5">

            {/* Add a topic */}
            <View className="gap-4">
                <Pressable
                    onPress={() => setTopicsOpen((open) => !open)}
                    accessibilityRole="button"
                    className="flex-row items-center justify-between"
                >
                    <Text className="text-white text-lg font-bold" style={trim}>
                        Add a topic
                    </Text>
                    <View style={{ transform: [{ rotate: topicsOpen ? '0deg' : '180deg' }] }}>
                        <ChevronUpIcon />
                    </View>
                </Pressable>

                {topicsOpen ? (
                    <View className="flex-row flex-wrap gap-2">
                        {Topics.map((topic) => (
                            <OptionButton
                                key={topic}
                                label={topic}
                                selected={selectedTopic === topic}
                                onPress={() => setSelectedTopic(topic)}
                            />
                        ))}
                    </View>
                ) : null}
            </View>

            {/* Who can say hi */}
            <View className="gap-4">
                <Text className="text-white text-lg font-bold">
                    Who can say hi
                </Text>

                <View className="flex-row flex-wrap gap-2">
                    {verificationOptions.map((option) => (
                        <OptionButton
                            key={option}
                            label={option}
                            selected={selectedVerification === option}
                            onPress={() => onSelectVerification(option)}
                        />
                    ))}
                </View>
            </View>

            {/* Open for */}
            <View className="gap-4">
                <Text className="text-white text-lg font-bold">
                    Open for
                </Text>

                <View className="flex-row gap-2">
                    {availabilityOptions.map((option) => (
                        <View key={option} className="flex-1">
                            <OptionButton
                                label={option}
                                selected={selectedAvailability === option}
                                onPress={() => onSelectAvailability(option)}
                            />
                        </View>
                    ))}
                </View>
            </View>

        </View>
    );
};

export interface RequestComposerProps {
    /** Controlled text. The person writes this themselves. */
    value: string;
    onChangeText: (text: string) => void;
    /** Called when "Need an idea?" is tapped. Open your ideas sheet here. */
    onNeedIdea?: () => void;
    placeholder?: string;
    ideaLabel?: string;
    maxLength?: number;
    /** Extra classes for the outer card (NativeWind). */
    className?: string;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}

export const RequestComposer = memo(
    ({
        value,
        onChangeText,
        onNeedIdea,
        placeholder = "I just moved here and I'm looking for someone to talk about…",
        ideaLabel = "Need an idea?",
        maxLength = 200,
        className = "",
        style,
        testID,
    }: RequestComposerProps) => {
        const inputRef = useRef<TextInput>(null);
        const [focused, setFocused] = useState(false);

        return (
            // Tapping anywhere on the card puts the cursor in the text box
            <Pressable
                testID={testID}
                onPress={() => inputRef.current?.focus()}
                accessible={false}
                className={`min-h-[180px] rounded-3xl bg-dusk p-4 ${className}`}
                style={[
                    // Always 2px so the card never changes size when focus changes
                    { borderWidth: 2, borderColor: focused ? palette.orchid : "transparent" },
                    style,
                ]}
            >
                <TextInput
                    ref={inputRef}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder={placeholder}
                    placeholderTextColor="rgba(255, 247, 236, 0.1)"
                    selectionColor={palette.ember}
                    maxLength={maxLength}
                    multiline
                    textAlignVertical="top"
                    scrollEnabled={false}
                    accessibilityLabel="Your request, in your own words"
                    className="min-h-[96px] flex-1 text-[17px] leading-[26px] font-sans text-cream"
                    style={[trim, { paddingTop: 0, paddingBottom: 0 }]}
                />

                <View className="mt-3 flex-row items-center justify-between">
                    <Pressable
                        onPress={onNeedIdea}
                        accessibilityRole="button"
                        accessibilityLabel={ideaLabel}
                        className="h-12 flex-row items-center gap-2 rounded-full bg-accent px-5 active:opacity-80"
                        style={glow(palette.orchid, 0.5, 16)}
                    >
                        <SparkleIcon />
                        <Text className="text-[15px] leading-[20px] font-sans-medium text-night" style={trim}>
                            {ideaLabel}
                        </Text>
                    </Pressable>

                    <Text
                        accessibilityLabel={`${value.length} of ${maxLength} characters`}
                        className="text-[14px] leading-[18px] font-sans-medium"
                        style={[trim, { color: MIST }]}
                    >
                        {value.length} / {maxLength}
                    </Text>
                </View>
            </Pressable>
        );
    },
);
RequestComposer.displayName = "RequestComposer";

const Request = () => {
    const router = useRouter();
    const [text, setText] = useState("");
    const [ideasOpen, setIdeasOpen] = useState(false);
    const [selectedVerification, setSelectedVerification] = useState<string | null>(null);
    const [selectedAvailability, setSelectedAvailability] = useState<string | null>(null);

    const canSend =
        text.trim().length > 0 &&
        selectedVerification !== null &&
        selectedAvailability !== null;

    const onBack = () => {
        router.back();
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
                    <Text className="flex-1 text-[28px] font-display text-[#FFF7EC] leading-tight">
                        What&apos;s on your mind?
                    </Text>
                </View>
                <View className="px-5">
                    <Text className="font-medium text-[#C8C2E7] mt-4">
                        Say it in your own words. Someone who gets it will say hi.
                    </Text>
                </View>
                <RequestComposer
                    className="mx-5 mt-5"
                    value={text}
                    onChangeText={setText}
                    onNeedIdea={() => setIdeasOpen(true)}
                />
                <TopicPreferences
                    selectedVerification={selectedVerification}
                    onSelectVerification={setSelectedVerification}
                    selectedAvailability={selectedAvailability}
                    onSelectAvailability={setSelectedAvailability}
                />
                <View className="flex-row items-center gap-2 px-5 py-4">
                    <ShieldIcon />
                    <Text className="text-lagoon text-[12px] pr-3 font-sans-medium">
                        You stay anonymous until you both choose otherwise.
                        Please don&apos;t share contact details.
                    </Text>
                </View>
                <View className="px-5 pt-2 gap-3">
                    {!canSend ? (
                        <Text className="text-center font-medium text-[#C8C2E7]">
                            Write a few words of your own to send.
                        </Text>
                    ) : null}
                    <Pressable
                        onPress={() =>
                            router.push({
                                pathname: "/talk/response",
                                params: { request: text.trim() },
                            })
                        }
                        disabled={!canSend}
                        accessibilityRole="button"
                        accessibilityState={{ disabled: !canSend }}
                        className={`items-center justify-center rounded-full active:opacity-85 ${
                            canSend ? "bg-primary" : "bg-dusk"
                        }`}
                        style={{ height: components.button.height }}
                    >
                        <Text
                            style={{
                                fontFamily: canSend ? fonts.sansBold : fonts.sansMedium,
                                fontSize: fontSize.body.size,
                                color: canSend ? palette.night : "#ACA7CB",
                            }}
                        >
                            Send it out
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
            <IdeasSheet
                visible={ideasOpen}
                onClose={() => setIdeasOpen(false)}
                onUse={(idea) => setText(idea)}
            />
        </SafeAreaView>
    );
};

export default Request;
