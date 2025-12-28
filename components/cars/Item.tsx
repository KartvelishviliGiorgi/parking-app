import { useState } from "react"
import { StyleSheet, Text, View } from "react-native"
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"

import { useThemeColors } from "@/hooks/useThemeColors"
import { SwitcherTemplate } from "@/templates/Switcher"
import { ICar } from "./car.interface"

import TestIcon from '@/assets/images/ellipsis-solid-full.svg'
import CountryIcon from '@/assets/images/flag.svg'
import CarIcon from '@/assets/images/test-car.svg'

const CarsItem = ({ item }: { item: ICar}) => {
    const themeColors = useThemeColors()

    const [activeStatus, setActiveStatus] = useState<'არააქტიური' | 'აქტიური'>('აქტიური')
    
    const activeStatusValue = useSharedValue(activeStatus)
    const containerBorder = useAnimatedStyle(() => {
        return {
            borderColor: withTiming(
                activeStatusValue.value === 'არააქტიური' ? themeColors.secondaryColor : themeColors.primaryColor,
                { duration: 500 }
            )
        }
    })

    return (
        <Animated.View style={ [styles.container, containerBorder] }>
            <View style={ [styles.titleContainer, { shadowColor: themeColors.primaryColor }] }>
                <Text style={ styles.titleText }>{item.title}</Text>
            </View>
            <TestIcon width={ 32 } height={ 32 } style={{
                position: 'absolute',
                top: 0,
                right: 8,
            }} />
            <View style={ styles.mainContainer }>
                {/* <Image width={ 32 } height={ 32 } source={ require('@/assets/images/test-car-png.png') }/> */}
                <CarIcon width={ 128 } height={ 128 } />
                <View style={ styles.infoContainer }>
                    <Text style={ styles.modelText }>Mercedes Benz</Text>
                    <View style={ styles.numberPlateContainer }>
                        <View style={ styles.countryContainer }>
                            <CountryIcon width={ 12 } height={ 12 }/>
                            {/* <Image width={4} height={4} source={ require('@/assets/images/flag.png') }/> */}
                            <Text style={ styles.countryText}>GE</Text>
                        </View>
                        <View style={ styles.serialNumberContainer }>
                            <Text style={ styles.serialNumberText }>{item.serial_number}</Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={ styles.statusContainer }>
                <SwitcherTemplate
                    options={[
                        { title: '   არააქტიური   ', value: 'in-active', color: themeColors.secondaryColor },
                        { title: '   აქტიური   ', value: 'active', color: themeColors.primaryColor }
                    ]}
                    selectedOption={
                        { title: 'აქტიური', value: 'active', color: themeColors.primaryColor }
                    }
                    onOptionSelect={ (option) => {
                        // activeStatusValue.value = option === 'აქტიური' ? 'აქტიური' : 'არააქტიური'
                        // setActiveStatus(option === 'აქტიური' ? 'აქტიური' : 'არააქტიური')
                    } }
                />
            </View>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    titleContainer: {
        position: 'absolute',
        top: -10,
        left: 8,
        backgroundColor: 'white',
        paddingHorizontal: 16,
        borderRadius: 3,
        shadowOffset: {
            width: 4,
            height: 4,
        },
        shadowOpacity: 0.3
    },
    titleText: {
        fontWeight: '500',
        fontSize: 16,
        color: '#282828'
    },
    container: {
        backgroundColor: 'white',
        borderWidth: 0.5,
        borderColor: '#0a7ea4',
        borderRadius: 5,
        paddingHorizontal: 16,
        paddingVertical: 16,
        shadowOffset: {
            width: 16,
            height: 16,
        },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    mainContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    infoContainer: {
        alignItems: 'center',
        gap: 12,
    },
    modelText: {
        fontWeight: 'bold',
        color: '#282828'
    },
    numberPlateContainer: {
        height: 32,
        flexDirection: 'row',
        borderWidth: 2,
        borderRadius: 3,
    },
    countryContainer: {
        paddingHorizontal: 4,
        backgroundColor: '#053fce',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    countryText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10
    },
    serialNumberContainer: {
        width: 105,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white'
    },
    serialNumberText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    statusContainer: {
        // marginHorizontal: 16,
        alignItems: 'center'
    },
})

export { CarsItem }
