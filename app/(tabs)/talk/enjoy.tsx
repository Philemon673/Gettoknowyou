import { router } from "expo-router";
import EnjoyConversationScreen from "@/component/EnjoyConversationScreen";

export default function EnjoyRoute() {
    return (
        <EnjoyConversationScreen
            onLightSpark={() => { /* record a private yes, then router.back() */ }}
            onNotThisTime={() => { /* record a private no, then router.back() */ }}
        />
    );
}