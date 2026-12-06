import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { FlatList, Keyboard, KeyboardAvoidingView, Platform, View, type StyleProp, type ViewStyle } from "react-native";
import {
    ChatComposer,
    ChatHeader,
    MessageBubble,
    WhisperCard,
    type ChatMessage,
    type GradientStops,
} from "./ChatParts";

export interface ChatThreadProps {
    messages: ChatMessage[];
    partnerName: string;
    partnerColors: GradientStops;
    youColors: GradientStops;
    /** 0 to 1: how much of the first chat's time box has passed. */
    timeProgress?: number;
    /** A private suggestion from the helper. Pass null or leave out to hide it. */
    whisper?: string | null;
    /** Called when the person sends a message (typed, or a sent whisper). */
    onSend: (text: string) => void;
    /** Called when the whisper should disappear (sent, edited or dismissed). */
    onWhisperDismiss?: () => void;
    onBack?: () => void;
    onStepAway?: () => void;
    /** Top safe-area inset, so the header sits under the status bar. */
    topInset?: number;
    className?: string;
    style?: StyleProp<ViewStyle>;
}

/**
 * The whole chat section: header, messages, optional whisper, composer.
 * It is a component, not a route. Put it inside your screen.
 */
const ChatThread = ({
    messages,
    partnerName,
    partnerColors,
    youColors,
    timeProgress = 0.6,
    whisper = null,
    onSend,
    onWhisperDismiss,
    onBack,
    onStepAway,
    topInset = 0,
    className = "",
    style,
}: ChatThreadProps) => {
    const [draft, setDraft] = useState("");
    const [androidKeyboardHeight, setAndroidKeyboardHeight] = useState(0);
    const listRef = useRef<FlatList<ChatMessage>>(null);

    const send = useCallback(() => {
        const text = draft.trim();
        if (!text) return;
        onSend(text);
        setDraft("");
    }, [draft, onSend]);

    const sendWhisper = useCallback(() => {
        if (!whisper) return;
        onSend(whisper);
        onWhisperDismiss?.();
    }, [whisper, onSend, onWhisperDismiss]);

    // Edit puts the suggestion into the composer so the person can make it their own
    const editWhisper = useCallback(() => {
        if (!whisper) return;
        setDraft(whisper);
        onWhisperDismiss?.();
    }, [whisper, onWhisperDismiss]);

    useEffect(() => {
        const showSub = Keyboard.addListener("keyboardDidShow", (e) => {
            if (Platform.OS === "android") {
                setAndroidKeyboardHeight(e.endCoordinates.height);
            }
            listRef.current?.scrollToEnd({ animated: true });
        });
        const hideSub = Keyboard.addListener("keyboardDidHide", () => {
            if (Platform.OS === "android") {
                setAndroidKeyboardHeight(0);
            }
        });
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            className={`flex-1 bg-background ${className}`}
            style={[{ paddingBottom: androidKeyboardHeight }, style]}
        >
            <ChatHeader
                partnerName={partnerName}
                partnerColors={partnerColors}
                youColors={youColors}
                progress={timeProgress}
                topInset={topInset}
                onBack={onBack}
                onStepAway={onStepAway}
            />

            <FlatList
                ref={listRef}
                data={messages}
                keyExtractor={(m) => m.id}
                renderItem={({ item }) => <MessageBubble message={item} partnerName={partnerName} />}
                ItemSeparatorComponent={() => <View className="h-6" />}
                contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 24, flexGrow: 1, justifyContent: "flex-end" }}
                onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
                keyboardShouldPersistTaps="handled"
            />

            <View className="gap-3 px-4 pb-4">
                {whisper ? (
                    <WhisperCard
                        text={whisper}
                        onSend={sendWhisper}
                        onEdit={editWhisper}
                        onDismiss={onWhisperDismiss}
                    />
                ) : null}
                <ChatComposer value={draft} onChangeText={setDraft} onSend={send} />
            </View>
        </KeyboardAvoidingView>
    );
};

export default memo(ChatThread);

/* ---------------------------------------Sample data: the exact content from the design ----------------------------------- */

export const SAMPLE_MESSAGES: ChatMessage[] = [
    {
        id: "1",
        from: "them",
        text: "Hey! I just moved near the park last month and I'm still figuring out the best morning walk.",
    },
    {
        id: "2",
        from: "me",
        text: "Welcome to the neighborhood! The path by the old boathouse is super peaceful before nine.",
    },
    {
        id: "3",
        from: "them",
        text: "Adding that to my list right now. Have you been going there long?",
    },
];

export const SAMPLE_YOU_COLORS: GradientStops = ["#ff8e3c", "#ffc857", "#f2a0b8"];
export const SAMPLE_PARTNER_COLORS: GradientStops = ["#2ec4b6", "#7c8cf0"];

