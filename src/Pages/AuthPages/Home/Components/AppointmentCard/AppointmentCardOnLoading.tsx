import { ActivityIndicator, View } from "react-native";
import { appointmentCardDefaultStyle } from "./AppointmentCardDefaultStyle";
import { useAppTheme } from "../../../../Ui/ThemeContext";

export default function AppointmentCardOnLoading(){
    const {theme} = useAppTheme()
    return(
        <View style={[appointmentCardDefaultStyle.default, {backgroundColor: theme.surface}]}>
            <ActivityIndicator size={60}/>
        </View>
    )
}