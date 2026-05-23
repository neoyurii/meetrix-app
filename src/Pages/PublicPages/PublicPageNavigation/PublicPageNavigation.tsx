import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginPage from "../Login/Login";
import { createStaticNavigation } from "@react-navigation/native";

const rootPublicPagesNavigator = createNativeStackNavigator({
    screens:{
        Login: LoginPage,
    },
    screenOptions:{
        headerShown: false
    }
})

export const PublicPagesNavigation = createStaticNavigation(rootPublicPagesNavigator)