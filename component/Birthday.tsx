import { OnboardingScreen } from "@/component/Onboarding";
import { colors, fonts, glow, palette } from "@/constant/theme";
import "@/global.css";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

const ITEM_H = 40;
const VISIBLE_ROWS = 3;
const CARD_PADDING_V = 14;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 101 }, (_, i) => THIS_YEAR - 100 + i);

const daysInMonth = (monthIndex: number, year: number) =>
  new Date(year, monthIndex + 1, 0).getDate();

/* ---------- snapping wheel column ---------- */
type WheelProps = {
  items: string[];
  index: number;
  onChange: (index: number) => void;
};

function Wheel({ items, index, onChange }: WheelProps) {
  const ref = useRef<ScrollView>(null);
  const settled = useRef(-1);

  useEffect(() => {
    if (settled.current === index) return;
    settled.current = index;
    const id = requestAnimationFrame(() =>
      ref.current?.scrollTo({ y: index * ITEM_H, animated: false }),
    );
    return () => cancelAnimationFrame(id);
  }, [index, items.length]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.min(
      Math.max(Math.round(e.nativeEvent.contentOffset.y / ITEM_H), 0),
      items.length - 1,
    );
    if (i !== settled.current) {
      settled.current = i;
      onChange(i);
    }
  };

  return (
    <ScrollView
      ref={ref}
      style={{ height: ITEM_H * VISIBLE_ROWS }}
      contentContainerStyle={{ paddingVertical: ITEM_H }}
      showsVerticalScrollIndicator={false}
      overScrollMode="never"
      snapToInterval={ITEM_H}
      decelerationRate="fast"
      scrollEventThrottle={16}
      onScroll={handleScroll}
    >
      {items.map((label, i) => (
        <Pressable
          key={`${label}-${i}`}
          style={{
            height: ITEM_H,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() =>
            ref.current?.scrollTo({ y: i * ITEM_H, animated: true })
          }
          accessibilityRole="button"
          accessibilityState={{ selected: i === index }}
        >
          <Text
            style={
              i === index
                ? {
                    fontFamily: fonts.display,
                    fontSize: 22,
                    color: palette.honey,
                  }
                : {
                    fontFamily: fonts.sans,
                    fontSize: 17,
                    color: colors.mutedForeground,
                  }
            }
          >
            {label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

/* ---------- screen ---------- */
export default function BirthdayScreen() {
  const router = useRouter();
  const [day, setDay] = useState(14);
  const [monthIndex, setMonthIndex] = useState(5);
  const [year, setYear] = useState(2000);

  const dayCount = daysInMonth(monthIndex, year);
  const days = Array.from({ length: dayCount }, (_, i) => String(i + 1));
  const years = YEARS.map(String);

  useEffect(() => {
    if (day > dayCount) setDay(dayCount);
  }, [day, dayCount]);

  const handleContinue = () => {
    const today = new Date();
    let age = today.getFullYear() - year;
    if (today < new Date(today.getFullYear(), monthIndex, day)) age -= 1;

    if (age < 18) {
      Alert.alert("You need to be 18 or over to continue.");
      return;
    }

    const iso = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    // TODO: save `iso` to your auth state
    router.replace("/(tabs)");
  };

  const footer = (
    <View
      style={{
        paddingTop: 16,
        paddingHorizontal: 24,
        paddingBottom: 32,
        backgroundColor: palette.night,
      }}
    >
      <Pressable
        onPress={handleContinue}
        accessibilityRole="button"
        accessibilityLabel="Continue"
        className="h-14 items-center justify-center rounded-full active:opacity-85"
        style={{ backgroundColor: palette.ember, ...glow(palette.ember, 0.35, 18) }}
      >
        <Text style={{ fontFamily: fonts.sansBold, fontSize: 17, color: palette.night }}>
          Continue
        </Text>
      </Pressable>
    </View>
  );

  return (
    <OnboardingScreen
      step={3}
      title="When's your birthday?"
      subtitle="To keep everyone in the right place. This is never shown."
      footer={footer}
    >
      {/* Wheel picker card */}
      <View
        className="mt-4 rounded-[28px]"
        style={{
          paddingVertical: CARD_PADDING_V,
          paddingHorizontal: 10,
          backgroundColor: colors.surface,
        }}
      >
        {/* Selection ring */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            top: CARD_PADDING_V + ITEM_H - 6,
            height: ITEM_H + 12,
            borderRadius: 26,
            borderWidth: 2,
            borderColor: palette.honey,
            backgroundColor: colors.card,
            ...glow(palette.honey, 0.3, 12),
          }}
        />

        <View className="flex-row">
          <View style={{ flex: 1 }}>
            <Wheel
              items={days}
              index={Math.min(day, dayCount) - 1}
              onChange={(i) => setDay(i + 1)}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Wheel items={MONTHS} index={monthIndex} onChange={setMonthIndex} />
          </View>
          <View style={{ flex: 1 }}>
            <Wheel
              items={years}
              index={YEARS.indexOf(year)}
              onChange={(i) => setYear(YEARS[i])}
            />
          </View>
        </View>
      </View>

      {/* Privacy note */}
      <View
        className="mt-6 flex-row items-start rounded-[28px]"
        style={{
          paddingVertical: 16,
          paddingHorizontal: 18,
          backgroundColor: colors.surface,
        }}
      >
        <Ionicons
          name="shield-outline"
          size={22}
          color={palette.lagoon}
          style={{ marginTop: 1, marginRight: 6 }}
        />
        <Text
          className="flex-1 text-[15px] leading-[22px]"
          style={{ fontFamily: fonts.sans, color: palette.lagoon }}
        >
          {
            "We only use this to confirm you're 18 or over and to fit games to your age group."
          }
        </Text>
      </View>
    </OnboardingScreen>
  );
}
