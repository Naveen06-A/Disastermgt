import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Bot, Send, Sparkles } from 'lucide-react-native';
import { faker } from '@faker-js/faker';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

const initialMessage: Message = {
  id: faker.string.uuid(),
  text: "Hello! I'm your AI Disaster Assistant. How can I help you today? You can ask me about active alerts, nearest resources, or how to volunteer.",
  sender: 'ai',
  timestamp: new Date().toISOString(),
};

const suggestedQueries = [
  "Latest critical alerts",
  "Find medical aid",
  "How to volunteer?",
  "Safety tips for floods",
];

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === '') return;

    const userMessage: Message = {
      id: faker.string.uuid(),
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: faker.string.uuid(),
        text: getAIResponse(input),
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      setIsTyping(false);
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };
  
  const handleSuggestedQuery = (query: string) => {
    setInput(query);
  };

  const getAIResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('alert')) {
      return `Searching for critical alerts... I've found 3 critical alerts:\n\n1. **Wildfire** in ${faker.location.city()}, ${faker.location.stateAbbr()} - High danger.\n2. **Flood Warning** for ${faker.location.county()} County - Evacuation recommended.\n3. **Hurricane Watch** for the coastal region of ${faker.location.state()}.`;
    }
    if (q.includes('medical') || q.includes('aid')) {
      return `Finding medical aid centers near you... Here are the closest options:\n\n1. **${faker.company.name()} Clinic** - ${faker.location.streetAddress()}\n2. **Emergency Field Hospital** - ${faker.location.streetAddress()}\n3. **Red Cross Medical Tent** - ${faker.location.streetAddress()}`;
    }
    if (q.includes('volunteer')) {
      return "That's great! You can sign up to be a volunteer in the 'Volunteers' tab. We have urgent needs for medical staff and logistics coordinators.";
    }
    if (q.includes('safety') || q.includes('tips')) {
      return "For floods, remember to: \n1. Move to higher ground immediately.\n2. Avoid walking or driving through floodwaters.\n3. Listen to emergency broadcasts for updates.\nStay safe!";
    }
    return "I'm sorry, I'm still learning. Can you please rephrase your question? You can ask me about alerts, resources, or volunteering.";
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageContainer, isUser ? styles.userMessageContainer : styles.aiMessageContainer]}>
        <Text style={isUser ? styles.userMessageText : styles.aiMessageText}>{item.text}</Text>
        <Text style={styles.timestamp}>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
        keyboardVerticalOffset={90}
      >
        <LinearGradient colors={['#0891b2', '#0e7490']} style={styles.header}>
          <Bot size={32} color="#ffffff" />
          <Text style={styles.headerTitle}>AI Disaster Assistant</Text>
          <Text style={styles.headerSubtitle}>Your real-time guide for support and information</Text>
        </LinearGradient>

        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.chatArea}
          contentContainerStyle={styles.chatContent}
          ListFooterComponent={isTyping ? <TypingIndicator /> : null}
        />

        <View style={styles.suggestionArea}>
          {suggestedQueries.map((query, index) => (
            <TouchableOpacity key={index} style={styles.suggestionChip} onPress={() => handleSuggestedQuery(query)}>
              <Text style={styles.suggestionText}>{query}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Ask for help or information..."
            value={input}
            onChangeText={setInput}
            placeholderTextColor="#9ca3af"
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Send size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const TypingIndicator = () => (
  <View style={[styles.messageContainer, styles.aiMessageContainer, styles.typingContainer]}>
    <Sparkles size={16} color="#6b7280" style={styles.typingDot} />
    <Text style={styles.aiMessageText}>AI is typing...</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  flex: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#a5f3fc',
    marginTop: 4,
    textAlign: 'center',
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
  },
  messageContainer: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  userMessageContainer: {
    alignSelf: 'flex-end',
    backgroundColor: '#0891b2',
  },
  aiMessageContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  userMessageText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
  },
  aiMessageText: {
    color: '#1f2937',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
  },
  timestamp: {
    fontSize: 10,
    color: '#9ca3af',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  suggestionArea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },
  suggestionChip: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  suggestionText: {
    color: '#0891b2',
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  textInput: {
    flex: 1,
    height: 48,
    backgroundColor: '#f3f4f6',
    borderRadius: 24,
    paddingHorizontal: 20,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#111827',
  },
  sendButton: {
    marginLeft: 12,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0891b2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDot: {
    marginRight: 8,
  },
});
