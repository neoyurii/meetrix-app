import { StyleSheet, Text, View } from "react-native";
import { appointmentCardDefaultStyle } from "./AppointmentCardDefaultStyle";
import { CalendarX } from "lucide-react-native";

export default function AppointmentCardEmpty(){
    return(
        <View style={[appointmentCardDefaultStyle.default, style.container]}>
            <CalendarX size={60}/>
            <Text>Não há consulta agendada</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        flexDirection: "column",
        justifyContent: "space-around",
        alignItems: "center"
    }
})