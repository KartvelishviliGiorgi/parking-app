import React, { useMemo } from "react"
import { Keyboard, StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps } from "react-native"
import { SvgProps } from "react-native-svg"

import { useThemeColors } from "@/hooks/useThemeColors"

type ButtonType = 'primary' | 'secondary' | 'primaryDanger' | 'secondaryDanger'

interface IProps extends Omit<TouchableOpacityProps, 'style'> {
    title: string
    type: ButtonType
    fontSize?: number
    textTransformType?: TextStyle["textTransform"];
    Icon?: React.ComponentType<SvgProps>
}

const ButtonTemplate = ({ title, type, fontSize, textTransformType, Icon, onPress, ...props }: IProps) => {
    const themeColors = useThemeColors()

    const buttonStyle = useMemo(() => ({
        primary: {
            textColor: 'white',
            borderColor: undefined,
            backgroundColor: themeColors.primaryColor
        },
        secondary: {
            textColor: themeColors.primaryColor,
            borderColor: themeColors.primaryColor,
            backgroundColor: themeColors.background            
        },
        primaryDanger: {
            textColor: 'white',
            borderColor: undefined,
            backgroundColor: themeColors.dangerColor
        },
        secondaryDanger: {
            textColor: themeColors.dangerColor,
            borderColor: themeColors.dangerColor,
            backgroundColor: themeColors.background
        }
    }), [themeColors])

    return (
        <TouchableOpacity
            onPress={ e => { Keyboard.dismiss(); onPress?.(e) } }
            { ...props }
            style={[
                styles.container,
                {
                    borderWidth: type.includes('primary') ? 0 : 1,
                    borderColor: buttonStyle[type].borderColor,
                    backgroundColor: buttonStyle[type].backgroundColor
                },
                { opacity: props.disabled ? 0.5 : 1 }
            ]}
        >
            {Icon ? (
                <Icon
                    width={ fontSize }
                    height={ fontSize }
                    fill={ buttonStyle[type].textColor }
                />
            ) : (<></>)}
            <Text style={[
                styles.text,
                fontSize ? { fontSize } : { },
                { textTransform: textTransformType ?? 'none' },
                { color: buttonStyle[type].textColor }
            ]}>
                {title}
            </Text>
        </TouchableOpacity>  
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: 8,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        paddingVertical: 10,
        gap: 8,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    }
})

export default ButtonTemplate
