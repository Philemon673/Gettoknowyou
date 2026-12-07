import ChatThread, {
    SAMPLE_MESSAGES,
    SAMPLE_PARTNER_COLORS,
    SAMPLE_YOU_COLORS,
} from "@/component/ChatThread";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Chats() {
    const insets = useSafeAreaInsets();
    const { name } = useLocalSearchParams<{ id?: string; name?: string }>();
    const partnerName = (Array.isArray(name) ? name[0] : name) || "Kofi";
    const [messages, setMessages] = useState(SAMPLE_MESSAGES);
    const [whisper, setWhisper] = useState<string | null>(
        "Want to ask about their weekend?",
    );

    return (
        <View
            className="flex-1 bg-background"
            style={{ paddingBottom: insets.bottom }}
        >
            <ChatThread
                messages={messages}
                partnerName={partnerName}
                partnerColors={SAMPLE_PARTNER_COLORS}
                youColors={SAMPLE_YOU_COLORS}
                timeProgress={0.6}
                whisper={whisper}
                topInset={insets.top}
                onSend={(text) =>
                    setMessages((m) => [
                        ...m,
                        { id: String(Date.now()), from: "me", text },
                    ])
                }
                onWhisperDismiss={() => setWhisper(null)}
                onBack={() => router.back()}
                onStepAway={() => router.push("/talk/enjoy")}
            />
        </View>
    );
}
