
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

interface IOption {
  title: string
  value: string | number
  color: string
}

interface IProps {
  options: [IOption, IOption]
  selectedOption: IOption
  onOptionSelect: (option: IOption) => void
}

const SwitcherTemplate = ({ options, selectedOption, onOptionSelect }: IProps) => {
  const ELEMENT_WIDTH = useMemo(() => {
    const minElementWidth = 64

    const maxElementWidth = options[0].title.length > options[1].title.length ?
      options[0].title.length :
      options[1].title.length

    const result = (maxElementWidth * 8.5) + 4
    
    return result > minElementWidth ? result : minElementWidth
  }, [options])

  const isActive = useSharedValue(selectedOption.value)

  const toggleSwitch = () => {
    const result = isActive.value === options[0].value ? options[1] : options[0]

    onOptionSelect(result)

    return isActive.value = result.value
  }

  const backgroundStyle = useAnimatedStyle(() => {
    const color = options.find(item => item.value === isActive.value)?.color ?? 'white'

    return {
      transform: [{
        translateX: withTiming(
          isActive.value === options[0].value ? 0 : ELEMENT_WIDTH,
          { duration: 500 }
        )
      }],
      backgroundColor: withTiming(
        color,
        { duration: 500 }
      )
    }
  })

  const option1TextStyle = useAnimatedStyle(() => {
    const color = isActive.value === options[0].value ? 'white' : options[0].color

    return {
      color: withTiming(
        color,
        { duration: 500 }
      )
    }
  })

  const option2TextStyle = useAnimatedStyle(() => {
    const color = isActive.value === options[1].value ? 'white' : options[1].color

    return {
      color: withTiming(
        color,
        { duration: 500 }
      )
    }
  })

  const shadowStyles = useAnimatedStyle(() => {
    const color = options.find(item => item.value !== isActive.value)?.color ?? 'white'

    return {
        shadowOffset: {
            width: withTiming(isActive.value === options[0].value ? 4 : -4, { duration: 500 }),
            height: 4
        },
        shadowOpacity: 0.3,
        shadowColor: withTiming(color, { duration: 500 })
    }
  })

  return (
    <AnimatedPressable onPress={toggleSwitch} style={ [styles.pressableContainer, shadowStyles] }>
      <View style={[styles.contentContainer, { width: ELEMENT_WIDTH * 2 }]}>
        <Animated.View style={[styles.backgroundContainer, { width: ELEMENT_WIDTH }, backgroundStyle]} />
        <View style={{ flexDirection: 'row' }}>
            <View style={[styles.elementContainer, { width: ELEMENT_WIDTH }]}>
                <Animated.Text style={[styles.text, option1TextStyle]}>{options[0].title}</Animated.Text>
            </View>
            <View style={[styles.elementContainer, { width: ELEMENT_WIDTH }]}>
                <Animated.Text style={[styles.text, option2TextStyle]}>{options[1].title}</Animated.Text>
            </View>
        </View>
      </View>
    </AnimatedPressable>
  )
}

const styles = StyleSheet.create({
  pressableContainer: {
    shadowOffset: {
        width: -4,
        height: 4
    },
    shadowOpacity: 0.3,
  },
  contentContainer: {
    height: 32,
    borderRadius: 25,
    backgroundColor: '#eee',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  backgroundContainer: {
    position: 'absolute',
    height: '100%',
    borderRadius: 25,
    borderWidth: 1
  },
  elementContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    fontWeight: 'bold',
    fontSize: 12,
  },
})

export { SwitcherTemplate };
