import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAppTheme } from "../../../../Ui/ThemeContext";

function PacientCardName({pacientName}:{pacientName:string}){
    const {theme} = useAppTheme()
    return(
        <Text style={{fontWeight: 700, fontSize: 24, color: theme.onSurface}}>Olá, {pacientName}</Text>
    )
}

function PacientCardId({pacient_id}:{pacient_id: string}){
    const {theme} = useAppTheme()
    return(
        <Text style={{fontWeight: 400, color:theme.onSurfaceVariant}}>ID: {pacient_id}</Text>
    )
}

interface PacientCardProps{
    pacientName: string,
    pacient_id: string
}

export default function PacientCard({pacientName,pacient_id}:PacientCardProps){
    return(
        <TouchableOpacity style={pacientCardStyle.container}>
            <PacientCardName pacientName={pacientName}/>
            <PacientCardId pacient_id={pacient_id}/>
        </TouchableOpacity>
    )
}

const pacientCardStyle = StyleSheet.create({
    container:{
        height:"100%",
        flexDirection: "column",
    }
})