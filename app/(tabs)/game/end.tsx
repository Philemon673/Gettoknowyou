import { icons } from "@/constant/icons";
import { colors, fonts, glow, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { memo, type ReactNode } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = {
  includeFontPadding: false,
  textAlignVertical: "center",
};

/** Lavender used for the small header label. */
const HEADER_LABEL = "#b9aee6";

const ORB = 32;
const ORB_OVERLAP = 8;

const ORB_GRADIENTS: [string, string][] = [
  ["#f2784a", "#d94f7c"],
  ["#9b6bff", "#7fb0ff"],
  ["#2ec4b6", "#15122e"],
];

// Placeholder recap data, replace with your real game results
const RECAP = {
  rounds: 12,
  highlight: "Funniest dare: Tunde",
  deepest: "Deepest moment: Level 3",
};

/* ---------------------------------------- Header ---------------------------------- */

type RecapHeaderProps = {
  label?: string;
  className?: string;
};

const RecapHeader = memo(
  ({ label = "Tonight's table", className = "" }: RecapHeaderProps) => (
    <View className={`flex-row items-center justify-between ${className}`}>
      <Image
        source={icons.logowithtext}
        resizeMode="contain"
        accessibilityLabel="Get to know you"
        className="h-10 w-40"
      />
      <Text
        className="text-[14px] leading-[18px] font-sans-medium"
        style={[trim, { color: HEADER_LABEL }]}
      >
        {label}
      </Text>
    </View>
  ),
);
RecapHeader.displayName = "RecapHeader";

/* -------------------------------------Accessories that sit on the right side of a block ------------------------------------- */

/** Three overlapping gradient orbs, the last one on top. */
const OrbTrio = memo(() => (
  <View className="flex-row items-center" accessible={false}>
    {ORB_GRADIENTS.map((colors, i) => (
      <LinearGradient
        key={i}
        colors={colors}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.9, y: 0.9 }}
        style={{
          width: ORB,
          height: ORB,
          borderRadius: ORB / 2,
          marginLeft: i === 0 ? 0 : -ORB_OVERLAP,
        }}
      />
    ))}
  </View>
));
OrbTrio.displayName = "OrbTrio";

const ArrowRightIcon = ({
  color = palette.night,
  size = 24,
}: {
  color?: string;
  size?: number;
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 12h16M13 5l7 7-7 7"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/* -------------------------------------A colour block------------------------------------- */

type RecapBlockProps = {
  label: string;
  title: string;
  /** Background colour of the block. */
  color: string;
  /** Something on the right: orbs, an arrow. */
  accessory?: ReactNode;
  /** Makes the whole block tappable. */
  onPress?: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

const RecapBlock = memo(
  ({
    label,
    title,
    color,
    accessory,
    onPress,
    className = "",
    style,
    testID,
  }: RecapBlockProps) => {
    const content = (
      <>
        <View className="flex-1">
          <Text
            className="text-[15px] leading-[20px] font-sans text-night"
            style={trim}
          >
            {label}
          </Text>
          <Text
            className="mt-2 text-[28px] leading-[34px] font-display text-night"
            style={trim}
          >
            {title}
          </Text>
        </View>
        {accessory ? <View className="ml-4">{accessory}</View> : null}
      </>
    );

    const base = `flex-row items-center rounded-4xl p-6 ${className}`;
    const styles = [{ backgroundColor: color }, glow(color, 0.3, 24), style];

    return onPress ? (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${label}. ${title}`}
        className={`${base} active:opacity-90`}
        style={styles}
      >
        {content}
      </Pressable>
    ) : (
      <View
        testID={testID}
        accessible
        accessibilityLabel={`${label}. ${title}`}
        className={base}
        style={styles}
      >
        {content}
      </View>
    );
  },
);
RecapBlock.displayName = "RecapBlock";

/* ---------------------------------------Screen (the only export) ----------------------------------- */

const GameRecapScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const onPlayAgain = () => {
    // TODO: reset the game state, then navigate (for example to the first setup step)
    // router.replace("/");
    router.back();
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1 }} className="bg-background">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: Math.max(insets.bottom, 16) + 16,
        }}
      >
        <View className="flex-1 bg-background px-9">
          <RecapHeader className="pt-4" />

          <View className="flex-1 justify-center gap-4 py-6 ">
            <RecapBlock
              label="Around the light"
              title={`${RECAP.rounds} rounds`}
              color={palette.honey}
              accessory={<OrbTrio />}
            />
            <RecapBlock
              label="Table highlight"
              title={RECAP.highlight}
              color={palette.orchid}
            />
            <RecapBlock
              label="Warmest stretch"
              title={RECAP.deepest}
              color={palette.lagoon}
            />
            <RecapBlock
              label="Same table or new?"
              title="Play again?"
              color={palette.ember}
              accessory={<ArrowRightIcon />}
              onPress={onPlayAgain}
            />
          </View>
        </View>
        <View className="px-5 py-3">
          <Pressable
            onPress={() => router.replace("/(tabs)/play")}
            className="mt-6 items-center justify-center rounded-full active:opacity-80 "
            style={{ backgroundColor: colors.primary, height: 54 }}
          >
            <Text
              className="text-[16px] font-medium text-[#1B1030]"
              style={{ fontFamily: fonts.sansSemibold }}
            >
              Set up another game
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameRecapScreen;
