import { ChatAvatar, ChevronLeftIcon } from "@/component/ChatParts";
import OrbsLoader from "@/component/OrbsLoader";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type ResponseItem = {
    id: string;
    name: string;
    response: string;
    avatarColors: [string, string, string];
    dotColor?: string;
};

const LOADER_DURATION_MS = 3000;

// Temporary mock data. Replace with your backend response.
const MOCK_RESPONSES: ResponseItem[] = [
    {
        id: "1",
        name: "Marigold",
        response: "I love sci-fi too, want to swap recommendations?",
        avatarColors: ["#6ea8ff", "#2ec4b6", "#1a8f87"],
        dotColor: "#2ec4b6",
    },
    {
        id: "2",
        name: "Kestrel",
        response: "Bookstores are my happy place.",
        avatarColors: ["#ffc857", "#9b6bff", "#7a4de0"],
        dotColor: "#9b6bff",
    },
    {
        id: "3",
        name: "Saffron",
        response: "Quiet evenings with a good book, count me in.",
        avatarColors: ["#ff7a45", "#d94f8a", "#7a3b7a"],
        dotColor: "#ffc857",
    },
];

type ResponseCardProps = {
    item: ResponseItem;
    onStartChat: (item: ResponseItem) => void;
    onDismiss: (item: ResponseItem) => void;
};

const ResponseCard = ({ item, onStartChat, onDismiss }: ResponseCardProps) => {
    return (
        <View className="mx-5 rounded-[32px] bg-dusk p-5">
            {/* Top row: avatar + name + response */}
            <View className="flex-row items-center gap-4">
                <ChatAvatar colors={item.avatarColors} size={48} />

                <View className="flex-1 items-start gap-2">
                    <Text className="text-[26px] font-display leading-tight text-cream">
                        {item.name}
                    </Text>

                    <View className="flex-row items-center  px-4 py-2">
                        {item.dotColor ? (
                            <View
                                
                            />
                        ) : null}
                        <Text className="shrink text-[15px] font-sans text-cream">
                            {item.response}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Actions */}
            <View className="mt-4 flex-row gap-3">
                <Pressable
                    onPress={() => onStartChat(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Start chatting with ${item.name}`}
                    style={{
                        shadowColor: "#ff7a45",
                        shadowOpacity: 0.45,
                        shadowRadius: 16,
                        shadowOffset: { width: 0, height: 0 },
                        elevation: 8,
                    }}
                    className="h-[52px] flex-1 items-center justify-center rounded-full bg-[#ff7a45] active:opacity-85"
                >
                    <Text className="text-[16px] font-sans-medium text-[#1a1530]">
                        Start chatting
                    </Text>
                </Pressable>

                <Pressable
                    onPress={() => onDismiss(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Dismiss ${item.name}`}
                    className="h-[52px] flex-1 items-center justify-center rounded-full bg-[#3a2f66] active:opacity-85"
                >
                    <Text className="text-[16px] font-sans text-[#b9aee6]">
                        Not this time
                    </Text>
                </Pressable>
            </View>
        </View>
    );
};

const Response = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const { request } = useLocalSearchParams<{ request?: string }>();
    const requestText = Array.isArray(request) ? request[0] : request;

    const [responses, setResponses] = useState<ResponseItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulates waiting for the backend. Replace this with your real request.
        const timer = setTimeout(() => {
            setResponses(MOCK_RESPONSES);
            setIsLoading(false);
        }, LOADER_DURATION_MS);

        return () => clearTimeout(timer);
    }, []);

    const onBack = () => {
        router.back();
    };

    const onStartChat = (item: ResponseItem) => {
        router.push({
            pathname: "/chats",
            params: { id: item.id, name: item.name },
        });
    };

    const onDismiss = (item: ResponseItem) => {
        setResponses((prev) => prev.filter((r) => r.id !== item.id));
    };

    // Each orb is about 44% of the screen width, capped for tablets
    const orbSize = Math.min(Math.round(width * 0.44), 190);

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
            {/* Header */}
            <View className="flex-row items-center gap-3 px-4 py-3">
                <Pressable
                    onPress={onBack}
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                    className="size-10 items-center justify-center rounded-full bg-muted active:opacity-80"
                >
                    <ChevronLeftIcon size={22} />
                </Pressable>
                <Text className="flex-1 text-[28px] font-display text-cream leading-tight">
                    People who said hi
                </Text>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerClassName="pb-6"
                showsVerticalScrollIndicator={false}
            >
                {/* Request card */}
                <View className="mx-5 mt-4 flex-row items-center gap-4 rounded-[32px] bg-dusk px-5 py-5">
                    <ChatAvatar colors={["#ffc857", "#ff7a45", "#9b6bff"]} size={44} />

                    <View className="flex-1 gap-1">
                        <Text className="text-honey text-[16px] font-sans-medium">
                            Your request
                        </Text>
                       <Text className="flex-1 text-[16px] leading-[22px] font-sans text-cream">
                            {requestText || "Your request will appear here."}
                        </Text>
                    </View>
                </View>

                {/* Body: loader -> cards (or empty state) */}
                {isLoading ? (
                    <View
                        className="items-center justify-center py-10"
                        accessibilityLabel="Loading responses"
                    >
                        <OrbsLoader size={orbSize} />
                    </View>
                ) : responses.length > 0 ? (
                    <View className="gap-4 pb-6 pt-4">
                        {responses.map((item) => (
                            <ResponseCard
                                key={item.id}
                                item={item}
                                onStartChat={onStartChat}
                                onDismiss={onDismiss}
                            />
                        ))}
                    </View>
                ) : (
                    <View className="items-center justify-center px-8 py-10">
                        <Text className="text-center text-[16px] font-sans text-cream">
                            No one is here right now. Check back soon.
                        </Text>
                    </View>
                )}
            </ScrollView>

            {/* Footer */}
            <View
                className="items-center bg-dusk pt-6"
                style={{ paddingBottom: Math.max(insets.bottom, 24) }}
            >
                <Text className="text-lagoon text-[12px] font-sans-medium">
                    You choose who to talk to.
                </Text>
            </View>
        </SafeAreaView>
    );
};

export default Response;