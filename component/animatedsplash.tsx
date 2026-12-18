import OrbsLoader from "@/component/OrbsLoader"; // adjust to where your OrbsLoader lives
import * as SplashScreen from "expo-splash-screen";
import React, { memo, useEffect } from "react";
import { Text, useWindowDimensions, View, type TextStyle } from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  useReducedMotion,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/** Explicit line heights and no Android font padding, so spacing stays exact. */
const trim: TextStyle = {
  includeFontPadding: false,
  textAlignVertical: "center",
};

export interface AnimatedSplashProps {
  /** The brand name. Lowercase, as in the logo lockup. */
  wordmark?: string;
  tagline?: string;
  /** How long the splash stays before onFinish is called (ms). */
  duration?: number;
  /** Called when the splash is done. Navigate away here, e.g. router.replace("/(tabs)/play"). */
  onFinish?: () => void;
}

/**
 * The splash: two lights drift together, the wordmark fades in, then the app opens.
 * It matches the native splash (same Night background), so the hand-off has no flash.
 */
const AnimatedSplash = ({
  wordmark = "get to know you",
  tagline = "Conversation comes first.",
  duration = 2600,
  onFinish,
}: AnimatedSplashProps) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const reduceMotion = useReducedMotion();

  // Each orb is about 30% of the screen width, as in the static splash design
  const orbSize = Math.min(Math.round(width * 0.3), 150);

  useEffect(() => {
    if (!onFinish) return;
    const timer = setTimeout(onFinish, duration);
    return () => clearTimeout(timer);
  }, [duration, onFinish]);

  return (
    <View
      // Hide the native splash only once this screen has drawn, so there is no flash
      onLayout={() => SplashScreen.hideAsync().catch(() => {})}
      className="flex-1 bg-black"
      style={{
        paddingTop: insets.top,
        paddingBottom: Math.max(insets.bottom, 16),
      }}
    >

      <View className="flex-1 px-6">
        {/* orbs, a little above the middle */}
        <View className="flex-[1.15] items-center justify-end">
          <OrbsLoader size={orbSize} duration={duration * 0.9} />
        </View>

        {/* wordmark */}
        <View className="mt-14 flex-1 items-center">
          <Animated.View
            entering={
              reduceMotion ? undefined : FadeInDown.delay(700).duration(700)
            }
          >
            <Text
              accessibilityRole="header"
              className="text-center text-[30px] leading-[38px] font-display text-cream"
              style={trim}
            >
              {wordmark}
            </Text>
          </Animated.View>
        </View>

        {/* tagline */}
        <Animated.View
          entering={reduceMotion ? undefined : FadeIn.delay(1300).duration(700)}
          className="items-center pb-2"
        >
          <Text
            className="text-[15px] leading-[20px] font-sans-medium text-muted-foreground"
            style={trim}
          >
            {tagline}
          </Text>
        </Animated.View>
      </View>
    </View>
  );
};

export default memo(AnimatedSplash);

/* Usage, for example in app/index.tsx:

import { router } from "expo-router";
import AnimatedSplash from "@/components/screens/AnimatedSplash";

export default function Index() {
    return <AnimatedSplash onFinish={() => router.replace("/(tabs)/play")} />;
}

Also set the native splash colour so the hand-off is seamless (app.json):
  "splash": { "image": "./assets/logo/splash-icon.png", "backgroundColor": "#15122E" }
and call SplashScreen.preventAutoHideAsync() once in the root layout, as before.
*/
