import { useState } from "react"
import { StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View } from "react-native"

import { useThemeColors } from "@/hooks/useThemeColors"

import PasswordShowIcon from '@/assets/images/eye-icon.svg'
import PasswordHideIcon from '@/assets/images/eye-slash-icon.svg'

type ModifiedInput = Omit<TextInputProps, 'style' | 'secureTextEntry' | 'editable'>

interface IProps extends ModifiedInput {
    title: string
    type?: 'text' | 'password'
    disabled?: boolean
    error?: string
}

const InputTemplate = ({ title, type = 'text', disabled, error, onBlur, onFocus, ...props }: IProps) => {
    const themeColors = useThemeColors()

    const [inputType, setInputType] = useState(type)
    const [isTyping, setIsTyping] = useState<boolean | null>(null)

    return (
        <View style={[ styles.container, { opacity: disabled ? 0.5 : 1 } ]}>
            {title.length ? (
                <Text
                    style={[
                        styles.titleText,
                        { color: themeColors.primaryColor }
                    ]}
                >
                    {title}
                </Text>
            ) : (
                <></>
            )}
            <TextInput
                autoCorrect={false}
                spellCheck={false}
                autoCapitalize={ (props.autoCapitalize && type !== 'password') ? props.autoCapitalize : 'none' }
                secureTextEntry={ inputType === 'password' }
                onFocus={ (e) => { setIsTyping(true); onFocus?.(e) } }
                onBlur={ (e) => { setIsTyping(false); onBlur?.(e) } }
                editable={ !disabled }
                { ...props }
                style={[
                    styles.inputContainer,
                    { marginTop: title.length ? 12 : 0 },
                    type === 'password' ? { paddingRight: 50 } : { },
                    { color: themeColors.primaryColor, borderColor: themeColors.primaryColor }
                ]}
                selectionColor={ themeColors.primaryColor }
            />
            {type === 'password' ? (
                <TouchableOpacity
                    style={ styles.buttonContainer }
                    onPress={ () => setInputType(current => current === 'password' ? 'text' : 'password')}
                >
                    {inputType === 'password' ? ( 
                        <PasswordShowIcon width={ 20 } height={ 20 } fill={themeColors.primaryColor} />
                    ) : (
                        <PasswordHideIcon width={ 20 } height={ 20 } fill={themeColors.primaryColor} />
                    )}
                </TouchableOpacity>
            ) : (<></>)}
            {error && error.length && isTyping === false ? (<Text style={[ styles.errorText, { color: themeColors.dangerColor } ]}>{error}</Text>) : (<></>)}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    titleText: {
        fontSize: 16,
        fontWeight: '500',
    },
    inputContainer: {
        paddingVertical: 20,
        paddingHorizontal: 24,
        borderWidth: 0.5,
        borderRadius: 8,
        fontSize: 16,
        fontWeight: '500'
    },
    buttonContainer: {
        position: 'absolute',
        right: 16,
        bottom: 20
    },
    errorText: {
        position: 'absolute',
        bottom: -20,
        right: 5,
        fontSize: 12
    }
})

export default InputTemplate
