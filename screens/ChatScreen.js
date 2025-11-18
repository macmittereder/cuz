import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

// 10.0.2.2 is default android emulator localhost
const ws = new WebSocket("ws://localhost:9898");

const CHAT_COLORS = [
  "#FF6B9D",
  "#C44569",
  "#FFA502",
  "#FF6348",
  "#1E90FF",
  "#A29BFE",
  "#00D2FF",
  "#6C5CE7",
  "#FD79A8",
  "#FDCB6E",
];

const ChatScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { username } = route.params;
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  // Animation values
  const wiggleAnim = useRef(new Animated.Value(0)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    console.log("Trying to connect...");
    ws.onopen = () => {
      console.log("Websocket Connected.");
    };
    console.log(ws);

    // Wiggle animation for send button
    Animated.loop(
      Animated.sequence([
        Animated.timing(wiggleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(wiggleAnim, {
          toValue: -1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(wiggleAnim, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Spinning emoji animation
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const wiggle = wiggleAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-5deg', '5deg'],
  });

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  ws.onmessage = (response) => {
    let chat = JSON.parse(response.data);
    setChat(chat);
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    var post = {
      id: username,
      messageLength: message.length,
    };

    setMessage("");

    ws.send(JSON.stringify(post));
  };

  const getRandomColor = (index) => {
    return CHAT_COLORS[index % CHAT_COLORS.length];
  };

  const renderChatBubble = ({ item, index }) => {
    const backgroundColor = getRandomColor(index);

    return (
      <View style={styles.messageContainer}>
        <View style={[styles.messageBubble, { backgroundColor }]}>
          <Text style={styles.userName}>{item.id}</Text>
          <Text style={styles.messageText}>{item.message}</Text>
        </View>
        <Text style={styles.messageEmoji}>
          {index % 5 === 0 ? "😂" : index % 5 === 1 ? "🔥" : index % 5 === 2 ? "💯" : index % 5 === 3 ? "🎉" : "🤪"}
        </Text>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={["#667EEA", "#764BA2", "#F093FB", "#667EEA"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>CUZ CHAT ROOM</Text>
            <Text style={styles.headerSubtitle}>Welcome, {username}!</Text>
          </View>
          <Animated.View style={[styles.emojiHeader, { transform: [{ rotate: spin }] }]}>
            <Text style={styles.headerEmoji}>💬</Text>
          </Animated.View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.chatContainer}
          keyboardVerticalOffset={100}
        >
          <View style={styles.messagesContainer}>
            {chat.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>🦗</Text>
                <Text style={styles.emptyText}>No messages yet...</Text>
                <Text style={styles.emptySubtext}>Be the first to say "Cuz"!</Text>
              </View>
            ) : (
              <FlatList
                data={chat}
                keyExtractor={(item, index) => String(index)}
                renderItem={renderChatBubble}
                contentContainerStyle={styles.flatListContent}
              />
            )}
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.message}
                onChangeText={(text) => setMessage(text)}
                value={message}
                placeholder="Type something epic..."
                placeholderTextColor="#A29BFE"
                multiline
                maxLength={100}
              />
              <Text style={styles.characterCount}>
                {message.length}/100 z's
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
              onPress={() => sendMessage()}
              disabled={!message.trim()}
            >
              <LinearGradient
                colors={message.trim() ? ["#FF6B9D", "#C44569"] : ["#999", "#666"]}
                style={styles.sendButtonGradient}
              >
                <Text style={styles.sendButtonText}>SEND</Text>
                <Animated.Text style={[styles.sendEmoji, message.trim() && { transform: [{ rotate: wiggle }] }]}>
                  🚀
                </Animated.Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderBottomWidth: 3,
    borderBottomColor: "#FFE66D",
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerContent: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    textShadowColor: "#000000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFE66D",
    marginTop: 2,
  },
  emojiHeader: {
    padding: 5,
  },
  headerEmoji: {
    fontSize: 30,
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    padding: 15,
  },
  flatListContent: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 16,
    fontWeight: "500",
    color: "#FFE66D",
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  messageBubble: {
    flex: 1,
    padding: 15,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  userName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 5,
    textShadowColor: "#000000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  messageText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  messageEmoji: {
    fontSize: 24,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderTopWidth: 3,
    borderTopColor: "#FFE66D",
    gap: 10,
  },
  inputWrapper: {
    flex: 1,
  },
  message: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: "600",
    color: "#764BA2",
    borderWidth: 3,
    borderColor: "#FFE66D",
    maxHeight: 100,
  },
  characterCount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFE66D",
    textAlign: "right",
    marginTop: 5,
    marginRight: 5,
  },
  sendButton: {
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  sendButtonText: {
    fontSize: 16,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  sendEmoji: {
    fontSize: 20,
  },
});

export default ChatScreen;
