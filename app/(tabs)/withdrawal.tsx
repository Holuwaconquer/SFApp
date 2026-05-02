import { Ionicons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import type { ComponentProps } from "react";
import React, { useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../theme/colors";

// helper type for icon names
type IoniconName = ComponentProps<typeof Ionicons>["name"];

// Mock withdrawal data
const WITHDRAWAL_HISTORY = [
  {
    id: 1,
    amount: 25000,
    method: "Bank Transfer",
    bankName: "Guaranty Trust Bank",
    accountNumber: "0123456789",
    status: "completed",
    date: "Apr 30, 2025",
    time: "10:30 AM",
    transactionId: "TX-789012",
    fee: 100,
  },
  {
    id: 2,
    amount: 15000,
    method: "Paystack",
    bankName: "First Bank",
    accountNumber: "9876543210",
    status: "pending",
    date: "Apr 29, 2025",
    time: "2:15 PM",
    transactionId: "TX-789013",
    fee: 75,
  },
  {
    id: 3,
    amount: 35000,
    method: "Bank Transfer",
    bankName: "Access Bank",
    accountNumber: "4567890123",
    status: "completed",
    date: "Apr 28, 2025",
    time: "9:45 AM",
    transactionId: "TX-789014",
    fee: 150,
  },
  {
    id: 4,
    amount: 12000,
    method: "Flutterwave",
    bankName: "Zenith Bank",
    accountNumber: "7890123456",
    status: "failed",
    date: "Apr 27, 2025",
    time: "4:20 PM",
    transactionId: "TX-789015",
    fee: 0,
    failureReason: "Insufficient account balance",
  },
  {
    id: 5,
    amount: 18000,
    method: "Bank Transfer",
    bankName: "UBA",
    accountNumber: "2345678901",
    status: "completed",
    date: "Apr 26, 2025",
    time: "11:10 AM",
    transactionId: "TX-789016",
    fee: 90,
  },
  {
    id: 6,
    amount: 22000,
    method: "Paystack",
    bankName: "Sterling Bank",
    accountNumber: "5678901234",
    status: "processing",
    date: "Apr 25, 2025",
    time: "3:45 PM",
    transactionId: "TX-789017",
    fee: 110,
  },
];

const WITHDRAWAL_METHODS: { id: string; label: string; icon: IoniconName; fee: string }[] = [
  { id: "bank", label: "Bank Transfer", icon: "business-outline", fee: "₦100" },
  { id: "paystack", label: "Paystack", icon: "card-outline", fee: "1.5%" },
  { id: "flutterwave", label: "Flutterwave", icon: "wallet-outline", fee: "1.8%" },
];

const STATUS_COLORS = {
  completed: { bg: "#10B98115", text: "#10B981", icon: "checkmark-circle" },
  pending: { bg: "#F59E0B15", text: "#F59E0B", icon: "time-outline" },
  processing: { bg: "#3B82F615", text: "#3B82F6", icon: "sync-outline" },
  failed: { bg: "#EF444415", text: "#EF4444", icon: "close-circle" },
};

export default function Withdrawal() {
  const [selectedMethod, setSelectedMethod] = useState("all");
  const [showNewWithdrawal, setShowNewWithdrawal] = useState(false);
  const [amount, setAmount] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  const [availableBalance] = useState(125000);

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

  const onRefresh = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 1500);
  };

  const filteredHistory = selectedMethod === "all" 
    ? WITHDRAWAL_HISTORY 
    : WITHDRAWAL_HISTORY.filter(item => item.method.toLowerCase().includes(selectedMethod.toLowerCase()));

  const totalWithdrawn = WITHDRAWAL_HISTORY
    .filter(item => item.status === "completed")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingWithdrawals = WITHDRAWAL_HISTORY
    .filter(item => item.status === "pending" || item.status === "processing")
    .reduce((sum, item) => sum + item.amount, 0);

  const handleNewWithdrawal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    animatePress();
    setShowNewWithdrawal(true);
  };

  const getStatusIcon = (status: string): IoniconName => {
    // the values in STATUS_COLORS are valid IoniconName strings
    return (
      STATUS_COLORS[status as keyof typeof STATUS_COLORS]?.icon as IoniconName
    ) || "help-circle-outline";
  };

  const formatAccountNumber = (account: string) => {
    if (account.length <= 4) return account;
    return `****${account.slice(-4)}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Stats */}
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        style={styles.gradientHeader}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Withdrawals</Text>
            <Text style={styles.headerSubtitle}>Manage your earnings</Text>
          </View>
        </View>

        {/* Balance Overview */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <View>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>₦{availableBalance.toLocaleString()}</Text>
            </View>
            <Pressable 
              style={styles.withdrawButton}
              onPress={handleNewWithdrawal}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Text style={styles.withdrawButtonText}>Withdraw</Text>
              </Animated.View>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₦{totalWithdrawn.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Total Withdrawn</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₦{pendingWithdrawals.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Filter Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          <Pressable
            style={[
              styles.filterButton,
              selectedMethod === "all" && styles.filterButtonActive
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedMethod("all");
            }}
          >
            <Text style={[
              styles.filterButtonText,
              selectedMethod === "all" && styles.filterButtonTextActive
            ]}>
              All
            </Text>
          </Pressable>
          
          {WITHDRAWAL_METHODS.map((method) => (
            <Pressable
              key={method.id}
              style={[
                styles.filterButton,
                selectedMethod === method.id && styles.filterButtonActive
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedMethod(method.id);
              }}
            >
              <Ionicons 
                name={method.icon} 
                size={16} 
                color={selectedMethod === method.id ? 'white' : colors.primary} 
              />
              <Text style={[
                styles.filterButtonText,
                selectedMethod === method.id && styles.filterButtonTextActive
              ]}>
                {method.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Withdrawal History */}
        <View style={styles.historyContainer}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Recent Transactions</Text>
            <Text style={styles.historyCount}>{filteredHistory.length} transactions</Text>
          </View>

          {filteredHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Ionicons name="wallet-outline" size={64} color="#CBD5E1" />
              </View>
              <Text style={styles.emptyTitle}>No Withdrawals Found</Text>
              <Text style={styles.emptyText}>
                {selectedMethod !== "all" 
                  ? `No ${selectedMethod} withdrawals found`
                  : "Start withdrawing your earnings"
                }
              </Text>
              <Pressable 
                style={styles.newWithdrawalButton}
                onPress={handleNewWithdrawal}
              >
                <Ionicons name="add" size={20} color="white" />
                <Text style={styles.newWithdrawalText}>New Withdrawal</Text>
              </Pressable>
            </View>
          ) : (
            filteredHistory.map((transaction) => (
              <View key={transaction.id} style={styles.transactionCard}>
                <View style={styles.transactionHeader}>
                  <View style={styles.methodInfo}>
                    <View style={styles.methodIcon}>
                      <Ionicons 
                        name={getStatusIcon(transaction.status)} 
                        size={20} 
                        color={STATUS_COLORS[transaction.status as keyof typeof STATUS_COLORS]?.text} 
                      />
                    </View>
                    <View>
                      <Text style={styles.methodName}>{transaction.method}</Text>
                      <Text style={styles.bankInfo}>
                        {transaction.bankName}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.amountContainer}>
                    <Text style={styles.amount}>₦{transaction.amount.toLocaleString()}</Text>
                    <Text style={styles.fee}>Fee: ₦{transaction.fee}</Text>
                  </View>
                </View>

                <View style={styles.transactionDetails}>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: STATUS_COLORS[transaction.status as keyof typeof STATUS_COLORS]?.bg }
                  ]}>
                    <Text style={[
                      styles.statusText,
                      { color: STATUS_COLORS[transaction.status as keyof typeof STATUS_COLORS]?.text }
                    ]}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </Text>
                  </View>
                  
                  <View style={styles.detailsRow}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Date & Time</Text>
                      <Text style={styles.detailValue}>{transaction.date} • {transaction.time}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Transaction ID</Text>
                      <Text style={styles.detailValue}>{transaction.transactionId}</Text>
                    </View>
                  </View>

                  {transaction.status === "failed" && transaction.failureReason && (
                    <View style={styles.errorContainer}>
                      <Ionicons name="warning-outline" size={16} color="#DC2626" />
                      <Text style={styles.errorText}>{transaction.failureReason}</Text>
                    </View>
                  )}

                  {transaction.status === "pending" && (
                    <Pressable style={styles.cancelButton}>
                      <Text style={styles.cancelButtonText}>Cancel Request</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            ))
          )}
        </View>

        {/* Help Section */}
        <View style={styles.helpCard}>
          <View style={styles.helpHeader}>
            <Ionicons name="help-circle-outline" size={24} color={colors.primary} />
            <Text style={styles.helpTitle}>Need Help?</Text>
          </View>
          <Text style={styles.helpText}>
            Withdrawals typically take 1-24 hours to process. Contact support if your withdrawal is delayed beyond 48 hours.
          </Text>
          <Pressable 
            style={styles.supportButton}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <Text style={styles.supportButtonText}>Contact Support</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.primary} />
          </Pressable>
        </View>
      </ScrollView>

      {/* New Withdrawal Modal */}
      <Modal
        visible={showNewWithdrawal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowNewWithdrawal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowNewWithdrawal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Withdrawal</Text>
              <Pressable onPress={() => setShowNewWithdrawal(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>

            <View style={styles.availableBalance}>
              <Text style={styles.availableBalanceLabel}>Available Balance</Text>
              <Text style={styles.availableBalanceAmount}>₦{availableBalance.toLocaleString()}</Text>
            </View>

            {/* Amount Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Amount to Withdraw</Text>
              <View style={styles.amountInput}>
                <Text style={styles.currencySymbol}>₦</Text>
                <TextInput
                  style={styles.amountInputField}
                  placeholder="0.00"
                  placeholderTextColor="#94A3B8"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  maxLength={9}
                  selectionColor="transparent"           // Removes cursor highlight color
                  underlineColorAndroid="transparent"     // Removes underline on Android
                  // For more complete removal:
                  cursorColor="transparent"
                />
              </View>
              <Text style={styles.inputHint}>
                Minimum: ₦1,000 • Maximum: ₦{availableBalance.toLocaleString()}
              </Text>
            </View>

            {/* Withdrawal Methods */}
            <Text style={styles.methodsTitle}>Choose Method</Text>
            {WITHDRAWAL_METHODS.map((method) => (
              <Pressable 
                key={method.id}
                style={styles.methodOption}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <View style={styles.methodOptionLeft}>
                  <View style={styles.methodOptionIcon}>
                    <Ionicons name={method.icon as any} size={20} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.methodOptionName}>{method.label}</Text>
                    <Text style={styles.methodOptionFee}>Fee: {method.fee}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
              </Pressable>
            ))}

            {/* Quick Amounts */}
            <Text style={styles.quickAmountsTitle}>Quick Amounts</Text>
            <View style={styles.quickAmounts}>
              {[5000, 10000, 20000, 50000, 100000].map((quickAmount) => (
                <Pressable
                  key={quickAmount}
                  style={styles.quickAmountButton}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setAmount(quickAmount.toString());
                  }}
                >
                  <Text style={styles.quickAmountText}>₦{quickAmount.toLocaleString()}</Text>
                </Pressable>
              ))}
            </View>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => setShowNewWithdrawal(false)}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                  setShowNewWithdrawal(false);
                  // Handle withdrawal submission
                }}
              >
                <Text style={styles.modalButtonPrimaryText}>Continue</Text>
              </Pressable>
            </View>
          </View>
        </TouchableOpacity>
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
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 4,
    fontWeight: '500',
  },
  balanceCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 12,
  },
  balanceRow: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1E293B',
  },
  withdrawButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  withdrawButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#F1F5F9',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  filterScroll: {
    marginBottom: 20,
  },
  filterContainer: {
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    gap: 8,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  filterButtonTextActive: {
    color: 'white',
  },
  historyContainer: {
    marginBottom: 24,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  historyCount: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  methodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  methodIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  bankInfo: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 2,
  },
  fee: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  transactionDetails: {
    gap: 12,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  errorText: {
    fontSize: 13,
    color: '#DC2626',
    fontWeight: '500',
    flex: 1,
  },
  cancelButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  cancelButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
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
    marginBottom: 24,
    maxWidth: '80%',
  },
  newWithdrawalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  newWithdrawalText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
  },
  helpCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  helpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  helpText: {
    fontSize: 14,
    color: '#0C4A6E',
    lineHeight: 20,
    marginBottom: 16,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#BAE6FD',
  },
  supportButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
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
    maxHeight: '90%',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
  },
  availableBalance: {
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  availableBalanceLabel: {
    fontSize: 14,
    color: '#0C4A6E',
    fontWeight: '500',
    marginBottom: 4,
  },
  availableBalanceAmount: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    marginRight: 8,
  },
  amountInputField: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    paddingVertical: 0,
  },
  inputHint: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 8,
    fontWeight: '500',
  },
  methodsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },
  methodOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  methodOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  methodOptionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodOptionName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  methodOptionFee: {
    fontSize: 13,
    color: '#64748B',
  },
  quickAmountsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 24,
    marginBottom: 12,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 32,
  },
  quickAmountButton: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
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
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  modalButtonSecondaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },
});