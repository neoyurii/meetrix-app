import { Clock } from "lucide-react-native";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginPage(){
    const insets = useSafeAreaInsets()
    return(
        <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
            <Clock size={120}/>
        </View>
    )
}