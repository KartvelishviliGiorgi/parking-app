import { useMemo } from "react"
import { useTranslation } from "react-i18next"
import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal'

import { useThemeColors } from "@/hooks/useThemeColors"

const ChangeLanguage = () => {
    const { i18n } = useTranslation()
    const themeColors = useThemeColors()

    const countryCode  = useMemo(() => {
        if(i18n.language === 'en') return 'US'

        return i18n.language.toUpperCase() as CountryCode
    }, [i18n.language])

    const handleButtonPress = (country: Country) => {
        const newLanguage = country.cca2 === 'US' ? 'en' : country.cca2.toLowerCase()

        i18n.changeLanguage(newLanguage)
    }

    return (
        <CountryPicker
            countryCodes={[ 'GE', 'US', 'UA' ]}
            countryCode={ countryCode }
            withFilter
            withFlag
            onSelect={ handleButtonPress }
            theme={{
                itemHeight: 64,
                fontSize: 20,
                backgroundColor: themeColors.background,
                onBackgroundTextColor: themeColors.primaryColor,
                primaryColorVariant: themeColors.primaryColor
            }}
        />
    )
}

export { ChangeLanguage }
