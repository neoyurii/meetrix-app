import { ActivityIndicator, TouchableOpacity } from "react-native";
import IconButton from "../../../../Ui/Buttons/IconButton";
import { useAppTheme } from "../../../../Ui/ThemeContext";
import { Bell } from "lucide-react-native";

export default function NotificationBtnOnLoading(){
    const {theme} = useAppTheme()
    return(
        <TouchableOpacity>
            <ActivityIndicator size={30}/>
        </TouchableOpacity>
    )
}