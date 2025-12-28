import parsePhoneNumberFromString, { getExampleNumber } from 'libphonenumber-js';
import examples from 'libphonenumber-js/mobile/examples';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import CountryPicker, { Country, CountryCode, getCallingCode } from 'react-native-country-picker-modal';

import { useThemeColors } from '@/hooks/useThemeColors';
import InputTemplate from '@/templates/Input';

import { IPhone } from './phone.interface';

interface IProps {
    onEnterPhone: (phone: IPhone) => void
    disabled?: boolean
}

const PhoneInput = ({ onEnterPhone }: IProps ) => {
    const { t } = useTranslation()
    const themeColors = useThemeColors()

    const [countryCode, setCountryCode] = useState<CountryCode>('GE')
    const [callingCode, setCallingCode] = useState('')
    const [phone, setPhone] = useState('')

    const allowedCountryCodes: any[] = useMemo(() => [
        'US','TR', 'AM', 'IL', 'AZ', 'KZ', 'SA', 'UA', 'AL', 'AD', 'AT', 'BY',
        'BE', 'BA', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'GE', 'DE',
        'GR', 'HU', 'IS', 'IE', 'IT', 'XK', 'LV', 'LI', 'LT', 'LU', 'MT', 'MD',
        'MC', 'ME', 'NL', 'MK', 'NO', 'PL', 'PT', 'RO', 'SM', 'RS', 'SK', 'SI',
        'ES', 'SE', 'CH', 'GB', 'RU', 'NG', 'AE', 'PK', 'IN'
    ], [])

    useEffect(() => {
        const loadData = async() => {            
            const callingCode = await getCallingCode(countryCode)
            
            setCallingCode(callingCode)
        }

        loadData()
    }, [countryCode])

    const placeHolder = useMemo(() => {
        const exampleNumber = getExampleNumber(countryCode as any, examples)?.number ?? ''
        const parsedNumber = parsePhoneNumberFromString(exampleNumber)?.formatInternational() ?? ''
        const numberFormat = parsedNumber.replace(`+${callingCode} `, '').replaceAll(' ', '')
        const hidenNumber = numberFormat[0] + 'X'.repeat(numberFormat.length - 1)
        
        return hidenNumber
    }, [countryCode, callingCode])

    const onCountrySelect = (country: Country) => {
        setPhone('')
        setCountryCode(country.cca2)
    }

    useEffect(() => {
        if(phone.length === placeHolder.length) {
            onEnterPhone({ countryCode, callingCode, phoneNumber: phone })
        } else {
            onEnterPhone({ countryCode: '', callingCode: '', phoneNumber: '' })
        }
    }, [onEnterPhone, placeHolder, countryCode, callingCode, phone])

    return (
    <View>
        <Text style={[ styles.title, { color: themeColors.primaryColor}]}>{t('enter-mobile.input.title')}</Text>
        <View style={ styles.inputContainer }>
            <View style={[ styles.pickerContainer, { borderColor: themeColors.primaryColor } ]}>
                <CountryPicker
                    countryCodes={ allowedCountryCodes }
                    countryCode={ countryCode }
                    withFilter
                    withFlag
                    withCallingCodeButton
                    withCallingCode
                    onSelect={ onCountrySelect }
                    containerButtonStyle={{ alignItems: 'center' }}
                    theme={{
                        itemHeight: 64,
                        backgroundColor: themeColors.background,
                        onBackgroundTextColor: themeColors.primaryColor,
                        primaryColorVariant: themeColors.primaryColor
                    }}
                />
            </View>
            <View style={{ width: '64%' }}>
                <InputTemplate
                    title=''
                    keyboardType='number-pad'
                    placeholder={ placeHolder }
                    maxLength={ placeHolder.length }
                    value={ phone }
                    onChangeText={ setPhone }
                    error={ phone.length !== placeHolder.length ? t('phone-number-validation.text') : undefined }
                    contextMenuHidden
                />
            </View>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: '500'
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 12
    },
    pickerContainer: {
        height: '100%',
        width: 100,
        borderWidth: 0.5,
        borderRadius: 8,
        paddingVertical: 11
    }
})

export { PhoneInput };
