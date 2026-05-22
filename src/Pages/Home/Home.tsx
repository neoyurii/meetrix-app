import { StyleSheet, Text, View } from "react-native";
import UserCard from "./Components/UserCard";
import NotificationBtn from "./Components/NotificationBtn";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppointmentCard from "./Components/AppointmentCard";

export default function Home() {
    const insets = useSafeAreaInsets()
    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <View style={styles.topBar}>
                <UserCard />
                <NotificationBtn />
            </View>
            <View style={styles.content}>
                <AppointmentCard/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topBar: {
        width: "100%",
        height: 60,
        flexDirection: "row",
        justifyContent:"space-between",
        alignContent:"center"
    },
    content:{
        flex:1,
        flexDirection: "column",
    }
})