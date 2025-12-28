import { useRouter } from 'expo-router'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

import { useThemeColors } from '@/hooks/useThemeColors'

import { ChangeLanguage } from '@/components/ChangeLanguage'
import { OtpInput } from '@/components/OtpInput'
import { PhoneInput } from '@/components/PhoneInput'
import { IPhone } from '@/components/PhoneInput/phone.interface'
import ButtonTemplate from '@/templates/Button'
import RadioButtonTemplate from '@/templates/RadioButton'

import TestIcon from '@/assets/images/test-icon.svg'
const Page = () => {
    const { t } = useTranslation()
    const router = useRouter()
    const themeColors = useThemeColors()

    const [isLoding, setIsLoading] = useState(false)
    const [step, setStep] = useState<'request-code' | 'personal-data' | 'verify-phone' | 'final'>('request-code')
    const [phone, setPhone] = useState<IPhone>({ callingCode: '', phoneNumber: '', countryCode: ''})
    const [isForeignUser, setIsForeignUser] = useState(false)

    const isPhoneValid = useMemo(() => {
        if(phone.phoneNumber.length !== 9) return false

        return true
    }, [phone])

    const isFormDisabled = useMemo(() => {
        if(step === 'request-code') {
            if(isPhoneValid)
                return false
        } else if(step === 'personal-data') {

        }
        else if(step === 'verify-phone') {
        
        }

        return true
    }, [step, isPhoneValid])

    const onBackButtonPress = () => {
        if(step === 'request-code') {
            router.replace('/auth')
            
        } else if(step === 'personal-data') {
            setPhone({ callingCode: '', phoneNumber: '', countryCode: ''})
        
            // await deleteRequestedCode()

            setStep('request-code')
        } else if(step === 'verify-phone') {
            
            setStep('personal-data')
        }
    }

    const onNextButtonPress = () => {
        if(isFormDisabled) return
console.log(phone)
        setStep(current => current === 'request-code' ? 'personal-data' : current === 'personal-data' ? 'verify-phone' : 'final')
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={[ styles.container, { backgroundColor: themeColors.background } ]}>
                <View style={{ flex: 1, width: '100%' }}>
                    <Text style={[ styles.pageTitle, { color: themeColors.primaryText } ]}>{t('register.text')}</Text>
                    <View style={ styles.languageContainer }>
                        <ChangeLanguage />
                    </View>
                </View>
                <View style={{ flex: 5, width: '80%', gap: 32, marginVertical: '30%' }}>
                    {step === 'request-code' ? (
                        <PhoneInput onEnterPhone={ setPhone } />
                    ) : step === 'personal-data' ? (
                        <>
                            <RadioButtonTemplate title='უცხო ქვეყნის მოქალაქე' size={ 20 } isChecked={isForeignUser} onChange={ setIsForeignUser }/>
                        </>
                    ) : step === 'verify-phone' ? (
                        <>
                            <OtpInput />
                            <View style={{ gap: 8, flexDirection: 'row', alignItems: 'center', opacity: 0.5 }}>
                                <Text style={{ fontWeight: 'bold', color: themeColors.primaryText }}>თავიდან გაგზავნა</Text>
                                <View style={{ paddingHorizontal: 4, paddingVertical: 4, borderRadius: 4, borderWidth: 0.3, borderColor: themeColors.primaryColor }}>
                                    <Text style={{ color: themeColors.primaryText }}>30 წამში</Text>
                                </View>
                            </View>
                        </>
                    ): <></>}

                    <ButtonTemplate
                        title={t('request-phone-verification.sign-up')}
                        type='primary'
                        fontSize={ 32 }
                        disabled={ isFormDisabled }
                        onPress={ onNextButtonPress }
                    />
                    <ButtonTemplate
                        title='უკან დაბრუნება'
                        type='secondary'
                        fontSize={ 16 }
                        onPress={ onBackButtonPress }
                    />
                </View>
                <View style={ styles.imageContainer}>
                <TestIcon width={ 475 } height={ 475 }/>
                </View>
                {/* <Image
                    style={ styles.imageContainer }
                    source={ require('@/assets/images/main.png') }
                /> */}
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
    imageContainer: {
        // width: 256,
        // height: 256,
        position: 'absolute',
        zIndex: -1,
        bottom: '-8%',
        left: '50%',
        transform: 'translate(-50%, 0%)'
    }
})
