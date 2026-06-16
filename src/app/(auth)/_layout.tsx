import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="./index" />
            {/* <Stack.Screen name="./Tearm_condition" />
            <Stack.Screen name="./Login" />
            <Stack.Screen name="./otp-verify" /> */}
        </Stack>
    );
}
