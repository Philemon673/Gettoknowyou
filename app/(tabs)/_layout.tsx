import { tabs } from "@/constant/data";
import { colors, components, fontSize, glow } from "@/constant/theme";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";


const tabBar = components.tabBar;

type TabName = (typeof tabs)[number]["name"];

interface TabIconProps {
    name: TabName;
    focused: boolean;
}
const renderGlyph = (name: TabName, color: string) => {
    const strokeProps = {
        stroke: color,
        strokeWidth: 2,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        fill: "none",
    };

    switch (name) {
        case "index":
            return (
                <>
                    <Path
                        {...strokeProps}
                        d="M12 3.5a8.5 8.5 0 1 1-3.9 16.05L3.5 20.5l1.1-4.2A8.5 8.5 0 0 1 12 3.5z"
                    />
                    <Path {...strokeProps} d="M12 8.5v7M8.5 12h7" />
                </>
            );
        case "chats":
            return (
                <>
                    <Path
                        {...strokeProps}
                        d="M5 4.5h14a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5h-6.5L8 21.5v-4H5A2.5 2.5 0 0 1 2.5 15V7A2.5 2.5 0 0 1 5 4.5z"
                    />
                    <Circle cx="8" cy="11" r="1" fill={color} />
                    <Circle cx="12" cy="11" r="1" fill={color} />
                    <Circle cx="16" cy="11" r="1" fill={color} />
                </>
            );
        case "play":
            return (
                <>
                    <Rect
                        {...strokeProps}
                        x="5"
                        y="3"
                        width="14"
                        height="18"
                        rx="3"
                        transform="rotate(-10 12 12)"
                    />
                    <Path
                        {...strokeProps}
                        d="M12 8l1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3z"
                        fill={color}
                        strokeWidth={1}
                    />
                </>
            );
        case "profile":
            return (
                <>
                    <Circle {...strokeProps} cx="12" cy="8" r="3.5" />
                    <Path
                        {...strokeProps}
                        d="M4.5 20.5c0-3.9 3.2-6.5 7.5-6.5s7.5 2.6 7.5 6.5"
                    />
                </>
            );
    }
};

const TabIcon = ({ name, focused }: TabIconProps) => {
    const color = focused ? colors.primary : tabBar.inactiveColor;

    return (
        <View className="tabs-icon">
            <View style={focused ? glow(colors.primary, 0.85, 14) : undefined}>
                <Svg
                    width={tabBar.iconSize}
                    height={tabBar.iconSize}
                    viewBox="0 0 24 24"
                >
                    {renderGlyph(name, color)}
                </Svg>
            </View>
        </View>
    );
};

const TabLayout = () => {
    const insets = useSafeAreaInsets();
    const baseTabBarStyle = {
        position: "absolute" as const,
        bottom: 0,
        left: 0,
        right: 0,
        height: tabBar.height + insets.bottom,
        paddingBottom: insets.bottom,
        borderTopLeftRadius: tabBar.radius,
        borderTopRightRadius: tabBar.radius,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        backgroundColor: colors.card,
        borderTopWidth: 0,
        elevation: 0,
    };

    return (
        <Tabs
            backBehavior="history"
            screenOptions={({ route }) => {
                const focusedRoute = getFocusedRouteNameFromRoute(route);
                const hideTabBar =
                 (route.name === "game" && focusedRoute === "end") ||
                 (route.name === "game" && focusedRoute === "warnup") ||
                (route.name === "game" && focusedRoute === "names") ||
                (route.name === "game" && focusedRoute === "people") ||
                (route.name === "game" && focusedRoute === "roles") ||
                (route.name === "game" && focusedRoute === "index") ||
                 (route.name === "talk" && focusedRoute === "response") ||
                (route.name === "talk" && focusedRoute === "request") ||
                    route.name === "chats" ||
                    (route.name === "talk" && focusedRoute === "enjoy");

                return {
                    headerShown: false,
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: tabBar.inactiveColor,
                    tabBarStyle: hideTabBar
                        ? { ...baseTabBarStyle, display: "none" }
                        : baseTabBarStyle,
                    tabBarItemStyle: {
                        paddingVertical: tabBar.itemPaddingVertical,
                        justifyContent: "center",
                    },
                    tabBarIconStyle: {
                        width: tabBar.iconFrame,
                        height: tabBar.iconSize + 4,
                        alignItems: "center",
                        justifyContent: "center",
                    },
                    tabBarLabelStyle: {
                        fontSize: fontSize.caption.size,
                        fontWeight: "500",
                        marginTop: 2,
                    },
                };
            }}
        >
            {tabs.map((tab) => (
                <Tabs.Screen
                    key={tab.name}
                    name={tab.name}
                    options={{
                        title: tab.title,
                        tabBarIcon: ({ focused }) => (
                            <TabIcon name={tab.name} focused={focused} />
                        ),
                    }}
                />
            ))}
            <Tabs.Screen name="talk" options={{ href: null }} />
            <Tabs.Screen name="game" options={{ href: null }} />
        </Tabs>
    );
};

export default TabLayout;
