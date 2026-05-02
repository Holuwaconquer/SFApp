import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

export const unstable_settings = {
  headerShown: false,
};

// Enhanced mock messages with different content types
const MOCK_MESSAGES: Record<number, any[]> = {
  1: [
    { 
      id: 1, 
      sender: "other", 
      text: "Hi, are you available for a delivery?", 
      timestamp: "10:30 AM",
      status: "read"
    },
    { 
      id: 2, 
      sender: "self", 
      text: "Yes, I'm available. What's the pickup location?", 
      timestamp: "10:32 AM",
      status: "read"
    },
    { 
      id: 3, 
      sender: "other", 
      text: "Camp to Onikoko. Can you do it in 30 mins?", 
      timestamp: "10:33 AM",
      status: "read"
    },
    { 
      id: 4, 
      sender: "self", 
      text: "Sure, I'll be there. What's the package?", 
      timestamp: "10:35 AM",
      status: "delivered"
    },
    { 
      id: 5, 
      sender: "other", 
      text: "Just some documents. I'll have it ready", 
      timestamp: "10:36 AM",
      status: "read",
      hasAttachment: true
    },
    { 
      id: 6, 
      sender: "other", 
      text: "📍 I've dropped the pin at the pickup location", 
      timestamp: "10:40 AM",
      status: "read",
      type: "location"
    },
    { 
      id: 7, 
      sender: "other", 
      text: "Thanks for the delivery, it was quick!", 
      timestamp: "11:15 AM",
      status: "read"
    },
    { 
      id: 8, 
      sender: "self", 
      text: "You're welcome! Glad I could help. 😊", 
      timestamp: "11:16 AM",
      status: "sent"
    },
  ],
  2: [
    { id: 1, sender: "other", text: "When will you be here?", timestamp: "2:15 PM" },
    { id: 2, sender: "self", text: "I'm on my way, about 10 minutes", timestamp: "2:16 PM" },
  ],
};

