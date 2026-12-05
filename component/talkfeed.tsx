import { glow, palette } from "@/constant/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo, type ReactNode } from "react";
import {
    Pressable,
    ScrollView,
    Text,
    View,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from "react-native";
import Svg, { Path } from "react-native-svg";

/**
 * Custom fonts add extra ascent and descent. Every Text sets an explicit line
 * height, and this style removes Android's extra font padding.
 */
const trim: TextStyle = { includeFontPadding: false, textAlignVertical: "center" };

/** Lavender for supporting text on Dusk cards. */
const MIST = "#c9c0e8";

/*  Types                                                                      */

export interface RequestItem {
    id: string;
    nickname: string;
    /** The vibe tag shown in the pill, e.g. "Moved here recently". */
    topic: string;
    /** Colour of the small dot in the tag. */
    topicColor: string;
    /** The request, written by the person. */
    text: string;
    /** Avatar gradient stops, top-left to bottom-right. */
    avatarColors: [string, string, ...string[]];
}

export interface RequestFilter {
    id: string;
    label: string;
    icon?: ReactNode;
}

/*  Icons                                                                      */

export const ShieldIcon = ({ color = palette.night, size = 16 }: { color?: string; size?: number }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
        />
    </Svg>
);

/*  Avatar                                                                     */

export interface RequestAvatarProps {
    colors: RequestItem["avatarColors"];
    size?: number;
}

/** Soft gradient avatar with a gentle glow. Never a photo. */
export const RequestAvatar = memo(({ colors, size = 44 }: RequestAvatarProps) => (
    <View
        accessible={false}
        style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors[0],
            ...glow(colors[colors.length - 1], 0.45, 10),
        }}
    >
        <LinearGradient
            colors={colors}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={{ flex: 1, borderRadius: size / 2 }}
        />
    </View>
));
RequestAvatar.displayName = "RequestAvatar";

/* -------------------------------------------------------------------------- */
/*  Filter chips                                                               */
/* -------------------------------------------------------------------------- */

export interface RequestFilterChipProps {
    label: string;
    active?: boolean;
    icon?: ReactNode;
    onPress?: () => void;
}

export const RequestFilterChip = memo(({ label, active = false, icon, onPress }: RequestFilterChipProps) => (
    <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        className={`h-12 flex-row items-center justify-center gap-2 rounded-full px-5 active:opacity-80 ${
            active ? "bg-lagoon" : "bg-dusk"
        }`}
    >
        {active ? icon : null}
        <Text
            className={`text-[14px] leading-[18px] font-sans-medium ${active ? "text-night" : "text-cream"}`}
            style={trim}
        >
            {label}
        </Text>
    </Pressable>
));
RequestFilterChip.displayName = "RequestFilterChip";

export interface RequestFiltersProps {
    filters: RequestFilter[];
    activeId?: string;
    onChange?: (id: string) => void;
}

export const RequestFilters = ({ filters, activeId, onChange }: RequestFiltersProps) => (
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12 }}
        className="grow-0"
    >
        {filters.map((filter) => (
            <RequestFilterChip
                key={filter.id}
                label={filter.label}
                icon={filter.icon}
                active={filter.id === activeId}
                onPress={() => onChange?.(filter.id)}
            />
        ))}
    </ScrollView>
);

/*  Request card                                                               */

export interface RequestCardProps {
    item: RequestItem;
    buttonLabel?: string;
    onSayHi?: (item: RequestItem) => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}

export const RequestCard = memo(
    ({ item, buttonLabel = "Say hi", onSayHi, className = "", style, testID }: RequestCardProps) => (
        <View testID={testID} className={`rounded-3xl bg-dusk p-6 ${className}`} style={style}>
            <View className="flex-row items-center justify-between gap-4">
                <View className="flex-1 flex-row items-center gap-4">
                    <RequestAvatar colors={item.avatarColors} />
                    <Text
                        numberOfLines={1}
                        className="flex-1 text-[20px] leading-[26px] font-display text-cream"
                        style={trim}
                    >
                        {item.nickname}
                    </Text>
                </View>
                <Pressable
                    onPress={() => onSayHi?.(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`${buttonLabel} to ${item.nickname}`}
                    className="h-11 items-center justify-center rounded-full bg-primary px-6 active:opacity-80"
                    style={glow(palette.ember, 0.5, 14)}
                >
                    <Text className="text-[15px] leading-[20px] font-sans-bold text-night" style={trim}>
                        {buttonLabel}
                    </Text>
                </Pressable>
            </View>

            <View className="mt-5 h-[26px] flex-row items-center gap-2 self-start rounded-full bg-muted px-3">
                <View
                    style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: item.topicColor,
                    }}
                />
                <Text className="text-[12px] leading-[16px] font-sans-medium text-cream" style={trim}>
                    {item.topic}
                </Text>
            </View>

            {item.text ? (
                <Text className="mt-4 text-[16px] leading-[22px] font-sans" style={[trim, { color: MIST }]}>
                    {item.text}
                </Text>
            ) : null}
        </View>
    ),
);
RequestCard.displayName = "RequestCard";

/*  Feed (filters + cards). Not a page: no scroll view, no safe area.          */

/*  Feed (filters + cards). Not a page: no scroll view, no safe area.          */

export interface TalkFeedProps {          
    requests: RequestItem[];
    filters?: RequestFilter[];
    activeFilterId?: string;
    onFilterChange?: (id: string) => void;
    onSayHi?: (item: RequestItem) => void;
    className?: string;
    style?: StyleProp<ViewStyle>;
}

const TalkFeed = ({                       // was RequestFeed
    requests,
    filters,
    activeFilterId,
    onFilterChange,
    onSayHi,
    className = "",
    style,
}: TalkFeedProps) => (                   
    <View className={`gap-4 ${className}`} style={style}>
        {filters && filters.length > 0 ? (
            <RequestFilters filters={filters} activeId={activeFilterId} onChange={onFilterChange} />
        ) : null}
        {requests.map((item) => (
            <RequestCard key={item.id} item={item} onSayHi={onSayHi} />
        ))}
    </View>
);

export default memo(TalkFeed);            



export const SAMPLE_FILTERS: RequestFilter[] = [
    { id: "verified", label: "Everyone verified", icon: <ShieldIcon /> },
    { id: "interests", label: "Shared interests" },
];

export const SAMPLE_REQUESTS: RequestItem[] = [
    {
        id: "kofi",
        nickname: "Kofi",
        topic: "Moved here recently",
        topicColor: palette.sky,
        text: "Looking for quiet coffee spots and easy weekend walks.",
        avatarColors: [palette.lagoon, "#7c8cf0"],
    },
    {
        id: "nadia",
        nickname: "Nadia",
        topic: "Want to talk about books",
        topicColor: palette.honey,
        text: "Just finished a sci-fi trilogy and need what to read next.",
        avatarColors: ["#ff8e3c", "#ffc857"],
    },
    {
        id: "sam",
        nickname: "Sam",
        topic: "Late-night tea & music",
        topicColor: palette.orchid,
        text: "",
        avatarColors: ["#ff8a4c", "#d9478f", "#8f5cf0"],
    },
];

