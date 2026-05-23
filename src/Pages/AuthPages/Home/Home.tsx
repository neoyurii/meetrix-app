import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppointmentCardUIStatus } from "./Components/AppointmentCard/AppointmentCardUIStatus";
import PacientCard from "./Components/PacientCard/PacientCard";
import NotificationBtnWithDot from "./Components/NotificationBtn/NotificantionBtnWithDot";
import PacientCardOnLoading from "./Components/PacientCard/PacientCardOnLoading";

export default function Home() {
    const insets = useSafeAreaInsets()
    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <View style={styles.topBar}>
                <PacientCardOnLoading/>
                <NotificationBtnWithDot />
            </View>
            <View style={styles.content}>
                <AppointmentCardUIStatus.empty/>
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