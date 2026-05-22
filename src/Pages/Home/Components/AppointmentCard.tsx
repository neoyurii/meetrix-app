import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AppointmentCard(){
    return(
        <View style={styles.container}>
            <View style={styles.appointmentInfoArea}>
                <Text>Tratamento:</Text>
                <Text>Dentista:</Text>
                <Text>CRO/SC:</Text>
            </View>
            <View style={styles.appointmentButtonsArea}>
                <TouchableOpacity>
                    <Text>Desmarcar</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>Confirmar</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        width: "100%",
        height: 256,
        padding:8,
        borderRadius: 24,
        flexDirection: "column",
        justifyContent: "space-around",
        backgroundColor: "#FF00F0"
    },
    appointmentInfoArea:{
        width: "100%",
        height: "70%",
        flexDirection: "column",
        justifyContent:"space-around",
    },
    appointmentButtonsArea:{
        width: "100%",
        height: "30%",
        flexDirection: "row",
        justifyContent:"space-between",
        alignItems: "center"
    },
})