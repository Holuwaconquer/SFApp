import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Animated,
    Dimensions,
    Pressable,
    SafeAreaView,
    ScrollView,
    SectionList,
    StyleSheet,
    Text,
    View
} from "react-native";

const { width } = Dimensions.get('window');

const TRANSACTIONS = [
  { 
    id: 1, 
    type: 'job_payment',
    title: "Job Payment Received",
    description: "Delivery: Camp → Onikoko",
    amount: 4500,
    date: new Date(),
    time: "3:00 PM",
    icon: "cash-outline",
    color: "#22C55E",
    category: "Earnings"
  },
  { 
    id: 2, 
    type: 'withdrawal',
    title: "Bank Withdrawal",
    description: "Sterling Bank ••••1234",
    amount: -25000,
    date: new Date(Date.now() - 86400000),
    time: "1:20 PM",
    icon: "arrow-up-outline",
    color: "#EF4444",
    category: "Withdrawal"
  },
  { 
    id: 3, 
    type: 'top_up',
    title: "Wallet Top-up",
    description: "Card ••••4242",
    amount: 12000,
    date: new Date(Date.now() - 86400000 * 2),
    time: "10:30 AM",
    icon: "add-circle-outline",
    color: "#3B82F6",
    category: "Deposit"
  },
  { 
    id: 4, 
    type: 'job_payment',
    title: "Job Payment Received",
    description: "Delivery: Ifo → Lafenwa",
    amount: 3500,
    date: new Date(Date.now() - 86400000 * 3),
    time: "2:30 PM",
    icon: "cash-outline",
    color: "#22C55E",
    category: "Earnings"
  },
  { 
    id: 5, 
    type: 'transfer',
    title: "Money Sent",
    description: "To: Kemi Adebayo",
    amount: -5000,
    date: new Date(Date.now() - 86400000 * 7),
    time: "4:00 PM",
    icon: "paper-plane-outline",
    color: "#EC4899",
    category: "Transfer"
  },
  { 
    id: 6, 
    type: 'job_payment',
    title: "Job Payment Received",
    description: "Delivery: Alagbada → Owode",
    amount: 5000,
    date: new Date(Date.now() - 86400000 * 7),
    time: "9:00 AM",
    icon: "cash-outline",
    color: "#22C55E",
    category: "Earnings"
  },
  { 
    id: 7, 
    type: 'service_fee',
    title: "Service Fee",
    description: "Platform commission",
    amount: -250,
    date: new Date(Date.now() - 86400000 * 30),
    time: "11:00 AM",
    icon: "receipt-outline",
    color: "#6B7280",
    category: "Fees"
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'earnings', label: 'Earnings' },
  { id: 'withdrawals', label: 'Withdrawals' },
  { id: 'transfers', label: 'Transfers' },
  { id: 'deposits', label: 'Deposits' },
];

function formatDisplayDate(d: Date) {
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
  
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  if (d >= lastWeek) return "Last 7 Days";
  
  const month = d.toLocaleDateString('en-US', { month: 'long' });
  const year = d.getFullYear();
  return `${month} ${year}`;
}

function groupByDate(transactions: any[]) {
  const map = new Map<string, any[]>();
  transactions.forEach((t) => {
    const key = formatDisplayDate(t.date);
    const arr = map.get(key) || [];
    arr.push(t);
    map.set(key, arr);
  });

  const sections = Array.from(map.entries()).map(([title, data]) => ({
    title,
    data,
  }));

  return sections;
}

