import { useRouter } from 'expo-router'
import { useMemo, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

import { useThemeColors } from '@/hooks/useThemeColors'

import { ChangeLanguage } from '@/components/ChangeLanguage'
import { PhoneInput } from '@/components/PhoneInput'
import { IPhone } from '@/components/PhoneInput/phone.interface'
import ButtonTemplate from '@/templates/Button'
import InputTemplate from '@/templates/Input'

const Page = () => {
    const { t } = useTranslation()
    const router = useRouter()
    const themeColors = useThemeColors()

    const [phone, setPhone] = useState<IPhone>({ callingCode: '', phoneNumber: '', countryCode: ''})
    const [password, setPassword] = useState('')

    const isPhoneValid = useMemo(() => {
        if(phone.phoneNumber.length !== 9) return false

        return true
    }, [phone])

    const isPasswordValid = useMemo(() => {
        if(password.length <= 4) return false

        return true
    }, [password])

    const isFormDisabled = useMemo(() => {
        if(isPhoneValid && isPasswordValid) return false

        return true
    }, [isPhoneValid, isPasswordValid])

    const onLoginPress = () => {
        if(isFormDisabled) return

        console.log(phone, password)
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={[ styles.container, { backgroundColor: themeColors.background } ]}>
                <View style={{ flex: 1, width: '100%' }}>
                    <Text style={[ styles.pageTitle, { color: themeColors.primaryText } ]}>{t('login.text')}</Text>
                    <View style={ styles.languageContainer }>
                        <ChangeLanguage />
                    </View>
                </View>
                <View style={{ flex: 5, width: '80%', gap: 32 }}>
                    <PhoneInput onEnterPhone={ setPhone } />
                    <InputTemplate
                        type='password'
                        title={t('enter-password.input.title')}
                        placeholder={t('password.text')}
                        value={ password }
                        onChangeText={ setPassword }
                        error={ password.length <= 4 ? t('password-validation.text') : undefined }
                    />
                    <View>
                        <TouchableOpacity onPress={ () => console.log('forgot password?') }>
                            <Text style={[ styles.forgotPasswordText, { color: themeColors.primaryText } ]}>{t('forgot-password.text')}?</Text>
                        </TouchableOpacity>
                        <ButtonTemplate
                            title={t('login.text')}
                            type='primary'
                            disabled={ isFormDisabled }
                            fontSize={ 32 }
                            onPress={ onLoginPress }
                        />
                        <Trans
                            i18nKey="dont-have-account"
                            parent={Text}
                            components={{
                                signup: (
                                    <Text
                                        style={[ {fontWeight: 'bold'},  { color: themeColors.primaryColor } ]}
                                        onPress={ () => router.replace('/signup') }
                                    />
                                )
                            }}
                            style={[ styles.dontHaveAccountText, { color: themeColors.secondaryText } ]}
                        />  
                    </View>
                </View>
                <Image
                    style={ styles.imageContainer }
                    source={ require('@/assets/images/main.png') }
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Page

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center'
    },
    pageTitle: {
        marginTop: 16,
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    languageContainer: {
        position: 'absolute',
        right: 20,
        top: 20
    },
    forgotPasswordText: {
        marginBottom: 16
    },
    dontHaveAccountText: {
        fontSize: 16,
        marginTop: 16,
        textAlign: 'center',
    },
    imageContainer: {
        width: 256,
        height: 256,
        position: 'absolute',
        zIndex: -1,
        bottom: '0%',
        left: '50%',
        transform: 'translate(-50%, 0%)'
    }
})
