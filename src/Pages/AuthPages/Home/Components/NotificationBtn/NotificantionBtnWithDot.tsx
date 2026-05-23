import { TouchableOpacity } from "react-native";
import { useAppTheme } from "../../../../Ui/ThemeContext";
import { Bell } from "lucide-react-native";
import { Circle } from "react-native-svg";

export default function NotificationBtnWithDot() {
    const { theme } = useAppTheme()
    return (
        <TouchableOpacity style={{padding: 2}}>
            <Bell size={32} color={theme.onBackground}>
                <Circle fill={theme.primary} cx={3} cy={2} r={2} stroke="none" />
            </Bell>
        </TouchableOpacity>
    )
}