export default function Transactions() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const [scaleAnim] = useState(new Animated.Value(1));
  const [showStats, setShowStats] = useState(true);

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

  const filteredTransactions = TRANSACTIONS.filter(t => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'earnings') return t.amount > 0 && t.category === 'Earnings';
    if (activeFilter === 'withdrawals') return t.amount < 0 && t.category === 'Withdrawal';
    if (activeFilter === 'transfers') return t.category === 'Transfer';
    if (activeFilter === 'deposits') return t.category === 'Deposit';
    return true;
  });

  const sections = groupByDate(filteredTransactions);

  const totalEarnings = TRANSACTIONS
    .filter(t => t.amount > 0 && t.category === 'Earnings')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawals = Math.abs(TRANSACTIONS
    .filter(t => t.amount < 0 && t.category === 'Withdrawal')
    .reduce((sum, t) => sum + t.amount, 0));

  const currentBalance = 128000;

  const renderItem = ({ item }: { item: any }) => {
    const isPositive = item.amount > 0;
    const amountText = isPositive ? '+' : '';
    
    return (
      <Pressable 
        style={styles.transactionCard}
        onPress={() => {
          animatePress();
          // Navigate to transaction details
          router.push({
            pathname: '/transaction-details',
            params: { transactionId: item.id }
          } as any);
        }}
      >
        <View style={styles.transactionLeft}>
          <View style={[styles.transactionIcon, { backgroundColor: `${item.color}15` }]}>
            <Ionicons name={item.icon as any} size={20} color={item.color} />
          </View>
          <View style={styles.transactionInfo}>
            <Text style={styles.transactionTitle}>{item.title}</Text>
            <Text style={styles.transactionDescription}>{item.description}</Text>
            <Text style={styles.transactionTime}>{item.time}</Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={[
            styles.transactionAmount,
            isPositive ? styles.amountPositive : styles.amountNegative
          ]}>
            {amountText}₦{Math.abs(item.amount).toLocaleString()}
          </Text>
          <View style={[
            styles.transactionCategory,
            { backgroundColor: `${item.color}15` }
          ]}>
            <Text style={[styles.categoryText, { color: item.color }]}>
              {item.category}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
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
          <Text style={styles.headerTitle}>Transactions</Text>
          <Pressable 
            style={styles.exportButton}
            onPress={() => {
              // Export functionality
              animatePress();
            }}
          >
            <Ionicons name="download-outline" size={20} color="white" />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Stats Overview */}
        {showStats && (
          <View style={styles.statsCard}>
            <LinearGradient
              colors={['#2B7BEE', '#1A5FC8']}
              style={styles.statsGradient}
            >
              <View style={styles.statsHeader}>
                <Text style={styles.statsTitle}>Financial Overview</Text>
                <Pressable onPress={() => setShowStats(false)}>
                  <Ionicons name="close" size={20} color="rgba(255,255,255,0.8)" />
                </Pressable>
              </View>
              
              <View style={styles.balanceRow}>
                <View>
                  <Text style={styles.balanceLabel}>Current Balance</Text>
                  <Text style={styles.balanceAmount}>₦{currentBalance.toLocaleString()}</Text>
                </View>
                <View style={styles.balanceChange}>
                  <Ionicons name="trending-up" size={16} color="#22C55E" />
                  <Text style={styles.balanceChangeText}>+12% this month</Text>
                </View>
              </View>

              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>₦{totalEarnings.toLocaleString()}</Text>
                  <Text style={styles.statLabel}>Total Earnings</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>₦{totalWithdrawals.toLocaleString()}</Text>
                  <Text style={styles.statLabel}>Withdrawals</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        )}

        {/* Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filtersScroll}
          contentContainerStyle={styles.filtersContainer}
        >
          {FILTERS.map((filter) => (
            <Pressable
              key={filter.id}
              style={[
                styles.filterButton,
                activeFilter === filter.id && styles.filterButtonActive
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Text style={[
                styles.filterButtonText,
                activeFilter === filter.id && styles.filterButtonTextActive
              ]}>
                {filter.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Search & Date Filter */}
        <View style={styles.searchDateContainer}>
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#94A3B8" />
            <Text style={styles.searchPlaceholder}>Search transactions...</Text>
          </View>
          {/* <Pressable style={styles.dateFilterButton}>
            <Ionicons name="calendar-outline" size={20} color="#2B7BEE" />
            <Text style={styles.dateFilterText}>This Month</Text>
          </Pressable> */}
        </View>

        {/* Transactions List */}
        {filteredTransactions.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons name="receipt-outline" size={48} color="#CBD5E1" />
            </View>
            <Text style={styles.emptyTitle}>No Transactions</Text>
            <Text style={styles.emptyText}>
              No transactions found for &quot;{activeFilter}&quot;
            </Text>
            <Pressable 
              style={styles.clearFilterButton}
              onPress={() => setActiveFilter('all')}
            >
              <Text style={styles.clearFilterText}>Show All Transactions</Text>
            </Pressable>
          </View>
        ) : (
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id.toString()}
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionHeaderText}>{section.title}</Text>
                <View style={styles.sectionTotal}>
                  <Text style={styles.sectionTotalText}>
                    ₦{section.data.reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                  </Text>
                </View>
              </View>
            )}
            renderItem={renderItem}
            scrollEnabled={false}
            contentContainerStyle={styles.listContainer}
          />
        )}

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total {activeFilter === 'all' ? 'Transactions' : activeFilter}</Text>
            <Text style={styles.summaryValue}>
              {filteredTransactions.length} transactions
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Net Amount</Text>
            <Text style={[
              styles.summaryValue,
              filteredTransactions.reduce((sum, t) => sum + t.amount, 0) >= 0 
                ? styles.summaryPositive 
                : styles.summaryNegative
            ]}>
              ₦{Math.abs(filteredTransactions.reduce((sum, t) => sum + t.amount, 0)).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Help Card */}
        <View style={styles.helpCard}>
          <Ionicons name="help-circle-outline" size={24} color="#2B7BEE" />
          <View style={styles.helpInfo}>
            <Text style={styles.helpTitle}>Need help with a transaction?</Text>
            <Text style={styles.helpText}>
              Contact support for any transaction issues
            </Text>
          </View>
          <Pressable style={styles.helpButton}>
            <Text style={styles.helpButtonText}>Contact</Text>
          </Pressable>
        </View>
      </ScrollView>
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
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
  },
  exportButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  statsCard: {
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 16,
  },
  statsGradient: {
    padding: 24,
    borderRadius: 28,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '900',
    color: 'white',
  },
  balanceChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  balanceChangeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#22C55E',
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  filtersScroll: {
    marginBottom: 20,
  },
  filtersContainer: {
    gap: 8,
  },
  filterButton: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  filterButtonActive: {
    backgroundColor: '#2B7BEE',
    borderColor: '#2B7BEE',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  searchDateContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#94A3B8',
  },
  dateFilterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  dateFilterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0C4A6E',
  },
  listContainer: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  sectionTotal: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  sectionTotalText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 4,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 4,
  },
  transactionTime: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  amountPositive: {
    color: '#22C55E',
  },
  amountNegative: {
    color: '#EF4444',
  },
  transactionCategory: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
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
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    maxWidth: '80%',
    marginBottom: 20,
  },
  clearFilterButton: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  clearFilterText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0C4A6E',
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    marginTop: 32,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  summaryPositive: {
    color: '#22C55E',
  },
  summaryNegative: {
    color: '#EF4444',
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  helpInfo: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  helpText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  helpButton: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  helpButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0C4A6E',
  },
});