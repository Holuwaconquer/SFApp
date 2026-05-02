import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Animated,
    Dimensions,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import OtpInput from "../../components/OtpInput";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { generateNewOTP, validateOTP } from "../../utils/mockData";

const { width } = Dimensions.get('window');

const mockRecipients = [
  { id: 1, name: "Adeyi Olaniyan", phone: "+234 801 234 5678", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600" },
  { id: 2, name: "Kemi Adebayo", phone: "+234 802 345 6789", avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600" },
  { id: 3, name: "Tunde George", phone: "+234 803 456 7890", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600" },
  { id: 4, name: "Chinedu Uche", phone: "+234 804 567 8901", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=600" },
  { id: 5, name: "Funmi Ojo", phone: "+234 805 678 9012", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600" },
  { id: 6, name: "Ola Mide", phone: "+234 806 789 0123", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600" },
  { id: 7, name: "Bola Ahmed", phone: "+234 807 890 1234", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=600" },
  { id: 8, name: "Grace Okon", phone: "+234 808 901 2345", avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600" },
];

export default function SendMoney() {
  const router = useRouter();
  const [step, setStep] = useState<'details' | 'otp' | 'processing'>('details');
  const [method, setMethod] = useState<'card' | 'wallet'>('card');
  const [amount, setAmount] = useState<string>('');
  const [selected, setSelected] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [resendTimer, setResendTimer] = useState(0);
  
  const walletBalance = 128000;
  const isSendDisabled = !amount || !selected || parseFloat(amount) <= 0;

  const filteredRecipients = mockRecipients.filter(recipient =>
    recipient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipient.phone.includes(searchQuery)
  );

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

  const increaseAmount = () => {
    const current = parseFloat(amount) || 0;
    setAmount((current + 1000).toString());
  };

  const decreaseAmount = () => {
    const current = parseFloat(amount) || 0;
    if (current >= 1000) {
      setAmount((current - 1000).toString());
    }
  };

  const onSend = () => {
    if (!selected) {
      Alert.alert('Select Recipient', 'Please select a recipient to send money to.');
      return;
    }

    const amountNum = parseFloat(amount);
    if (!amountNum || amountNum <= 0) {
      Alert.alert('Enter Amount', 'Please enter a valid amount to send.');
      return;
    }

    if (method === 'wallet' && amountNum > walletBalance) {
      Alert.alert('Insufficient Balance', `Your wallet balance is ₦${walletBalance.toLocaleString()}. Please reduce the amount.`);
      return;
    }

    // Generate new OTP for this transfer
    generateNewOTP();
    setStep('otp');
  };

  const handleOtpComplete = (enteredOtp: string) => {
    if (validateOTP(enteredOtp)) {
      setStep('processing');
      // Process the transfer
      setTimeout(() => {
        setShowSuccess(true);
      }, 1500);
    } else {
      Alert.alert('Invalid OTP', 'The OTP you entered is incorrect or expired. Please try again.');
    }
  };

  const handleResendOtp = () => {
    generateNewOTP();
    setResendTimer(30);
    Alert.alert('OTP Sent', 'A new OTP has been sent to your registered phone number.');
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    const recipient = mockRecipients.find(r => r.id === selected);
    const tx = `TX${Date.now().toString().slice(-10)}`;
    
    router.push({
      pathname: '/receipt',
      params: {
        recipient: recipient?.name || '',
        amount: amount,
        tx: tx,
        method: method,
        timestamp: new Date().toISOString(),
      }
    });
  };

  // Render different steps
  if (step === 'otp') {
    return (
      <OtpInput
        title="Verify Transfer"
        subtitle="Enter the 6-digit code sent to your phone to confirm this transfer"
        onOtpComplete={handleOtpComplete}
        onResend={handleResendOtp}
        resendTimer={resendTimer}
      />
    );
  }

  if (step === 'processing') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.processingContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <View style={styles.processingIcon}>
              <Ionicons name="send-outline" size={48} color={colors.primary} />
            </View>
          </Animated.View>
          <Text style={styles.processingText}>Processing transfer...</Text>
          <Text style={styles.processingSubtext}>
            Sending ₦{Number(amount).toLocaleString()} to {mockRecipients.find(r => r.id === selected)?.name}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Main details step
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#2B7BEE', '#1E40AF']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={styles.headerRight} />
      </LinearGradient>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Amount Section */}
          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>How much would you like to send?</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>₦</Text>
              <TextInput
                style={styles.amountInput}
                keyboardType="numeric"
                placeholder="0.00"
                placeholderTextColor="#94A3B8"
                value={amount}
                onChangeText={(text) => {
                  const clean = text.replace(/[^0-9.]/g, '');
                  setAmount(clean);
                }}
                selectionColor="#2B7BEE"
              />
            </View>
            <Text style={styles.amountHelper}>
              Available: ₦{walletBalance.toLocaleString()}
            </Text>

            <View style={styles.amountControls}>
              <Pressable 
                style={styles.amountControlButton}
                onPress={decreaseAmount}
              >
                <Text style={styles.amountControlText}>-₦1,000</Text>
              </Pressable>
              <Pressable 
                style={styles.amountControlButton}
                onPress={() => setAmount('5000')}
              >
                <Text style={styles.amountControlText}>₦5,000</Text>
              </Pressable>
              <Pressable 
                style={styles.amountControlButton}
                onPress={() => setAmount('10000')}
              >
                <Text style={styles.amountControlText}>₦10,000</Text>
              </Pressable>
              <Pressable 
                style={styles.amountControlButton}
                onPress={increaseAmount}
              >
                <Text style={styles.amountControlText}>+₦1,000</Text>
              </Pressable>
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.methodCard}>
            <Text style={styles.sectionTitle}>Choose Payment Method</Text>
            <View style={styles.methodButtons}>
              <Pressable 
                style={[
                  styles.methodButton,
                  method === 'card' && styles.methodButtonActive
                ]}
                onPress={() => setMethod('card')}
              >
                <View style={styles.methodButtonContent}>
                  <View style={styles.methodIconContainer}>
                    <Ionicons name="card-outline" size={24} color={method === 'card' ? 'white' : '#2B7BEE'} />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={[
                      styles.methodTitle,
                      method === 'card' && styles.methodTitleActive
                    ]}>
                      Card Payment
                    </Text>
                    <Text style={[
                      styles.methodSubtitle,
                      method === 'card' && styles.methodSubtitleActive
                    ]}>
                      Visa •••••••••••• 1234
                    </Text>
                  </View>
                </View>
                <Ionicons 
                  name={method === 'card' ? 'radio-button-on' : 'radio-button-off'} 
                  size={24} 
                  color={method === 'card' ? '#2B7BEE' : '#CBD5E1'} 
                />
              </Pressable>

              <Pressable 
                style={[
                  styles.methodButton,
                  method === 'wallet' && styles.methodButtonActive
                ]}
                onPress={() => setMethod('wallet')}
              >
                <View style={styles.methodButtonContent}>
                  <View style={styles.methodIconContainer}>
                    <Ionicons name="wallet-outline" size={24} color={method === 'wallet' ? 'white' : '#2B7BEE'} />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={[
                      styles.methodTitle,
                      method === 'wallet' && styles.methodTitleActive
                    ]}>
                      Wallet
                    </Text>
                    <Text style={[
                      styles.methodSubtitle,
                      method === 'wallet' && styles.methodSubtitleActive
                    ]}>
                      Balance ₦{walletBalance.toLocaleString()}
                    </Text>
                  </View>
                </View>
                <Ionicons 
                  name={method === 'wallet' ? 'radio-button-on' : 'radio-button-off'} 
                  size={24} 
                  color={method === 'wallet' ? '#2B7BEE' : '#CBD5E1'} 
                />
              </Pressable>
            </View>
          </View>

          {/* Recipients */}
          <View style={styles.recipientsCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Choose Recipient</Text>
            </View>

            <View style={styles.searchContainer}>
              <Ionicons name="search-outline" size={20} color="#94A3B8" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search contacts..."
                placeholderTextColor="#94A3B8"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <FlatList
              data={filteredRecipients}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <Pressable 
                  style={[
                    styles.recipientItem,
                    selected === item.id && styles.recipientItemSelected
                  ]}
                  onPress={() => setSelected(item.id)}
                >
                  <View style={styles.recipientAvatarContainer}>
                    <Image source={{ uri: item.avatar }} style={styles.recipientAvatar} />
                    {selected === item.id && (
                      <View style={styles.selectedBadge}>
                        <Ionicons name="checkmark" size={12} color="white" />
                      </View>
                    )}
                  </View>
                  <View style={styles.recipientInfo}>
                    <Text style={styles.recipientName}>{item.name}</Text>
                    <Text style={styles.recipientPhone}>{item.phone}</Text>
                  </View>
                  <Ionicons 
                    name="chevron-forward-outline" 
                    size={20} 
                    color="#CBD5E1" 
                  />
                </Pressable>
              )}
              contentContainerStyle={styles.recipientsList}
            />
          </View>

          {/* Send Button */}
          <View style={styles.actionSection}>
            <PrimaryButton
              title={`Send ₦${parseFloat(amount) ? parseFloat(amount).toLocaleString() : '0'}`}
              onPress={onSend}
              disabled={isSendDisabled}
              size="large"
              icon={<Ionicons name="paper-plane-outline" size={20} color="white" />}
            />
            
            <Pressable 
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successModal}>
            <View style={styles.successIcon}>
              <LinearGradient
                colors={['#00d4aa', '#00b894']}
                style={styles.successIconGradient}
              >
                <Ionicons name="checkmark" size={36} color="white" />
              </LinearGradient>
            </View>
            
            <Text style={styles.successTitle}>Transfer Successful!</Text>
            <Text style={styles.successMessage}>
              ₦{parseFloat(amount).toLocaleString()} has been sent successfully
            </Text>
            
            <View style={styles.successDetails}>
              <View style={styles.successDetailRow}>
                <Text style={styles.successDetailLabel}>To:</Text>
                <Text style={styles.successDetailValue}>
                  {mockRecipients.find(r => r.id === selected)?.name}
                </Text>
              </View>
              <View style={styles.successDetailRow}>
                <Text style={styles.successDetailLabel}>Method:</Text>
                <Text style={styles.successDetailValue}>
                  {method === 'card' ? 'Card Payment' : 'Wallet'}
                </Text>
              </View>
              <View style={styles.successDetailRow}>
                <Text style={styles.successDetailLabel}>Date:</Text>
                <Text style={styles.successDetailValue}>
                  {new Date().toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Text>
              </View>
            </View>

            <View style={styles.successButtons}>
              <PrimaryButton
                title="View Receipt"
                onPress={handleSuccessClose}
                size="large"
              />
              <Pressable 
                style={styles.successSecondaryButton}
                onPress={() => {
                  setShowSuccess(false);
                  setAmount('');
                  setSelected(null);
                }}
              >
                <Text style={styles.successSecondaryButtonText}>Send Another</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  gradientHeader: {
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
  headerRight: {
    width: 40,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  amountCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  amountLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    paddingHorizontal: 20,
    height: 80,
    marginBottom: 12,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2B7BEE',
    marginRight: 12,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: '800',
    color: '#1E293B',
    paddingVertical: 0,
  },
  amountHelper: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 20,
  },
  amountControls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // justifyContent: 'space-between',
    gap: 5
  },
  amountControlButton: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  amountControlText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B7BEE',
  },
  methodCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  methodButtons: {
    gap: 16,
  },
  methodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  methodButtonActive: {
    backgroundColor: '#F0F9FF',
    borderColor: '#2B7BEE',
  },
  methodButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  methodIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#E8F1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  methodTitleActive: {
    color: '#2B7BEE',
  },
  methodSubtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  methodSubtitleActive: {
    color: '#2B7BEE',
  },
  recipientsCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  addContactText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B7BEE',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
    paddingVertical: 0,
  },
  recipientsList: {
    gap: 12,
  },
  recipientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  recipientItemSelected: {
    backgroundColor: '#F0F9FF',
    borderColor: '#2B7BEE',
  },
  recipientAvatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  recipientAvatar: {
    width: 56,
    height: 56,
    borderRadius: 20,
  },
  selectedBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#2B7BEE',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  recipientInfo: {
    flex: 1,
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  recipientPhone: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  actionSection: {
    gap: 16,
    marginTop: 8,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successModal: {
    backgroundColor: 'white',
    borderRadius: 32,
    padding: 32,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 20,
  },
  successIcon: {
    marginBottom: 24,
  },
  successIconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 32,
    textAlign: 'center',
  },
  successDetails: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
    gap: 12,
  },
  successDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  successDetailLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  successDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  successButtons: {
    width: '100%',
    gap: 12,
  },
  successSecondaryButton: {
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
  },
  successSecondaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B7BEE',
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 24,
  },
  processingIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  processingText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  processingSubtext: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});