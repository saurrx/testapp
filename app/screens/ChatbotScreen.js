import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, Avatar, Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';
import chatbotService from '../services/chatbotService';

const ChatbotScreen = ({ route, navigation }) => {
  // Get initial question from route params if available
  const initialQuestion = route.params?.initialQuestion || '';
  
  // State for chat messages
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your Berachain Yield Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  
  // State for current input and loading state
  const [input, setInput] = useState(initialQuestion);
  const [loading, setLoading] = useState(false);
  
  // Ref for scroll view to auto-scroll to bottom
  const scrollViewRef = useRef();
  
  // Function to handle sending a message
  const handleSend = async () => {
    if (input.trim() === '') return;
    
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    
    // Clear input and set loading state
    const userQuestion = input;
    setInput('');
    setLoading(true);
    
    try {
      // Get response from chatbot service
      const responseText = await chatbotService.generateResponse(
        userQuestion, 
        messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }))
      );
      
      // Add bot response
      const botResponse = {
        id: messages.length + 2,
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prevMessages => [...prevMessages, botResponse]);
    } catch (error) {
      console.error('Error getting chatbot response:', error);
      
      // Add error message
      const errorResponse = {
        id: messages.length + 2,
        text: "I'm sorry, I'm having trouble processing your question right now. Please try again later.",
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prevMessages => [...prevMessages, errorResponse]);
    } finally {
      setLoading(false);
    }
  };
  
  // Effect to send initial question if provided
  useEffect(() => {
    if (initialQuestion) {
      handleSend();
    }
  }, []);
  
  // Effect to scroll to bottom when messages change
  useEffect(() => {
    if (scrollViewRef.current) {
      setTimeout(() => {
        scrollViewRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);
  
  // Get suggested questions
  const suggestedQuestions = chatbotService.getSuggestedQuestions();
  
  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView 
        style={styles.messagesContainer}
        ref={scrollViewRef}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((message) => (
          <View 
            key={message.id} 
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userBubble : styles.botBubble
            ]}
          >
            {message.sender === 'bot' && (
              <Avatar.Image 
                size={40} 
                source={require('../assets/icon.png')} 
                style={styles.botAvatar}
              />
            )}
            <View style={[
              styles.messageContent,
              message.sender === 'user' ? styles.userMessageContent : styles.botMessageContent
            ]}>
              <Text style={[
                styles.messageText,
                message.sender === 'user' ? styles.userText : styles.botText
              ]}>
                {message.text}
              </Text>
            </View>
          </View>
        ))}
        
        {/* Loading indicator */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator animating={true} color={COLORS.primary} size="small" />
            <Text style={styles.loadingText}>Berabot is thinking...</Text>
          </View>
        )}
      </ScrollView>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your question..."
          multiline
          disabled={loading}
          right={
            <TextInput.Icon 
              icon="send" 
              onPress={handleSend} 
              disabled={loading || input.trim() === ''}
              color={input.trim() === '' ? COLORS.disabled : COLORS.primary}
            />
          }
        />
      </View>
      
      {/* Suggested Questions */}
      {messages.length <= 2 && !loading && (
        <Card style={styles.suggestionsCard}>
          <Card.Content>
            <Title style={styles.suggestionsTitle}>Suggested Questions</Title>
            <View style={styles.suggestionButtons}>
              {suggestedQuestions.slice(0, 4).map((question, index) => (
                <Button 
                  key={index}
                  mode="outlined" 
                  style={styles.suggestionButton}
                  onPress={() => {
                    setInput(question);
                    setTimeout(handleSend, 100);
                  }}
                >
                  {question}
                </Button>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  messageBubble: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    maxWidth: '80%',
  },
  userBubble: {
    alignSelf: 'flex-end',
  },
  botBubble: {
    alignSelf: 'flex-start',
  },
  botAvatar: {
    marginRight: SPACING.sm,
    backgroundColor: COLORS.primary,
  },
  messageContent: {
    borderRadius: 20,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  userMessageContent: {
    backgroundColor: COLORS.buttonPrimary,
  },
  botMessageContent: {
    backgroundColor: COLORS.surface,
  },
  userText: {
    color: COLORS.textLight,
  },
  botText: {
    color: COLORS.text,
  },
  messageText: {
    ...TYPOGRAPHY.body1,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: SPACING.md,
    padding: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    ...SHADOWS.small,
  },
  loadingText: {
    ...TYPOGRAPHY.body2,
    marginLeft: SPACING.sm,
  },
  inputContainer: {
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  input: {
    backgroundColor: COLORS.surface,
    maxHeight: 100,
  },
  suggestionsCard: {
    margin: SPACING.md,
    marginTop: 0,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  suggestionsTitle: {
    ...TYPOGRAPHY.heading4,
    marginBottom: SPACING.sm,
  },
  suggestionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  suggestionButton: {
    marginBottom: SPACING.sm,
    width: '48%',
    borderColor: COLORS.primary,
  },
});

export default ChatbotScreen;
