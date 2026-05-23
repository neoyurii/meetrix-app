import { Icon } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import {bellConcierge} from "@lucide/lab"


export default function IconButton(){
    return(
        <TouchableOpacity>
            <Icon iconNode={bellConcierge}/>
        </TouchableOpacity>
    )
}