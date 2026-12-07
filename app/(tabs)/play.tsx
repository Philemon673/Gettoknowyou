import { Requirement } from "@/component/common";
import { icons } from "@/constant/icons";
import "@/global.css";
import { colors, fonts } from "@/constant/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

/* ---------- info chip ---------- */
function Chip({ label }: { label: string }) {
  return (
    <View
      className="rounded-full px-3.5 py-1.5"
      style={{ backgroundColor: colors.background }}
    >
      <Text className="text-[12px]" style={{ color: colors.mutedForeground }}>
        {label}
      </Text>
    </View>
  );
}

/* ---------- featured game card ---------- */
function FeaturedGame({ onPlay }: { onPlay: () => void }) {
  return (
    <View
      className="rounded-[28px] px-6 pt-8 pb-6"
      style={{
        backgroundColor: colors.card,
        borderWidth: 1.5,
        borderColor: colors.primary,
        shadowColor: colors.primary,
        shadowOpacity: 0.55,
        shadowRadius: 22,
        shadowOffset: { width: 0, height: 0 },
        elevation: 14,
      }}
    >
      <Image
        source={icons.logogame}
        resizeMode="contain"
        className="h-15 w-30 self-center"
      />

      <Text
        className="mt-6 text-[34px] text-cream"
        style={{ fontFamily: fonts.display }}
      >
        Truth or Dare
      </Text>

      <Text
        className="mt-2 text-[16px] leading-[23px] text-[#C8C2E7]"
      >
        The app asks. You answer. Nobody gets judged.
      </Text>

      <View className="mt-5 flex-row flex-wrap gap-2">
        <Chip label="2 to 12 players" />
        <Chip label="20 to 40 min" />
        <Chip label="Works offline" />
      </View>

      <Pressable
        onPress={onPlay}
        className="mt-6 items-center justify-center rounded-full active:opacity-80"
        style={{ backgroundColor: colors.primary, height: 54 }}
      >
        <Text className="text-[16px] font-medium text-[#1B1030]"
        style={{ fontFamily: fonts.sansSemibold }}>Play</Text>
      </Pressable>
    </View>
  );
}

/* ---------- locked "coming soon" tile ---------- */
function ComingSoonCard({ tint }: { tint: string }) {
  return (
    <View
      className="flex-1 rounded-[24px] p-4"
      style={{ backgroundColor: "#1E1A3F", height: 118 }}
    >
      <View className="flex-row items-start justify-between">
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            backgroundColor: tint,
            opacity: 0.55,
            shadowColor: tint,
            shadowOpacity: 0.9,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 0 },
          }}
        />
        <Ionicons
          name="lock-closed-outline"
          size={14}
          color={colors.mutedForeground}
        />
      </View>

      <View
        className="mt-3 rounded-full"
        style={{
          height: 11,
          width: "78%",
          backgroundColor: "#6E6A90",
          opacity: 0.45,
        }}
      />

      <Text
        className="mt-auto text-[12px]"
        style={{ color: colors.mutedForeground }}
      >
        Coming soon
      </Text>
    </View>
  );
}

/* ---------- screen ---------- */
const Play = () => {
  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-background">
      <ScrollView
        contentContainerClassName="pb-32"
        showsVerticalScrollIndicator={false}
      >
        {/* header */}
        <View className="flex-row gap-2 px-5 pt-4">
          <Image
            source={icons.logogame}
            resizeMode="contain"
            className="h-12 w-10"
          />
          <Text className="text-[32px] text-cream"
          style={{ fontFamily: fonts.display }}>Game Night</Text>
        </View>

        <View className="flex-row items-center justify-between gap-3 px-5 py-4">
          <View className="flex-1">
            <Text className="text-[#C8C2E7] text-[17px]">
              Games that help friends get closer.
            </Text>
          </View>
          <View className="shrink-0">
            <Requirement />
          </View>
        </View>

        {/* featured game */}
        <View className="px-5 pt-2">
          <FeaturedGame onPlay={() => router.push("/game")} />
        </View>

        {/* coming soon */}
        <Text
          className="mb-3 mt-8 px-6 text-[13px] uppercase"
          style={{ color: "#9A96B0", letterSpacing: 1 }}
        >
          More games on the way
        </Text>

        <View className="flex-row gap-3 px-5">
          <ComingSoonCard tint="#7E7BFF" />
          <ComingSoonCard tint="#E07A4A" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Play;