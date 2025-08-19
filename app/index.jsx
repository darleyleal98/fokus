import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { useFonts } from '@expo-google-fonts/poppins/useFonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CronometerContainer } from "./components/CronometerContainer";
import ImageContainer from "./components/ImageContainer";

const Home = () => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  let [fontsLoaded] = useFonts({ Poppins_600SemiBold });

  useEffect(() => {
    navigation.setOptions({ headerShown: false })
  }, [navigation]);

  const setIndexToFocus = () => {
    setIndex(0);
    setIsPlaying(false);
  };

  const setIndexToShortPause = () => {
    setIndex(1);
    setIsPlaying(false);
  };
  
  const setIndexToLongPause = () => {
    setIndex(2);
    setIsPlaying(false);
  };

  const startCountdown = () => { setIsPlaying(!isPlaying); };

  return (
    (!fontsLoaded) ? (
      <View style={{ flex: 1, backgroundColor: '#021123' }} />
    ) : (
      <View style={styles.container}>
        <StatusBar style="light"></StatusBar>
        <ImageContainer index={index}></ImageContainer>
        <View style={styles.cronometerCard}>
          <View style={styles.chipsRow}>
            <TouchableOpacity style={[styles.chipsButton, { backgroundColor: (index === 0) ? "#B872FF70" : "#144460" }]} activeOpacity={0.8} onPress={setIndexToFocus}>
              <Text style={styles.chipsText}>Focus</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.chipsButton, { backgroundColor: (index === 1) ? "#B872FF70" : "#144460" }]} activeOpacity={0.8} onPress={setIndexToShortPause}>
              <Text style={styles.chipsText}>Short pause</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.chipsButton, { backgroundColor: (index === 2) ? "#B872FF70" : "#144460" }]} activeOpacity={0.8} onPress={setIndexToLongPause}>
              <Text style={styles.chipsText}>Long pause</Text>
            </TouchableOpacity>
          </View>
          <CronometerContainer index={index} startCountdown={isPlaying}></CronometerContainer>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={startCountdown}>
              <Ionicons name={(isPlaying) ? 'pause' : 'play'} size={28} color='white' />
              <Text style={styles.buttonText}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123"
  },
  cronometerCard: {
    backgroundColor: "#144460",
    width: '95%',
    height: '48%',
    paddingTop: 32,
    paddingBottom: 32,
    borderRadius: 32,
    borderColor: '#B872FF',
    borderWidth: 2,
    justifyContent: 'space-between'
  },
  chipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16
  },
  chipsButton: {
    alignItems: 'center',
    paddingStart: 20,
    paddingEnd: 20,
    padding: 10,
    borderRadius: 100
  },
  chipsText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
    lineHeight: 24
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center'
  },
  button: {
    backgroundColor: "#B872FF70",
    padding: 10,
    width: '80%',
    borderRadius: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    marginLeft: 8,
    fontFamily: 'Poppins_600SemiBold',
    lineHeight: 38
  }
})

export default Home;