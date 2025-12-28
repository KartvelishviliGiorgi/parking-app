import { useTranslation } from 'react-i18next'
import { Text, View } from 'react-native'
import { OtpInput as OtpInputComponent } from 'react-native-otp-entry'

import { useThemeColors } from '@/hooks/useThemeColors'

const OtpInput = () => {
  const { t } = useTranslation()
  const themeColors = useThemeColors()

  return (
    <View>
      <Text style={{
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 12,
        color: themeColors.primaryColor
      }}>
        {t('otp.input.text')}
      </Text>
      <OtpInputComponent
        numberOfDigits={ 6 }
        focusColor={ themeColors.primaryColor }
        type='numeric'
        placeholder='*'
        theme={{
          pinCodeTextStyle: { fontSize: 20, color: themeColors.primaryColor },
          pinCodeContainerStyle: { height: 44, width: 44, borderWidth: 0.5, borderColor: themeColors.primaryColor },
        }}
      />
    </View>
  )
}

export { OtpInput }
