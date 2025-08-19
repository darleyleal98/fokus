import { FOCUS, LONG_PAUSE, SHORT_PAUSE } from "@/assets/images";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { Props } from "../utils/Props";

const ImageContainer = ({ index }: Props) => {

    return (
        <View>
            {
                index === 0 ? <Image style={styles.image} source={FOCUS}></Image> : null
            }
            {
                index === 1 ? <Image style={styles.image} source={SHORT_PAUSE}></Image> : null
            }
            {
                index === 2 ? <Image style={styles.image} source={LONG_PAUSE}></Image> : null
            }
        </View>
    )
};

const styles = StyleSheet.create({
    image: {
        width: 350,
        height: 350,
        marginBottom: 32
    },
})

export default ImageContainer;