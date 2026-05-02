import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Animated,
    Dimensions,
    Modal,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import OtpInput from "../components/OtpInput";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { generateNewOTP, validateOTP } from "../utils/mockData";

const { width } = Dimensions.get('window');

export default function AddMoney() {
  const router = useRouter();
  const [step, setStep] = useState<'details' | 'otp' | 'processing'>('details');
  const [selectedMethod, setSelectedMethod] = useState<'bank' | 'card'>('bank');
  const [cards, setCards] = useState<Array<any>>([
    { id: '1', name: 'David John', last4: '4242', brand: 'Visa', type: 'debit' },
    { id: '2', name: 'David John', last4: '5555', brand: 'Mastercard', type: 'debit' },
  ]);
  const [showAddCard, setShowAddCard] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [amount, setAmount] = useState('');
  const [scaleAnim] = useState(new Animated.Value(1));
  const [resendTimer, setResendTimer] = useState(0);

  const bankDetails = {
    accountName: 'Conquer Bank Ltd',
    accountNumber: '0123456789',
    bank: 'Sterling Bank',
    bankCode: '232',
  };

  const quickAmounts = [1000, 5000, 10000, 20000, 50000];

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

  const copyToClipboard = async (text: string) => {
    try {
      const Clipboard = await import('expo-clipboard' as any);
      await Clipboard.setStringAsync(text);
      Alert.alert('Copied', 'Copied to clipboard');
    } catch (err) {
      Alert.alert('Error', 'Unable to copy');
    }
  };

  const handleBankTransfer = () => {
    const val = Number(amount);
    if (!val || val <= 0) {
      Alert.alert('Enter Amount', 'Please enter a valid amount to deposit.');
      return;
    }

    // Generate new OTP for this deposit
    generateNewOTP();
    setStep('otp');
  };

  const handleCardDeposit = (card: any) => {
    const val = Number(amount);
    if (!val || val <= 0) {
      Alert.alert('Enter Amount', 'Please enter a valid amount to deposit.');
      return;
    }

    // Generate new OTP for this deposit
    generateNewOTP();
    setStep('otp');
  };

  const handleOtpComplete = (enteredOtp: string) => {
    if (validateOTP(enteredOtp)) {
      setStep('processing');
      // Process the actual deposit
      const val = Number(amount);
      const tx = `TX${Date.now().toString().slice(-10)}`;

      setTimeout(() => {
        setProcessing(false);
        router.push({
          pathname: '/add-money/success',
          params: {
            amount: val,
            tx,
            method: selectedMethod === 'bank' ? 'Bank Transfer' : 'Card',
            card: selectedMethod === 'card' ? cards.find(c => c.id === '1')?.last4 : undefined,
            timestamp: new Date().toISOString(),
          }
        });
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

  const handleAddCard = (card: any) => {
    setCards(prev => [card, ...prev]);
    setShowAddCard(false);
    Alert.alert('Success', 'Card added successfully');
  };

  // Render different steps
  if (step === 'otp') {
    return (
      <OtpInput
        title="Verify Deposit"
        subtitle="Enter the 6-digit code sent to your phone to confirm this deposit"
        onOtpComplete={handleOtpComplete}
        onResend={handleResendOtp}
        resendTimer={resendTimer}
      />
    );
  }

  if (step === 'processing') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.processingContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <View style={styles.processingIcon}>
              <Ionicons name="card-outline" size={48} color={colors.primary} />
            </View>
          </Animated.View>
          <Text style={styles.processingText}>Processing deposit...</Text>
          <Text style={styles.processingSubtext}>
            Adding ₦{Number(amount).toLocaleString()} to your wallet
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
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
          <Text style={styles.headerTitle}>Add Money</Text>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Amount Section */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>How much would you like to add?</Text>
          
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

          <Text style={styles.amountHelper}>Quick amounts</Text>
          <View style={styles.quickAmounts}>
            {quickAmounts.map((amt) => (
              <Pressable
                key={amt}
                style={styles.quickAmountButton}
                onPress={() => setAmount(amt.toString())}
              >
                <Text style={styles.quickAmountText}>₦{amt.toLocaleString()}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Method Selection */}
        <View style={styles.methodsCard}>
          <Text style={styles.sectionTitle}>Choose Deposit Method</Text>
          
          <View style={styles.methodsGrid}>
            <Pressable
              style={[
                styles.methodCard,
                selectedMethod === 'bank' && styles.methodCardActive
              ]}
              onPress={() => setSelectedMethod('bank')}
            >
              <View style={styles.methodIconContainer}>
                <Ionicons 
                  name="logo-euro" 
                  size={28} 
                  color={selectedMethod === 'bank' ? 'white' : '#2B7BEE'} 
                />
              </View>
              <Text style={[
                styles.methodTitle,
                selectedMethod === 'bank' && styles.methodTitleActive
              ]}>
                Bank Transfer
              </Text>
              <Text style={[
                styles.methodDescription,
                selectedMethod === 'bank' && styles.methodDescriptionActive
              ]}>
                Transfer from any bank
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.methodCard,
                selectedMethod === 'card' && styles.methodCardActive
              ]}
              onPress={() => setSelectedMethod('card')}
            >
              <View style={styles.methodIconContainer}>
                <Ionicons 
                  name="card-outline" 
                  size={28} 
                  color={selectedMethod === 'card' ? 'white' : '#2B7BEE'} 
                />
              </View>
              <Text style={[
                styles.methodTitle,
                selectedMethod === 'card' && styles.methodTitleActive
              ]}>
                Debit Card
              </Text>
              <Text style={[
                styles.methodDescription,
                selectedMethod === 'card' && styles.methodDescriptionActive
              ]}>
                Instant top-up
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Bank Transfer Details */}
        {selectedMethod === 'bank' && (
          <View style={styles.detailsCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Bank Account Details</Text>
              <Pressable
                style={styles.copyAllButton}
                onPress={() => {
                  animatePress();
                  copyToClipboard(
                    `Account Name: ${bankDetails.accountName}\n` +
                    `Account Number: ${bankDetails.accountNumber}\n` +
                    `Bank: ${bankDetails.bank}\n` +
                    `Bank Code: ${bankDetails.bankCode}`
                  );
                }}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <Text style={styles.copyAllText}>Copy All</Text>
                </Animated.View>
              </Pressable>
            </View>

            <View style={styles.detailsGrid}>
              {[
                { label: 'Account Name', value: bankDetails.accountName },
                { label: 'Account Number', value: bankDetails.accountNumber },
                { label: 'Bank Name', value: bankDetails.bank },
                { label: 'Bank Code', value: bankDetails.bankCode },
              ].map((item, index) => (
                <View key={index} style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <View style={styles.detailValueContainer}>
                    <Text style={styles.detailValue}>{item.value}</Text>
                    <Pressable
                      style={styles.copyButton}
                      onPress={() => copyToClipboard(item.value)}
                    >
                      <Ionicons name="copy-outline" size={16} color="#2B7BEE" />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.instructions}>
              <Ionicons name="information-circle-outline" size={20} color="#2B7BEE" />
              <Text style={styles.instructionsText}>
                Transfer the amount to the account above, then confirm your deposit.
                Funds reflect within minutes.
              </Text>
            </View>

            <PrimaryButton
              title="Confirm Deposit"
              onPress={handleBankTransfer}
              disabled={!amount || Number(amount) <= 0}
              size="large"
              icon={<Ionicons name="checkmark-circle-outline" size={20} color="white" />}
            />
          </View>
        )}

        {/* Card Payment */}
        {selectedMethod === 'card' && (
          <View style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Saved Cards</Text>
            
            {cards.length === 0 ? (
              <View style={styles.noCards}>
                <View style={styles.noCardsIcon}>
                  <Ionicons name="card-outline" size={48} color="#CBD5E1" />
                </View>
                <Text style={styles.noCardsTitle}>No Cards Added</Text>
                <Text style={styles.noCardsText}>
                  Add a debit card to start making instant deposits
                </Text>
                <PrimaryButton
                  title="Add Card"
                  onPress={() => setShowAddCard(true)}
                  size="medium"
                  icon={<Ionicons name="add-outline" size={20} color="white" />}
                />
              </View>
            ) : (
              <>
                {cards.map((card) => (
                  <View key={card.id} style={styles.cardItem}>
                    <View style={styles.cardLeft}>
                      <View style={styles.cardIconContainer}>
                        <Ionicons 
                          name={card.brand === 'Visa' ? 'card' : 'card-outline'} 
                          size={24} 
                          color="#2B7BEE" 
                        />
                      </View>
                      <View style={styles.cardInfo}>
                        <Text style={styles.cardName}>{card.name}</Text>
                        <Text style={styles.cardDetails}>
                          {card.brand} •••• {card.last4}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.cardActions}>
                      <PrimaryButton
                        title={processing ? 'Processing...' : 'Deposit'}
                        onPress={() => handleCardDeposit(card)}
                        disabled={!amount || Number(amount) <= 0 || processing}
                        size="small"
                      />
                    </View>
                  </View>
                ))}

                <Pressable
                  style={styles.addAnotherCard}
                  onPress={() => setShowAddCard(true)}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#2B7BEE" />
                  <Text style={styles.addAnotherCardText}>Add Another Card</Text>
                </Pressable>
              </>
            )}
          </View>
        )}

        {/* Security Badge */}
        <View style={styles.securityBadge}>
          <Ionicons name="shield-checkmark" size={20} color="#2B7BEE" />
          <Text style={styles.securityText}>
            Secure payment • PCI DSS compliant • 256-bit encryption
          </Text>
        </View>
      </ScrollView>

      {/* Add Card Modal */}
      <Modal
        visible={showAddCard}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <AddCardModal
          onClose={() => setShowAddCard(false)}
          onSave={handleAddCard}
        />
      </Modal>
    </SafeAreaView>
  );
}

function AddCardModal({ onClose, onSave }: { onClose: () => void; onSave: (card: any) => void }) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [saving, setSaving] = useState(false);

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    const formatted = cleaned.replace(/(\d{4})/g, '$1 ').trim();
    return formatted;
  };

  const formatExpiry = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length > 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleSave = () => {
    if (cardNumber.replace(/\s/g, '').length < 16) {
      Alert.alert('Invalid Card', 'Please enter a valid 16-digit card number');
      return;
    }
    if (!cardName.trim()) {
      Alert.alert('Invalid Name', 'Please enter cardholder name');
      return;
    }
    if (expiry.length < 5) {
      Alert.alert('Invalid Expiry', 'Please enter expiry date (MM/YY)');
      return;
    }
    if (cvv.length < 3) {
      Alert.alert('Invalid CVV', 'Please enter 3-digit CVV');
      return;
    }

    setSaving(true);
    setTimeout(() => {
      const last4 = cardNumber.replace(/\s/g, '').slice(-4);
      const card = {
        id: Date.now().toString(),
        name: cardName,
        last4,
        brand: cardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
        type: 'debit'
      };
      onSave(card);
      setSaving(false);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.modalContainer}>
      <View style={styles.modalHeader}>
        <Pressable style={styles.modalCloseButton} onPress={onClose}>
          <Ionicons name="close-outline" size={24} color="#2B7BEE" />
        </Pressable>
        <Text style={styles.modalTitle}>Add New Card</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        style={styles.modalContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.modalCardPreview}>
          <LinearGradient
            colors={['#2B7BEE', '#1A5FC8']}
            style={styles.cardPreview}
          >
            <View style={styles.cardPreviewHeader}>
              <Text style={styles.cardPreviewChip}>IC</Text>
              <Ionicons name="wifi-outline" size={24} color="rgba(255,255,255,0.8)" />
            </View>
            <Text style={styles.cardPreviewNumber}>
              {cardNumber || '•••• •••• •••• ••••'}
            </Text>
            <View style={styles.cardPreviewFooter}>
              <View>
                <Text style={styles.cardPreviewLabel}>CARDHOLDER NAME</Text>
                <Text style={styles.cardPreviewValue}>{cardName || 'YOUR NAME'}</Text>
              </View>
              <View>
                <Text style={styles.cardPreviewLabel}>VALID THRU</Text>
                <Text style={styles.cardPreviewValue}>{expiry || 'MM/YY'}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Card Number</Text>
            <TextInput
              style={styles.formInput}
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChangeText={(text) => setCardNumber(formatCardNumber(text))}
              keyboardType="numeric"
              maxLength={19}
              selectionColor="#2B7BEE"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Cardholder Name</Text>
            <TextInput
              style={styles.formInput}
              placeholder="Full name as on card"
              value={cardName}
              onChangeText={setCardName}
              autoCapitalize="words"
              selectionColor="#2B7BEE"
            />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.formLabel}>Expiry Date</Text>
              <TextInput
                style={styles.formInput}
                placeholder="MM/YY"
                value={expiry}
                onChangeText={(text) => setExpiry(formatExpiry(text))}
                keyboardType="numeric"
                maxLength={5}
                selectionColor="#2B7BEE"
              />
            </View>
            <View style={[styles.formGroup, { width: 100 }]}>
              <Text style={styles.formLabel}>CVV</Text>
              <TextInput
                style={styles.formInput}
                placeholder="123"
                value={cvv}
                onChangeText={(text) => setCvv(text.replace(/\D/g, '').slice(0, 3))}
                keyboardType="numeric"
                maxLength={3}
                secureTextEntry
                selectionColor="#2B7BEE"
              />
            </View>
          </View>

          <View style={styles.securityNote}>
            <Ionicons name="lock-closed-outline" size={16} color="#64748B" />
            <Text style={styles.securityNoteText}>
              Your card details are encrypted and secure
            </Text>
          </View>
        </View>

        <View style={styles.modalButtons}>
          <PrimaryButton
            title={saving ? 'Saving...' : 'Save Card'}
            onPress={handleSave}
            disabled={saving}
            size="large"
          />
          <Pressable style={styles.modalCancelButton} onPress={onClose}>
            <Text style={styles.modalCancelText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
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
    marginBottom: 20,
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
    marginBottom: 12,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickAmountButton: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B7BEE',
  },
  methodsCard: {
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
  methodsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  methodCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  methodCardActive: {
    backgroundColor: '#F0F9FF',
    borderColor: '#2B7BEE',
  },
  methodIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E8F1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
    textAlign: 'center',
  },
  methodTitleActive: {
    color: '#2B7BEE',
  },
  methodDescription: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    textAlign: 'center',
  },
  methodDescriptionActive: {
    color: '#2B7BEE',
  },
  detailsCard: {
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
  copyAllButton: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  copyAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0C4A6E',
  },
  detailsGrid: {
    gap: 16,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  detailValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  copyButton: {
    padding: 6,
  },
  instructions: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#F0F9FF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  instructionsText: {
    fontSize: 14,
    color: '#0C4A6E',
    fontWeight: '500',
    flex: 1,
    lineHeight: 20,
  },
  noCards: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noCardsIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
    borderStyle: 'dashed',
  },
  noCardsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  noCardsText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    maxWidth: '80%',
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  cardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E8F1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  cardDetails: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  cardActions: {
    width: 100,
  },
  addAnotherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
    marginTop: 12,
  },
  addAnotherCardText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B7BEE',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#F0F9FF',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  securityText: {
    fontSize: 14,
    color: '#0C4A6E',
    fontWeight: '600',
    flex: 1,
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
  modalCloseButton: {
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
  modalContent: {
    flex: 1,
    padding: 24,
  },
  modalCardPreview: {
    alignItems: 'center',
    marginBottom: 32,
  },
  cardPreview: {
    width: width * 0.85,
    height: 200,
    borderRadius: 24,
    padding: 24,
    justifyContent: 'space-between',
  },
  cardPreviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardPreviewChip: {
    fontSize: 24,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.9)',
    fontStyle: 'italic',
  },
  cardPreviewNumber: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    letterSpacing: 2,
    fontFamily: 'Menlo',
  },
  cardPreviewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardPreviewLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardPreviewValue: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  formContainer: {
    gap: 20,
    marginBottom: 32,
  },
  formGroup: {
    gap: 8,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  formInput: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: '#1E293B',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  formRow: {
    flexDirection: 'row',
    gap: 16,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  securityNoteText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
    flex: 1,
  },
  modalButtons: {
    gap: 12,
    marginBottom: 40,
  },
  modalCancelButton: {
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  modalCancelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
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