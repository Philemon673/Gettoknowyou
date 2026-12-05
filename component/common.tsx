import { palette } from "@/constant/theme";
import { Text, View } from "react-native";

export type DotColor = keyof typeof palette;

export function Dot({
  color = "lagoon",
  className = "",
}: {
  color?: DotColor;
  className?: string;
}) {
  return (
    <View
      className={`w-2 h-2 rounded-full mr-2 ${className}`}
      style={{ backgroundColor: palette[color] }}
    />
  );
}

export default function Badge({ label = "Private" }: { label?: string }) {
  return (
    <View className="flex-row items-center self-start rounded-full bg-[#2E2551] px-4 py-2 border border-white/10">
      <Dot />
      <Text className="text-base font-medium text-teal-400">{label}</Text>
    </View>
  );
}