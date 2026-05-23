import { TouchableOpacity } from "react-native";
import IconButton from "../../../../Ui/Buttons/IconButton";
import { useAppTheme } from "../../../../Ui/ThemeContext";
import { Bell } from "lucide-react-native";

export default function NotificationBtn(){
    const {theme} = useAppTheme()
    return(
        <TouchableOpacity>
            <Bell size={30} color={theme.onBackground}/>
        </TouchableOpacity>
    )
}