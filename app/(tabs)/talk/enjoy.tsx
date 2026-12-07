import EnjoyConversationScreen from "@/component/EnjoyConversationScreen";
import { router } from "expo-router";

export default function EnjoyRoute() {
    return (
        <EnjoyConversationScreen
            onLightSpark={() => {
                router.back();
            }}
            onNotThisTime={() => {
                router.back();
            }}
        />
    );
}
