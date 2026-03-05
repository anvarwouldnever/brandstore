import { Alert } from "react-native";
import {  navigationRef } from "../navigation/utils/navigate";

let isAlertVisible = false;

export const alertHandler = (screen?: string) => {
    if (isAlertVisible) return;

    const targetScreen = screen ?? "Main";
    const currentRoute = navigationRef.getCurrentRoute()?.name;

    isAlertVisible = true;

    Alert.alert("Соединение прервано", "Проверьте подключение к сети и попробуйте снова",
        [
            {
                text: "ОК",
                onPress: () => { isAlertVisible = false },
            },
        ]
    );
};