import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "@/hooks/useThemeColors";

import UserIcon from '@/assets/images/user-icon.svg';

const Header = () => {
    const themeColors = useThemeColors()
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.contentContainer, { marginTop: insets.top }]}>
            <UserIcon fill={ themeColors.primaryColor } width={ 32 } height={ 32 } />
            <Text style={[
                styles.usernameText,
                { color: themeColors.primaryColor }
            ]}>
                Demo User
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    contentContainer: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    usernameText: {
        fontWeight: 'bold',
        fontSize: 16,
        marginHorizontal: 8
    }
})

export { Header };

