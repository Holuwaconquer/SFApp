import { Ionicons } from "@expo/vector-icons";
import Constants from 'expo-constants';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Animated,
    Dimensions,
    Modal,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OtpInput from "../components/OtpInput";
import PinInput from "../components/PinInput";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { fontSizes, typography } from "../theme/typography";
import { generateNewOTP, validateOTP, validatePIN } from "../utils/mockData";

const { width } = Dimensions.get('window');

const NIGERIAN_BANKS = [
  "Access Bank",
  "GTBank",
  "Zenith Bank",
  "First Bank",
  "UBA",
  "Fidelity Bank",
  "Ecobank",
  "Stanbic IBTC",
  "Polaris Bank",
  "Providus Bank",
  "Union Bank",
  "Keystone Bank",
  "Sterling Bank",
  "Wema Bank",
  "Unity Bank",
  "Jaiz Bank",
  "Suntrust Bank",
  "Parallex Bank",
];

export default function Withdraw() {
  const router = useRouter();
  const [step, setStep] = useState<'details' | 'pin' | 'otp' | 'processing'>('details');
  const [amount, setAmount] = useState('');
  const [bank, setBank] = useState<string | null>(null);
  const [showBankPicker, setShowBankPicker] = useState(false);
  const [account, setAccount] = useState('');
  const [accountName, setAccountName] = useState<string | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  const [resendTimer, setResendTimer] = useState(0);

  const balance = 128000;

  const canWithdraw = useMemo(() => {
    const val = Number(amount);
    return val > 0 && val <= balance && bank && accountName && account.length === 10;
  }, [amount, bank, accountName, account]);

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

  const lookupAccount = async (bankName: string, acct: string) => {
    setLookingUp(true);
    setAccountName(null);
    try {
      if (acct.length !== 10 || !/^[0-9]+$/.test(acct)) throw new Error('Invalid account number');

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock response - in real app, this would come from your API
      const mockNames = ["John Doe", "Jane Smith", "Michael Johnson", "Sarah Williams", "David Brown"];
      const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
      setAccountName(randomName);
    } catch (err: any) {
      setAccountName(null);
      Alert.alert('Lookup failed', err?.message ?? 'Unable to lookup account');
    } finally {
      setLookingUp(false);
    }
  };

  const onWithdraw = () => {
    if (!canWithdraw) {
      Alert.alert('Invalid details', 'Please fill all fields correctly and ensure amount is within balance.');
      return;
    }

    // Generate new OTP for this withdrawal
    generateNewOTP();
    setStep('pin');
  };

  const handlePinComplete = (enteredPin: string) => {
    if (validatePIN(enteredPin)) {
      setStep('otp');
      // Start resend timer
      setResendTimer(30);
      const timer = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      Alert.alert('Invalid PIN', 'The PIN you entered is incorrect. Please try again.');
    }
  };

  const handleOtpComplete = (enteredOtp: string) => {
    if (validateOTP(enteredOtp)) {
      setStep('processing');
      doWithdraw();
    } else {
      Alert.alert('Invalid OTP', 'The OTP you entered is incorrect or expired. Please try again.');
    }
  };

  const handleResendOtp = () => {
    generateNewOTP();
    setResendTimer(30);
    Alert.alert('OTP Sent', 'A new OTP has been sent to your registered phone number.');
  };

  const doWithdraw = async () => {
    setProcessing(true);
    try {
      await new Promise((r) => setTimeout(r, 2000));
      const tx = `TX${Date.now().toString().slice(-10)}`;

      router.push({
        pathname: '/withdraw/success',
        params: {
          amount: Number(amount),
          tx,
          bank: encodeURIComponent(bank ?? ''),
          account,
          name: encodeURIComponent(accountName ?? ''),
          timestamp: new Date().toISOString(),
        }
      });
    } catch (err) {
      Alert.alert('Error', 'Unable to process withdrawal. Please try again.');
      setStep('details');
    } finally {
      setProcessing(false);
    }
  };

  // Render different steps
  if (step === 'pin') {
    return (
      <PinInput
        title="Enter PIN"
        subtitle="Enter your 4-digit PIN to authorize this withdrawal"
        onPinComplete={handlePinComplete}
      />
    );
  }

  if (step === 'otp') {
    return (
      <OtpInput
        title="Enter OTP"
        subtitle="Enter the 6-digit code sent to your phone"
        onOtpComplete={handleOtpComplete}
        onResend={handleResendOtp}
        resendTimer={resendTimer}
      />
    );
  }

  if (step === 'processing') {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom','left','right']}>
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.processingText}>Processing withdrawal...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom','left','right']}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <View style={styles.header}>
          <Pressable 
            style={styles.backButton} 
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="white" />
          </Pressable>
          <Text style={styles.headerTitle}>Withdraw Funds</Text>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <LinearGradient
            colors={['#2B7BEE', '#1A5FC8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.balanceGradient}
          >
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>₦{balance.toLocaleString()}</Text>
            <View style={styles.balanceFooter}>
              <Ionicons name="wallet-outline" size={16} color="rgba(255,255,255,0.8)" />
              <Text style={styles.balanceFooterText}>Wallet</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Withdrawal Form */}
        <View style={styles.formCard}>
          {/* Amount Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Amount to Withdraw</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>₦</Text>
              <TextInput
                keyboardType="numeric"
                placeholder="0.00"
                placeholderTextColor="#94A3B8"
                value={amount}
                onChangeText={(t) => setAmount(t.replace(/[^0-9.]/g, ''))}
                style={styles.amountInput}
                // selectionColor="#2B7BEE"
                selectionColor="transparent"           // Removes cursor highlight color
                underlineColorAndroid="transparent"     // Removes underline on Android
                // For more complete removal:
                cursorColor="transparent"
              />
            </View>
            <Text style={styles.inputHelper}>
              Maximum: ₦{balance.toLocaleString()}
            </Text>
          </View>

          {/* Bank Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Destination Bank</Text>
            <Pressable 
              style={styles.selectButton}
              onPress={() => {
                animatePress();
                setShowBankPicker(true);
              }}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <View style={styles.selectButtonInner}>
                  <View style={styles.selectButtonLeft}>
                    <Ionicons name="business-outline" size={20} color="#2B7BEE" />
                    <Text style={[styles.selectButtonText, !bank && styles.placeholderText]}>
                      {bank ?? 'Select Bank'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-down-outline" size={20} color="#64748B" />
                </View>
              </Animated.View>
            </Pressable>
          </View>

          {/* Account Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Account Number</Text>
            <View style={styles.accountInputContainer}>
              <Ionicons name="card-outline" size={20} color="#64748B" style={styles.inputIcon} />
              <TextInput
                keyboardType="numeric"
                placeholder="1234567890"
                placeholderTextColor="#94A3B8"
                value={account}
                maxLength={10}
                onChangeText={(t) => {
                  const clean = t.replace(/[^0-9]/g, '');
                  setAccount(clean);
                  if (clean.length === 10 && bank) {
                    lookupAccount(bank, clean);
                  } else {
                    setAccountName(null);
                  }
                }}
                style={styles.accountInput}
                selectionColor="#2B7BEE"
              />
            </View>
          </View>

          {/* Account Verification Status */}
          {account.length > 0 && (
            <View style={styles.verificationSection}>
              {lookingUp ? (
                <View style={styles.verificationLoading}>
                  <ActivityIndicator color="#2B7BEE" size="small" />
                  <Text style={styles.verificationText}>Verifying account...</Text>
                </View>
              ) : accountName ? (
                <View style={styles.verificationSuccess}>
                  <View style={styles.verificationBadge}>
                    <Ionicons name="checkmark-circle" size={16} color="white" />
                    <Text style={styles.verificationBadgeText}>Verified</Text>
                  </View>
                  <View style={styles.accountDetails}>
                    <Text style={styles.accountDetailsLabel}>Account Name:</Text>
                    <Text style={styles.accountDetailsValue}>{accountName}</Text>
                  </View>
                </View>
              ) : account.length === 10 ? (
                <View style={styles.verificationError}>
                  <Ionicons name="alert-circle-outline" size={16} color="#EF4444" />
                  <Text style={styles.verificationErrorText}>
                    Account verification failed. Please check the details.
                  </Text>
                </View>
              ) : null}
            </View>
          )}

          {/* Withdraw Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title={processing ? "Processing..." : `Withdraw ₦${amount || '0'}`}
              onPress={onWithdraw}
              disabled={!canWithdraw || processing}
              loading={processing}
              size="large"
            />
          </View>

          {/* Security Note */}
          <View style={styles.securityNote}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#64748B" />
            <Text style={styles.securityNoteText}>
              Your funds are protected with bank-level security
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bank Picker Modal */}
      <Modal
        visible={showBankPicker}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Pressable 
              style={styles.modalBackButton}
              onPress={() => setShowBankPicker(false)}
            >
              <Ionicons name="close-outline" size={24} color="#2B7BEE" />
            </Pressable>
            <Text style={styles.modalTitle}>Select Bank</Text>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#94A3B8" />
            <TextInput
              placeholder="Search banks..."
              placeholderTextColor="#94A3B8"
              style={styles.searchInput}
            />
          </View>

          <ScrollView style={styles.bankList}>
            {NIGERIAN_BANKS.map((b) => (
              <Pressable
                key={b}
                style={({ pressed }) => [
                  styles.bankItem,
                  pressed && styles.bankItemPressed,
                ]}
                onPress={() => {
                  setBank(b);
                  setShowBankPicker(false);
                  setAccountName(null);
                }}
              >
                <View style={styles.bankItemLeft}>
                  <View style={styles.bankLogo}>
                    <Text style={styles.bankLogoText}>{b.charAt(0)}</Text>
                  </View>
                  <Text style={styles.bankItemText}>{b}</Text>
                </View>
                <Ionicons name="chevron-forward-outline" size={20} color="#CBD5E1" />
              </Pressable>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  gradientHeader: {
    paddingTop: (Constants.statusBarHeight || 0) + 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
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
  balanceCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
  balanceGradient: {
    padding: 24,
    borderRadius: 24,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: '800',
    color: 'white',
    marginBottom: 16,
  },
  balanceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceFooterText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    paddingHorizontal: 20,
    height: 68,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2B7BEE',
    marginRight: 12,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: '700',
    color: '#1E293B',
    paddingVertical: 0,
  },
  inputHelper: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    fontWeight: '500',
  },
  selectButton: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  selectButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  selectButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  placeholderText: {
    color: '#94A3B8',
  },
  accountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    paddingHorizontal: 20,
    height: 60,
  },
  inputIcon: {
    marginRight: 12,
  },
  accountInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    paddingVertical: 0,
  },
  verificationSection: {
    marginTop: 8,
  },
  verificationLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  verificationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0C4A6E',
  },
  verificationSuccess: {
    padding: 16,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    gap: 12,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
  },
  verificationBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
  accountDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accountDetailsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#166534',
  },
  accountDetailsValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#166534',
  },
  verificationError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  verificationErrorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991B1B',
    flex: 1,
  },
  buttonContainer: {
    marginTop: 32,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  securityNoteText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  modalBackButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginVertical: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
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
  bankList: {
    flex: 1,
    paddingHorizontal: 24,
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  bankItemPressed: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
  },
  bankItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bankLogo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#2B7BEE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  bankItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  processingText: {
    marginTop: 16,
    fontSize: fontSizes.lg,
    color: colors.textPrimary,
    ...typography.medium,
  },
});