import { ChangeLanguage } from "@/components/ChangeLanguage";
import { useThemeColors } from "@/hooks/useThemeColors";
import ButtonTemplate from "@/templates/Button";
import { useRouter } from "expo-router";
import { Trans, useTranslation } from "react-i18next";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";

// const awsConfig = {
//   Auth: {
//     Cognito: {
//       userPoolId: 'us-east-1_MPStc2WAC',       // <--- ჩასვი შენი Pool Id
//       userPoolClientId: "5sl7s4hi5bpftkepfidmcdc8n0", // <--- ჩასვი შენი Client Id
//       region: "es-east-1"                       // <--- ჩასვი შენი Region
//     }
//   }
// };

const Page = () => {
    const themeColors = useThemeColors()

    const router = useRouter()

    const { t } = useTranslation()

    return (
        <SafeAreaView style={[ styles.container,  { backgroundColor: themeColors.background } ]}>
            <View style={ styles.changeLanguageContainer }>
                <ChangeLanguage />
            </View>

            <Image style={{ width: 256, height: 256, marginTop: 128, marginBottom: 64, borderRadius: 128 }} source={require('@/assets/images/main.png')} />

            <View style={{ alignItems: 'center', marginHorizontal: 32, gap: 20,  }}>
                <Text style={{ color: themeColors.primaryText, fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>{t('welcome.text')} Parking App</Text>
                <Trans
                    i18nKey="agreement"
                    parent={Text}
                    components={{
                        privacy: (
                            <Text
                                style={[ { color: themeColors.primaryColor }]}
                                onPress={() => console.log('PRIVACY_URL')}
                            />
                        ),
                        terms: (
                            <Text
                                style={[ { color: themeColors.primaryColor }]}
                                onPress={() =>console.log('TERMS_URL')}
                            />
                        ),
                    }}
                    style={[{ textAlign: 'center', color: themeColors.secondaryText }]}
                />
            </View>

            <View style={{ width: '80%', marginTop: 64 }}>
                <ButtonTemplate
                    onPress={ () => router.replace('/auth') }
                    type='primary'
                    title={t('agree.text')}
                    textTransformType='uppercase'
                    fontSize={ 30 }
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center'
    },
    changeLanguageContainer: {
        position: 'absolute',
        zIndex: 100,
        top: 88,
        right: 32
    }
})

export default Page
