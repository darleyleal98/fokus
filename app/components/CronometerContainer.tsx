import { StyleSheet, Text, View } from "react-native";
import { Props } from "../utils/Props";
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';

export const CronometerContainer = ({ index, startCountdown }: Props) => {
    return (
        <View style={styles.cronometerContainer}>
            {
                index === 0 ? (
                    <CountdownCircleTimer
                        isPlaying={startCountdown}
                        duration={1500}
                        colors={['#3392d1ff', '#F7B801', '#A30000', '#A30000']}
                        colorsTime={[7, 5, 2, 0]}
                        size={242}
                    >
                        {({ remainingTime }) => (
                            <Text style={styles.cronometerText}>
                                {
                                    `${Math.floor(remainingTime / 60)}:${(remainingTime % 60).toString().padStart(2, '0')}`
                                }
                            </Text>
                        )}
                    </CountdownCircleTimer>) : null
            }
            {
                index === 1 ? (
                    <CountdownCircleTimer
                        isPlaying={startCountdown}
                        duration={900}
                        colors={['#3392d1ff', '#F7B801', '#A30000', '#A30000']}
                        colorsTime={[7, 5, 2, 0]}
                        size={242}
                    >
                        {({ remainingTime }) => (
                            <Text style={styles.cronometerText}>
                                {
                                    `${Math.floor(remainingTime / 60)}:${(remainingTime % 60).toString().padStart(2, '0')}`
                                }
                            </Text>
                        )}
                    </CountdownCircleTimer>) : null
            }
            {
                index === 2 ? (
                    <CountdownCircleTimer
                        isPlaying={startCountdown}
                        duration={3000}
                        colors={['#3392d1ff', '#F7B801', '#A30000', '#A30000']}
                        colorsTime={[7, 5, 2, 0]}
                        size={242}
                    >
                        {({ remainingTime }) => (
                            <Text style={styles.cronometerText}>
                                {
                                    `${Math.floor(remainingTime / 60)}:${(remainingTime % 60).toString().padStart(2, '0')}`
                                }
                            </Text>
                        )}
                    </CountdownCircleTimer>) : null
            }
        </View>
    )
};

const styles = StyleSheet.create({
    cronometerContainer: {
        width: '100%',
        alignContent: 'center',
        alignItems: 'center'
    },
    cronometerText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 58,
        fontFamily: 'Poppins_600SemiBold',
    },
});