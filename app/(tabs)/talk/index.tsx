import Badge from "@/component/common";
import TalkFeed, { SAMPLE_FILTERS, SAMPLE_REQUESTS } from "@/component/talkfeed";
import { icons } from "@/constant/icons";
import "@/global.css";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { components, fonts, fontSize } from "@/constant/theme";
import { useRouter } from "expo-router";

const StartATalk = () => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    return (
        <SafeAreaView style={{ flex: 1 }} className="bg-background">
            <ScrollView contentContainerClassName="pb-40">
                <View className="flex-row items-center justify-between px-5 pt-4">
                    <Image
                        source={icons.logowithtext}
                        resizeMode="contain"
                        className="h-12 w-48"
                    />
                    <Badge label="Private" />
                </View>
                <View className="px-5 mt-3">
                    <Text className="text-[28px] font-display text-[#FFF7EC] leading-tight">
                        Say hi to someone
                    </Text>
                </View>
                <View className="px-5 py-4">
                    <TalkFeed
                        requests={SAMPLE_REQUESTS}
                        filters={SAMPLE_FILTERS}
                        activeFilterId="verified"
                        onFilterChange={(id) => { }}
                        onSayHi={(item) => { }}
                    />
                </View>
            </ScrollView>
            <Pressable
                onPress={() => router.push("/talk/request")}
                className="flex-row items-center justify-center gap-2 rounded-full bg-primary px-6 active:opacity-85"
                style={{
                    position: "absolute",
                    right: 20,
                    bottom: components.tabBar.height + insets.bottom + 16,
                    height: components.button.height,
                }}
            >
                <Image
                    source={icons.add}
                    resizeMode="contain"
                    className="h-5 w-5"
                    style={{ tintColor: "#15122E" }}
                />
                <Text
                    style={{
                        fontFamily: fonts.sansSemibold,
                        fontSize: fontSize.body.size,
                        color: "#15122E",
                    }}
                >
                    Start a request
                </Text>
            </Pressable>
        </SafeAreaView>

    )
}

export default StartATalk