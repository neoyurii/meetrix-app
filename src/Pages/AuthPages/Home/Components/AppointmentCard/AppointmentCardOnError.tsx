import { Circle, CircleX } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { appointmentCardDefaultStyle } from "./AppointmentCardDefaultStyle";
import { useAppTheme } from "../../../../Ui/ThemeContext";

export default function AppointmentCardOnError(){
    const {theme} = useAppTheme()
    return(
        <View style={[appointmentCardDefaultStyle.default, styles.container, {backgroundColor: theme.errorContainer}]}>
            <CircleX size={46} color={theme.error}/>
            <Text style={{color: theme.onError}}>Ocorreu um erro ao encontrar as consultas</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "column",
        justifyContent:"space-around",
        alignItems: "center"
    }
})