export default function Chat() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { conversationId, name, avatarColor = "#4F46E5", jobId, status } = params;
  const [message, setMessage] = useState("");
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const inputRef = useRef<TextInput>(null);
  const [scaleAnim] = useState(new Animated.Value(1));
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [typing, setTyping] = useState(false);
  
  // Parse conversation ID
  let convId = 1; // default
  if (conversationId) {
    if (Array.isArray(conversationId)) {
      convId = parseInt(conversationId[0], 10) || 1;
    } else {
      convId = parseInt(conversationId as string, 10) || 1;
    }
  }
  
  const initialMessages = MOCK_MESSAGES[convId] || MOCK_MESSAGES[1];
  const [messages, setMessages] = useState(initialMessages);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return '#10B981';
      case 'in progress':
        return '#F59E0B';
      case 'scheduled':
        return '#3B82F6';
      default:
        return '#6B7280';
    }
  };

  useEffect(() => {
    const keyboardShowListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (event) => {
        setKeyboardHeight(event.endCoordinates.height);
        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    );

    const keyboardHideListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        setKeyboardHeight(0);
      }
    );

    return () => {
      keyboardShowListener.remove();
      keyboardHideListener.remove();
    };
  }, []);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      })
    ]).start();
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const newMessage = {
        id: messages.length + 1,
        sender: "self",
        text: message,
        timestamp: "Just now",
        status: "sent"
      };
      setMessages([...messages, newMessage]);
      setMessage("");
      
      // Simulate typing response
      setTyping(true);
      setTimeout(() => {
        const response = {
          id: messages.length + 2,
          sender: "other",
          text: "Got it! Thanks for the update.",
          timestamp: "Just now",
          status: "read"
        };
        setMessages(prev => [...prev, response]);
        setTyping(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 1500);
      
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const handlePickDocument = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
      });
      if (result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const newMessage = {
          id: messages.length + 1,
          sender: "self",
          text: `File: ${asset.name}`,
          timestamp: "Just now",
          status: "sent",
          hasAttachment: true,
          attachmentType: "document",
          fileName: asset.name
        };
        setMessages([...messages, newMessage]);
        setShowAttachmentModal(false);
      }
    } catch (error) {
      console.error("Error picking document:", error);
    }
  };

  const handlePickImage = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const newMessage = {
          id: messages.length + 1,
          sender: "self",
          text: "",
          timestamp: "Just now",
          status: "sent",
          hasAttachment: true,
          attachmentType: "image",
          imageUri: result.assets[0].uri
        };
        setMessages([...messages, newMessage]);
        setShowAttachmentModal(false);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const handleLocation = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const newMessage = {
      id: messages.length + 1,
      sender: "self",
      text: "📍 Here's my current location",
      timestamp: "Just now",
      status: "sent",
      type: "location"
    };
    setMessages([...messages, newMessage]);
    setShowAttachmentModal(false);
  };

  const handleCall = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Alert.alert(
      'Call Contact',
      `Call ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Calling...') },
      ]
    );
  };

  const renderMessage = ({ item }: { item: any }) => (
    <View style={[
      styles.messageContainer,
      item.sender === "self" ? styles.selfContainer : styles.otherContainer
    ]}>
      {item.sender === "other" && (
        <View style={[styles.otherAvatar, { backgroundColor: avatarColor as string }]}>
          <Text style={styles.otherAvatarText}>{getInitials(name as string)}</Text>
        </View>
      )}
      
      <View style={styles.messageContent}>
        {item.hasAttachment && item.attachmentType === "image" ? (
          <View style={[
            styles.messageBubble,
            item.sender === "self" ? styles.selfBubble : styles.otherBubble
          ]}>
            <Image 
              source={{ uri: item.imageUri }} 
              style={styles.imageAttachment}
              resizeMode="cover"
            />
            {item.text ? (
              <Text style={[
                styles.messageText,
                item.sender === "self" ? styles.selfText : styles.otherText
              ]}>
                {item.text}
              </Text>
            ) : null}
          </View>
        ) : item.hasAttachment && item.attachmentType === "document" ? (
          <Pressable 
            style={[
              styles.messageBubble,
              styles.documentBubble,
              item.sender === "self" ? styles.selfBubble : styles.otherBubble
            ]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={styles.documentIcon}>
              <Ionicons name="document-attach-outline" size={24} color="#3B82F6" />
            </View>
            <View style={styles.documentInfo}>
              <Text style={styles.documentName} numberOfLines={1}>
                {item.fileName}
              </Text>
              <Text style={styles.documentSize}>2.4 MB • PDF</Text>
            </View>
          </Pressable>
        ) : item.type === "location" ? (
          <Pressable 
            style={[
              styles.messageBubble,
              styles.locationBubble,
              item.sender === "self" ? styles.selfBubble : styles.otherBubble
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/tracking');
            }}
          >
            <View style={styles.locationIcon}>
              <Ionicons name="location" size={20} color="#EF4444" />
            </View>
            <View style={styles.locationInfo}>
              <Text style={[
                styles.messageText,
                item.sender === "self" ? styles.selfText : styles.otherText
              ]}>
                {item.text}
              </Text>
              <Text style={styles.locationSubtext}>Tap to view on map</Text>
            </View>
          </Pressable>
        ) : (
          <View style={[
            styles.messageBubble,
            item.sender === "self" ? styles.selfBubble : styles.otherBubble
          ]}>
            <Text style={[
              styles.messageText,
              item.sender === "self" ? styles.selfText : styles.otherText
            ]}>
              {item.text}
            </Text>
          </View>
        )}
        
        <View style={[
          styles.messageMeta,
          item.sender === "self" ? styles.selfMeta : styles.otherMeta
        ]}>
          <Text style={[
            styles.timestamp,
            item.sender === "self" ? styles.selfTimestamp : styles.otherTimestamp
          ]}>
            {item.timestamp}
          </Text>
          {item.sender === "self" && item.status && (
            <Ionicons 
              name={
                item.status === "read" ? "checkmark-done" :
                item.status === "delivered" ? "checkmark-done" :
                "checkmark"
              } 
              size={14} 
              color={
                item.status === "read" ? "#3B82F6" :
                item.status === "delivered" ? "#3B82F6" :
                "#94A3B8"
              } 
              style={styles.statusIcon}
            />
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea]} edges={['bottom','left','right']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      {/* Header */}
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Pressable 
            style={styles.backButton}
            onPress={() => {
              animatePress();
              router.back();
            }}
          >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <Ionicons name="arrow-back" size={24} color={colors.primary} />
            </Animated.View>
          </Pressable>
          
          <Pressable 
            style={styles.userInfo}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              // Show user profile/details
            }}
          >
            <View style={[styles.avatar, { backgroundColor: avatarColor as string }]}>
              <Text style={styles.avatarText}>{getInitials(name as string)}</Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName} numberOfLines={1}>{name}</Text>
              <View style={styles.userStatus}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>Online • {jobId}</Text>
              </View>
            </View>
          </Pressable>
          
          <View style={styles.headerActions}>
            <Pressable 
              style={styles.actionButton}
              onPress={handleCall}
            >
              <Ionicons name="call-outline" size={22} color={colors.primary} />
            </Pressable>
            <Pressable 
              style={styles.actionButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                // More options
              }}
            >
              <Ionicons name="ellipsis-vertical" size={22} color={colors.primary} />
            </Pressable>
          </View>
        </View>
        
        {/* Delivery Status Bar */}
        {status && (
          <View style={styles.statusBar}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor(status as string) }]} />
            <Text style={styles.statusText}>
              Delivery Status: <Text style={styles.statusHighlight}>{status}</Text>
            </Text>
          </View>
        )}
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
        style={styles.keyboardAvoidingContainer}
      >
        {/* Messages List */}
        <FlatList
          ref={flatListRef}
          style={styles.flatList}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.messagesList}
          scrollEnabled
          nestedScrollEnabled
          ListHeaderComponent={
            <View style={styles.chatHeader}>
              <Text style={styles.chatDate}>Today</Text>
            </View>
          }
          ListFooterComponent={
            typing ? (
              <View style={styles.typingIndicator}>
                <View style={styles.otherAvatar}>
                  <Text style={styles.otherAvatarText}>{getInitials(name as string)}</Text>
                </View>
                <View style={styles.typingBubble}>
                  <View style={styles.typingDots}>
                    <Animated.View style={styles.typingDot} />
                    <Animated.View style={[styles.typingDot, { animationDelay: '200ms' }]} />
                    <Animated.View style={[styles.typingDot, { animationDelay: '400ms' }]} />
                  </View>
                </View>
              </View>
            ) : null
          }
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {/* Message Input */}
        <View style={[
          styles.inputContainer,
          { paddingBottom: keyboardHeight > 0 ? keyboardHeight - insets.bottom : insets.bottom }
        ]}>
          <View style={styles.inputWrapper}>
            <Pressable 
              style={styles.attachButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setShowAttachmentModal(true);
              }}
            >
              <Ionicons name="add" size={24} color={colors.primary} />
            </Pressable>
            
            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="Type a message..."
              placeholderTextColor="#94A3B8"
              value={message}
              onChangeText={setMessage}
              multiline
              maxLength={500}
              returnKeyType="send"
              onSubmitEditing={handleSendMessage}
              blurOnSubmit={false}
            />
            
            {message.trim() ? (
              <Pressable
                style={styles.sendButton}
                onPress={handleSendMessage}
              >
                <LinearGradient
                  colors={[colors.primary, '#1A5FC8']}
                  style={styles.sendGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <MaterialIcons name="send" size={20} color="white" />
                </LinearGradient>
              </Pressable>
            ) : (
              <Pressable
                style={styles.voiceButton}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Ionicons name="mic-outline" size={22} color={colors.primary} />
              </Pressable>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Attachment Modal */}
      <Modal
        visible={showAttachmentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAttachmentModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowAttachmentModal(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHandle} />
                <Text style={styles.modalTitle}>Send Attachment</Text>
                
                <View style={styles.attachmentOptions}>
                  <Pressable 
                    style={styles.attachmentOption}
                    onPress={handlePickImage}
                  >
                    <View style={[styles.optionIcon, { backgroundColor: '#F0F9FF' }]}>
                      <Ionicons name="image-outline" size={28} color={colors.primary} />
                    </View>
                    <Text style={styles.optionText}>Photo</Text>
                  </Pressable>
                  
                  <Pressable 
                    style={styles.attachmentOption}
                    onPress={handlePickDocument}
                  >
                    <View style={[styles.optionIcon, { backgroundColor: '#F0F9FF' }]}>
                      <Ionicons name="document-attach-outline" size={28} color={colors.primary} />
                    </View>
                    <Text style={styles.optionText}>Document</Text>
                  </Pressable>
                  
                  <Pressable 
                    style={styles.attachmentOption}
                    onPress={handleLocation}
                  >
                    <View style={[styles.optionIcon, { backgroundColor: '#F0F9FF' }]}>
                      <Ionicons name="location-outline" size={28} color={colors.primary} />
                    </View>
                    <Text style={styles.optionText}>Location</Text>
                  </Pressable>
                  
                  <Pressable 
                    style={styles.attachmentOption}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setShowAttachmentModal(false);
                    }}
                  >
                    <View style={[styles.optionIcon, { backgroundColor: '#F0F9FF' }]}>
                      <Ionicons name="camera-outline" size={28} color={colors.primary} />
                    </View>
                    <Text style={styles.optionText}>Camera</Text>
                  </Pressable>
                </View>
                
                <Pressable 
                  style={styles.cancelButton}
                  onPress={() => setShowAttachmentModal(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

// Add LinearGradient import
import { LinearGradient } from 'expo-linear-gradient';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
    paddingBottom: 24,
    paddingTop: 50
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  userStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  onlineText: {
    fontSize: 13,
    color: '#e5e5e6',
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    marginHorizontal: 24,
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  statusHighlight: {
    color: '#1E293B',
    fontWeight: '600',
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  flatList: {
    flex: 1,
  },
  messagesList: {
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  chatHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  chatDate: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  messageContainer: {
    marginBottom: 16,
    flexDirection: 'row',
    maxWidth: '100%',
  },
  selfContainer: {
    justifyContent: 'flex-end',
  },
  otherContainer: {
    justifyContent: 'flex-start',
  },
  otherAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    alignSelf: 'flex-end',
  },
  otherAvatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  messageContent: {
    maxWidth: '80%',
  },
  messageBubble: {
    borderRadius: 20,
    padding: 12,
    maxWidth: '100%',
  },
  selfBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  selfText: {
    color: 'white',
    fontWeight: '500',
  },
  otherText: {
    color: '#1E293B',
    fontWeight: '500',
  },
  messageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  selfMeta: {
    justifyContent: 'flex-end',
  },
  otherMeta: {
    justifyContent: 'flex-start',
  },
  timestamp: {
    fontSize: 11,
    fontWeight: '500',
  },
  selfTimestamp: {
    color: '#94A3B8',
  },
  otherTimestamp: {
    color: '#94A3B8',
  },
  statusIcon: {
    marginLeft: 2,
  },
  imageAttachment: {
    width: 200,
    height: 150,
    borderRadius: 12,
    marginBottom: 8,
  },
  documentBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  documentIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  documentSize: {
    fontSize: 12,
    color: '#64748B',
  },
  locationBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationInfo: {
    flex: 1,
  },
  locationSubtext: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  typingBubble: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    maxHeight: 100,
    paddingVertical: 8,
    paddingHorizontal: 4,
    fontWeight: '500',
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 24,
    textAlign: 'center',
  },
  attachmentOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  attachmentOption: {
    alignItems: 'center',
    width: (Dimensions.get('window').width - 80) / 2,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  cancelButton: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },
});

// Add Dimensions import
import { Dimensions } from "react-native";
