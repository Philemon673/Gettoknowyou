import Badge from "@/component/common";
import Talk from "@/component/moodcart";
import { icons } from "@/constant/icons";
import { components, fonts, fontSize } from "@/constant/theme";
import "@/global.css";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-background">
      <ScrollView contentContainerClassName="pb-32">
        <View className="flex-row items-center justify-between px-5 pt-4">
          <Image
            source={icons.logowithtext}
            resizeMode="contain"
            className="h-12 w-48"
          />
          <Badge label="Private" />
        </View>
        <View className="px-5 py-4">
          <Text className="text-[28px] font-semibold text-[#FFF7EC] leading-tight">
            Pull up a chair.
          </Text>
          <Text className="font-medium text-[#C8C2E7] mt-4">
            Pick how deep you&apos;d like to go tonight
          </Text>
        </View>
        <View>
          <Talk />

        </View>
        <Pressable
          onPress={() => router.push("/talk")}
          className="mx-5 mt-5 items-center justify-center rounded-full bg-primary active:opacity-85"
          style={{ height: components.button.height }}
        >
          <Text
            style={{
              fontFamily: fonts.sansSemibold,
              fontSize: fontSize.body.size,
              color: "#15122E",
            }}
          >
            Start a talk
          </Text>
        </Pressable>
        <View className="items-center justify-center mt-4">
          <Text className="font-sans-regular text-[13px] text-[#ACA7CB]">
            3 quiet tables open right now
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}