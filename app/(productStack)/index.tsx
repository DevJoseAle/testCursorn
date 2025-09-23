import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ListPage(){
    const router = useRouter();
    return(
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>List of Products</Text>
            <Button title="GoBack" onPress={() => router.back()} />
        </View>
    )
}
