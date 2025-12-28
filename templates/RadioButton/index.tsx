import { useMemo, useState } from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

import { useThemeColors } from "@/hooks/useThemeColors"

interface IProps {
    title: string
    size: number,
    isChecked: boolean,
    onChange: (isChecked: boolean) => void
}

const RadioButtonTemplate = ({ title, size, isChecked, onChange }: IProps) => {
    const themeColors = useThemeColors()

    const checkBoxSize = useMemo(() => size - 2, [size])

    const [checked, setChecked] = useState(isChecked)

    const handlePress = () => {
        setChecked(current => {
            const newStatus = !current

            onChange(newStatus)

            return newStatus
        })
    }
    
    return (
        <TouchableOpacity style={ styles.container } onPress={ handlePress }>
            <Text style={{ fontSize: size }}>{title}</Text>
            <View style={[ styles.parentContainer, { width: checkBoxSize, height: checkBoxSize } ]}>
                {checked ? (
                    <View style={[ styles.childContainer, {
                        width: checkBoxSize / 1.5,
                        height: checkBoxSize / 1.5,
                        backgroundColor: themeColors.primaryColor
                    } ]} />
                ) : (<></>)}
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    title: {

    },
    parentContainer: {
        borderWidth: 0.3,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '50%',
    },
    childContainer: {
        borderRadius: '50%'
    }
})

export default RadioButtonTemplate
