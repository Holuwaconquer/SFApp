import { Ionicons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../theme/colors";

const CONVERSATIONS = [
  {
    id: 1,
    name: "Adeyi Olaniyan",
    lastMessage: "Thanks for the delivery, it was quick!",
    timestamp: "2 mins ago",
    unread: true,
    unreadCount: 3,
    avatarColor: "#4F46E5",
    isOnline: true,
    jobId: "JOB-001",
    deliveryStatus: "Delivered",
  },
  {
    id: 2,
    name: "Chioma Ibrahim",
    lastMessage: "When will you be here? I need the package by 3 PM.",
    timestamp: "1 hour ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#10B981",
    isOnline: false,
    jobId: "JOB-002",
    deliveryStatus: "In Progress",
  },
  {
    id: 3,
    name: "John Adeyemi",
    lastMessage: "Perfect! See you soon. Can you bring it to the back entrance?",
    timestamp: "3 hours ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#F59E0B",
    isOnline: true,
    jobId: "JOB-003",
    deliveryStatus: "Scheduled",
  },
  {
    id: 4,
    name: "Zainab Akolade",
    lastMessage: "The package arrived damaged. Please contact me ASAP.",
    timestamp: "Yesterday",
    unread: true,
    unreadCount: 2,
    avatarColor: "#EF4444",
    isOnline: false,
    jobId: "JOB-004",
    deliveryStatus: "Completed",
  },
  {
    id: 5,
    name: "Tunde Olanrewaju",
    lastMessage: "Can you help with another delivery tomorrow? Same route.",
    timestamp: "2 days ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#8B5CF6",
    isOnline: true,
    jobId: "JOB-005",
    deliveryStatus: "Completed",
  },
  {
    id: 6,
    name: "Sarah Johnson",
    lastMessage: "Thanks for the quick service! 😊",
    timestamp: "3 days ago",
    unread: false,
    unreadCount: 0,
    avatarColor: "#EC4899",
    isOnline: false,
    jobId: "JOB-006",
    deliveryStatus: "Completed",
  },
];

const MESSAGE_TYPES = [
  { id: "all", label: "All", icon: "chatbubbles-outline" },
  { id: "unread", label: "Unread", icon: "mail-unread-outline" },
  { id: "active", label: "Active", icon: "time-outline" },
  { id: "completed", label: "Completed", icon: "checkmark-done-outline" },
];

export default function Messages() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showConversationOptions, setShowConversationOptions] = useState(false);
  const [showUserPicker, setShowUserPicker] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [scaleAnim] = useState(new Animated.Value(1));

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

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const availableUsers = [
    { id: 101, name: "Adaeze Okafor", avatarColor: "#4F46E5", isOnline: true },
    { id: 102, name: "Chinedu Nwachukwu", avatarColor: "#0EA5E9", isOnline: false },
    { id: 103, name: "Efe Amadi", avatarColor: "#10B981", isOnline: true },
    { id: 104, name: "Funke Balogun", avatarColor: "#EC4899", isOnline: true },
  ];

  const startNewConversation = (user: any) => {
    setShowUserPicker(false);

    const existing = conversations.find((c: any) => c.name === user.name);
    if (existing) {
      router.push({ pathname: "/chat", params: { conversationId: existing.id, name: existing.name, avatarColor: existing.avatarColor } } as any);
      return;
    }

    const newConv = {
      id: Date.now(),
      name: user.name,
      lastMessage: "New conversation started",
      timestamp: "Just now",
      unread: true,
      unreadCount: 1,
      avatarColor: user.avatarColor,
      isOnline: user.isOnline,
      jobId: "JOB-NEW",
      deliveryStatus: "Pending",
    };

    setConversations((prev) => [newConv, ...prev]);
    router.push({ pathname: "/chat", params: { conversationId: newConv.id, name: newConv.name, avatarColor: newConv.avatarColor } } as any);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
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

  const filteredConversations = CONVERSATIONS.filter(convo => {
    // Filter by search query
    const matchesSearch = searchQuery === '' || 
      convo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      convo.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by type
    if (selectedType === "unread") return matchesSearch && convo.unread;
    if (selectedType === "active") return matchesSearch && convo.isOnline;
    if (selectedType === "completed") {
      return matchesSearch && convo.deliveryStatus.toLowerCase() === 'completed';
    }
    
    return matchesSearch;
  });

  const unreadCount = CONVERSATIONS.filter(c => c.unread).length;

  const renderConversationItem = ({ item }: { item: any }) => (
    <View style={styles.conversationCard}>
      <Pressable 
        style={styles.conversationContent}
        onPress={() => {
          animatePress();
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push({
            pathname: "/chat",
            params: { 
              conversationId: item.id, 
              name: item.name,
              avatarColor: item.avatarColor,
              jobId: item.jobId,
              status: item.deliveryStatus
            }
          } as any);
        }}
      >
        {/* Avatar with Online Status - Clickable for Profile */}
        <Pressable 
          style={styles.avatarContainer}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            // Navigate to user profile
            router.push({
              pathname: "/user-profile",
              params: { 
                userId: item.id,
                name: item.name,
                avatarColor: item.avatarColor,
                isOnline: item.isOnline,
                jobId: item.jobId
              }
            } as any);
          }}
        >
          <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
            <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
          </View>
          {item.isOnline && (
            <View style={styles.onlineIndicator} />
          )}
        </Pressable>
        
        {/* Message Info */}
        <View style={styles.messageInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, item.unread && styles.nameUnread]}>
              {item.name}
            </Text>
            <View style={styles.timestampContainer}>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
          </View>
          
          {/* Message Preview */}
          <Text 
            style={[styles.lastMessage, item.unread && styles.lastMessageUnread]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>
          
          {/* Delivery Status Badge */}
          <View style={styles.metaRow}>
            <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.deliveryStatus)}15` }]}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.deliveryStatus) }]} />
              <Text style={[styles.statusText, { color: getStatusColor(item.deliveryStatus) }]}>
                {item.jobId} • {item.deliveryStatus}
              </Text>
            </View>
          </View>
        </View>
        
        {/* Unread Indicator */}
        {item.unread && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadCount}>
              {item.unreadCount > 9 ? '9+' : item.unreadCount}
            </Text>
          </View>
        )}

        {/* 3-dots Menu Button */}
        <Pressable 
          style={styles.menuButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setSelectedConversation(item);
            setShowConversationOptions(true);
          }}
        >
          <Ionicons name="ellipsis-vertical" size={20} color="#64748B" />
        </Pressable>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Messages</Text>
            <Text style={styles.subtitle}>
              {unreadCount} unread {unreadCount === 1 ? 'message' : 'messages'}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable 
              style={styles.iconButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setShowFilterModal(true);
              }}
            >
              <Ionicons name="filter-outline" size={22} color={colors.primary} />
            </Pressable>
            <Pressable 
              style={styles.iconButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setShowUserPicker(true);
              }}
            >
              <Ionicons name="add" size={24} color={colors.primary} />
            </Pressable>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages or contacts..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#94A3B8" />
            </Pressable>
          ) : null}
        </View>

        {/* Message Type Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {MESSAGE_TYPES.map((type) => (
            <Pressable
              key={type.id}
              style={[
                styles.filterButton,
                selectedType === type.id && styles.filterButtonActive
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedType(type.id);
              }}
            >
              <Ionicons 
                name={type.icon as any} 
                size={16} 
                color={selectedType === type.id ? 'white' : colors.primary} 
              />
              <Text style={[
                styles.filterButtonText,
                selectedType === type.id && styles.filterButtonTextActive
              ]}>
                {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      
      {/* Conversations List */}
      {filteredConversations.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="chatbubbles-outline" size={64} color="#CBD5E1" />
          </View>
          <Text style={styles.emptyTitle}>No Messages Found</Text>
          <Text style={styles.emptyText}>
            {searchQuery 
              ? "No messages match your search"
              : "Start a conversation with your customers"}
          </Text>
          <Pressable 
            style={styles.newChatButton}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          >
            <Ionicons name="add" size={20} color="white" />
            <Text style={styles.newChatText}>New Chat</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredConversations}
          renderItem={renderConversationItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowFilterModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Messages</Text>
            
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>Sort By</Text>
              {['Newest First', 'Oldest First', 'Unread First', 'Name A-Z'].map((option) => (
                <Pressable key={option} style={styles.modalOption}>
                  <Text style={styles.modalOptionText}>{option}</Text>
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                </Pressable>
              ))}
            </View>
            
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>Delivery Status</Text>
              {['All Statuses', 'Active Only', 'Completed Only', 'With Issues'].map((option) => (
                <Pressable key={option} style={styles.modalOption}>
                  <Text style={styles.modalOptionText}>{option}</Text>
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                </Pressable>
              ))}
            </View>
            
            <View style={styles.modalActions}>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => setShowFilterModal(false)}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                  setShowFilterModal(false);
                }}
              >
                <Text style={styles.modalButtonPrimaryText}>Apply Filters</Text>
              </Pressable>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {showUserPicker && (
        <Modal
          visible={showUserPicker}
          transparent
          animationType="fade"
          onRequestClose={() => setShowUserPicker(false)}
        >
          <Pressable style={styles.modalOverlay} onPress={() => setShowUserPicker(false)}>
            <View style={styles.userPickerModal}>
              <Text style={styles.userPickerTitle}>Choose a user to chat with</Text>
              {availableUsers.map((user) => (
                <Pressable
                  key={user.id}
                  style={styles.userPickerItem}
                  onPress={() => startNewConversation(user)}
                >
                  <View style={[styles.avatar, { backgroundColor: user.avatarColor }]}>
                    <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
                  </View>
                  <Text style={styles.userName}>{user.name}</Text>
                </Pressable>
              ))}
              <Pressable style={styles.userPickerCancel} onPress={() => setShowUserPicker(false)}>
                <Text style={styles.userPickerCancelText}>Cancel</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>
      )}

      {/* Conversation Options Modal */}
      <Modal
        visible={showConversationOptions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowConversationOptions(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowConversationOptions(false)}
        >
          <View style={styles.optionsModalContent}>
            {selectedConversation && (
              <>
                <View style={styles.optionsHeader}>
                  <View style={[styles.optionsAvatar, { backgroundColor: selectedConversation.avatarColor }]}>
                    <Text style={styles.optionsAvatarText}>{getInitials(selectedConversation.name)}</Text>
                  </View>
                  <View style={styles.optionsUserInfo}>
                    <Text style={styles.optionsUserName}>{selectedConversation.name}</Text>
                    <Text style={styles.optionsUserStatus}>{selectedConversation.deliveryStatus}</Text>
                  </View>
                </View>

                <View style={styles.optionsList}>
                  <Pressable 
                    style={styles.optionItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setShowConversationOptions(false);
                      router.push({
                        pathname: "/user-profile",
                        params: { 
                          userId: selectedConversation.id,
                          name: selectedConversation.name,
                          avatarColor: selectedConversation.avatarColor,
                          isOnline: selectedConversation.isOnline,
                          jobId: selectedConversation.jobId
                        }
                      } as any);
                    }}
                  >
                    <Ionicons name="person-outline" size={20} color="#64748B" />
                    <Text style={styles.optionText}>View Profile</Text>
                  </Pressable>

                  <Pressable 
                    style={styles.optionItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      // Mark as read/unread logic would go here
                      setShowConversationOptions(false);
                    }}
                  >
                    <Ionicons name={selectedConversation.unread ? "mail-open-outline" : "mail-outline"} size={20} color="#64748B" />
                    <Text style={styles.optionText}>
                      {selectedConversation.unread ? "Mark as Read" : "Mark as Unread"}
                    </Text>
                  </Pressable>

                  <Pressable 
                    style={styles.optionItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      // Archive conversation logic would go here
                      setShowConversationOptions(false);
                    }}
                  >
                    <Ionicons name="archive-outline" size={20} color="#64748B" />
                    <Text style={styles.optionText}>Archive Conversation</Text>
                  </Pressable>

                  <Pressable 
                    style={styles.optionItem}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      // Block user logic would go here
                      setShowConversationOptions(false);
                    }}
                  >
                    <Ionicons name="ban-outline" size={20} color="#EF4444" />
                    <Text style={[styles.optionText, styles.optionTextDanger]}>Block User</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

// Add ScrollView import and component

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
    paddingVertical: 0,
  },
  filterScroll: {
    marginBottom: 4,
  },
  filterContainer: {
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    gap: 6,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  filterButtonTextActive: {
    color: 'white',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  conversationCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  conversationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: 'white',
  },
  messageInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    flex: 1,
  },
  nameUnread: {
    color: '#1E293B',
    fontWeight: '700',
  },
  timestampContainer: {
    marginLeft: 8,
  },
  timestamp: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
  },
  lastMessage: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 8,
    lineHeight: 20,
  },
  lastMessageUnread: {
    color: '#1E293B',
    fontWeight: '500',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  unreadCount: {
    fontSize: 10,
    fontWeight: '700',
    color: 'white',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 80,
  },
  userPickerModal: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  userPickerTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: '#1E293B',
  },
  userPickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  userName: {
    fontSize: 15,
    marginLeft: 10,
    color: '#1E293B',
    fontWeight: '600',
  },
  userPickerCancel: {
    marginTop: 12,
    alignSelf: 'flex-end',
  },
  userPickerCancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: '80%',
    lineHeight: 22,
  },
  newChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  newChatText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    width: '90%',
    overflowY: 'auto',
    paddingBottom: 40,
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 24,
    textAlign: 'center',
  },
  modalSection: {
    marginBottom: 24,
  },
  modalSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonPrimary: {
    backgroundColor: colors.primary,
  },
  modalButtonSecondary: {
    backgroundColor: '#F1F5F9',
  },
  modalButtonPrimaryText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
  },
  modalButtonSecondaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
  },
  menuButton: {
    padding: 8,
    marginLeft: 8,
  },
  optionsModalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '60%',
  },
  optionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  optionsAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionsAvatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  optionsUserInfo: {
    flex: 1,
  },
  optionsUserName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  optionsUserStatus: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  optionsList: {
    gap: 4,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    gap: 16,
    borderRadius: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
    flex: 1,
  },
  optionTextDanger: {
    color: '#EF4444',
  },
});