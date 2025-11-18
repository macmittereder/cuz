import { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

const UsernameScreen = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");

  // Animation values
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Bouncing emojis animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -20,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulsing button animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotating title animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: -1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-3deg', '3deg'],
  });

  return (
    <LinearGradient
      colors={["#FF6B9D", "#C44569", "#FFA502", "#FF6348", "#C44569"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.innerContainer}>
        <Animated.Text style={[styles.mainTitle, { transform: [{ rotate }] }]}>
          WELCOME TO CUZ CHAT
        </Animated.Text>
        <Text style={styles.subtitle}>The Most Ridiculous Chat App Ever Made</Text>

        <Animated.View style={[styles.emojiRow, { transform: [{ translateY: bounceAnim }] }]}>
          <Text style={styles.emoji}>🤪</Text>
          <Text style={styles.emoji}>😂</Text>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.emoji}>🔥</Text>
          <Text style={styles.emoji}>💯</Text>
        </Animated.View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>ENTER YOUR EPIC SCREEN NAME</Text>
          <TextInput
            style={styles.userName}
            onChangeText={(text) => setUsername(text)}
            placeholder="YourAwesomeNameHere"
            placeholderTextColor="#FFA502"
            value={username}
          />
        </View>

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.enterButton}
            onPress={() => navigation.navigate("ChatScreen", { username: username || "Anonymous Cuz" })}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={["#00D2FF", "#3A7BD5", "#00D2FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>LET'S GO CUZ!</Text>
              <Text style={styles.buttonEmoji}>🚀</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.warningBox}>
          <Text style={styles.warningText}>⚠️ WARNING ⚠️</Text>
          <Text style={styles.warningSubtext}>
            This app converts all your messages to "Cuzzzz..."
          </Text>
          <Text style={styles.warningSubtext}>
            Message length = number of z's
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  mainTitle: {
    fontSize: 42,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 10,
    textShadowColor: "#000000",
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 5,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFE66D",
    textAlign: "center",
    marginBottom: 30,
    fontStyle: "italic",
  },
  emojiRow: {
    flexDirection: "row",
    marginBottom: 40,
    gap: 15,
  },
  emoji: {
    fontSize: 40,
  },
  inputContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 15,
    textShadowColor: "#000000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
    letterSpacing: 1,
  },
  userName: {
    height: 60,
    width: "90%",
    maxWidth: 350,
    borderColor: "#FFFFFF",
    borderWidth: 4,
    borderRadius: 30,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    backgroundColor: "#FFFFFF",
    color: "#C44569",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  enterButton: {
    width: "80%",
    maxWidth: 300,
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 10,
  },
  buttonGradient: {
    flexDirection: "row",
    paddingVertical: 18,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  buttonEmoji: {
    fontSize: 28,
  },
  warningBox: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderWidth: 3,
    borderColor: "#FFE66D",
    borderRadius: 15,
    padding: 20,
    width: "90%",
    maxWidth: 350,
    borderStyle: "dashed",
  },
  warningText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#FFE66D",
    textAlign: "center",
    marginBottom: 10,
  },
  warningSubtext: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 5,
  },
});

export default UsernameScreen;
