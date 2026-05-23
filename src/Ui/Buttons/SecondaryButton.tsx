import { Text, TouchableOpacity } from "react-native";
import { buttonStyles } from "./ButtonsStyles";
import { UiButtonProps } from "./UIButtonProps";
import { useAppTheme } from "../ThemeContext";

export default function SecondaryButton({ label, isDisable, btnFunction }: UiButtonProps) {
    const {theme} = useAppTheme()
    return (
        <TouchableOpacity style={[buttonStyles.default, {backgroundColor: theme.secondaryContainer}]} onPress={btnFunction} disabled={isDisable}>
            <Text style={{color: theme.onSecondary}}>{label}</Text>
        </TouchableOpacity>
    )
}