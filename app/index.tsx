import AnimatedSplash from "@/component/animatedsplash";
import { router } from "expo-router";

export default function Index() {
    return (
        <AnimatedSplash onFinish={() => router.replace("/(Auth)/sign-up")} />
    );
}
