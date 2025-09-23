import { Stack } from "expo-router";


export default function ProductStackLayout(){
    return(
        <Stack screenOptions={{ headerShown: false , title: ""}}>
            <Stack.Screen name="index" options={{ headerTitle: "Product", headerShown: false }} />
            <Stack.Screen name="details" options={{ headerTitle: "Details", headerShown: true }} />
            <Stack.Screen name="review" options={{ headerTitle: "Reviews", headerShown: true }} />
        </Stack>
    )
}