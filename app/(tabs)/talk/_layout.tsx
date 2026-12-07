import { Stack } from "expo-router";

export default function TalkLayout() {
    return <Stack initialRouteName="index" screenOptions={{ headerShown: false }} />;
}
