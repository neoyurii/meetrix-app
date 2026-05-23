import { ReactNode } from "react";
import { Text, TouchableOpacity } from "react-native";
import { buttonStyles } from "./ButtonsStyles";
import { UiButtonProps } from "./UIButtonProps";
import { useAppTheme } from "../ThemeContext";

export default function PrimaryButton({label, isDisable, btnFunction}:UiButtonProps){
    const {theme} = useAppTheme()

    return(
        <TouchableOpacity style={[buttonStyles.default, {backgroundColor: theme.primaryContainer}]} onPress={btnFunction} disabled={isDisable}>
            <Text style={{color: theme.onPrimary}}>{label}</Text>
        </TouchableOpacity>
    )
}