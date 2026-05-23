import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PrimaryButton from "../../../../Ui/Buttons/PrimaryButton";
import { lightTheme } from "../../../../Ui/Colors";
import SecondaryButton from "../../../../Ui/Buttons/SecondaryButton";
import { useAppTheme } from "../../../../Ui/ThemeContext";
import { appointmentCardDefaultStyle } from "./AppointmentCardDefaultStyle";


export default function AppointmentCard(){
    const {theme} = useAppTheme()
    return(
        <View style={[appointmentCardDefaultStyle.default ,styles.container, {backgroundColor: theme.surface}]}>
            <View style={styles.appointmentInfoArea}>
                <Text>Tratamento:</Text>
                <Text>Dentista:</Text>
                <Text>CRO/SC:</Text>
            </View>
            <View style={styles.appointmentButtonsArea}>
                <SecondaryButton label="Desmarcar" btnFunction={() => {}}/>
                <PrimaryButton label="Confirmar" btnFunction={() => {}}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "column",
        justifyContent: "space-around",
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