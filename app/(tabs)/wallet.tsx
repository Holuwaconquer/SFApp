import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

const { width } = Dimensions.get('window');

const transactionHistory = [
  { id: 1, type: 'send', avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Adeyi Olaniyan", amount: -4500, date: "Apr 29, 2025", time: "3:00 PM" },
  { id: 2, type: 'receive', avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Kemi Adebayo", amount: 12000, date: "Apr 28, 2025", time: "2:30 PM" },
  { id: 3, type: 'withdraw', avatar: null, username: "Bank Transfer", amount: -25000, date: "Apr 28, 2025", time: "10:15 AM" },
  { id: 4, type: 'send', avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Tunde George", amount: -7500, date: "Apr 27, 2025", time: "4:45 PM" },
  { id: 5, type: 'receive', avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Chinedu Uche", amount: 18000, date: "Apr 26, 2025", time: "11:20 AM" },
  { id: 6, type: 'deposit', avatar: null, username: "Card Deposit", amount: 50000, date: "Apr 25, 2025", time: "9:00 AM" },
  { id: 7, type: 'send', avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Ola Mide", amount: -3000, date: "Apr 24, 2025", time: "7:30 PM" },
  { id: 8, type: 'receive', avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww", username: "Funmi Ojo", amount: 15000, date: "Apr 23, 2025", time: "1:15 PM" },
];

const quickActions = [
  { id: 'send', label: 'Send', icon: 'paper-plane-outline', color: '#2B7BEE' },
  { id: 'withdraw', label: 'Withdraw', icon: 'cash-outline', color: '#F97316' },
  { id: 'deposit', label: 'Deposit', icon: 'add-circle-outline', color: '#8B5CF6' },
];

export default function Wallet() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'all' | 'earnings' | 'withdrawals' | 'transfers' | 'deposits'>('all');
  const [scaleAnim] = useState(new Animated.Value(1));

  const walletBalance = 128000;
  const todaySpent = 4500;
  const monthlyIncome = 85000;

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

  const getFilteredTransactions = () => {
    switch (activeTab) {
      case 'earnings':
        return transactionHistory.filter(t => t.amount > 0);
      case 'withdrawals':
        return transactionHistory.filter(t => t.type === 'withdraw');
      case 'transfers':
        return transactionHistory.filter(t => t.type === 'send' || t.type === 'receive');
      case 'deposits':
        return transactionHistory.filter(t => t.type === 'deposit');
      default:
        return transactionHistory;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'send':
        return { icon: 'arrow-up-outline', color: '#EF4444', bg: '#FEF2F2' };
      case 'receive':
        return { icon: 'arrow-down-outline', color: '#22C55E', bg: '#F0FDF4' };
      case 'withdraw':
        return { icon: 'cash-outline', color: '#F97316', bg: '#FFF7ED' };
      case 'deposit':
        return { icon: 'card-outline', color: '#8B5CF6', bg: '#FAF5FF' };
      default:
        return { icon: 'swap-vertical-outline', color: '#64748B', bg: '#F8FAFC' };
    }
  };

  const handleQuickAction = (actionId: string) => {
    animatePress();
    switch (actionId) {
      case 'send':
        router.push('/(tabs)/send-money');
        break;
      case 'withdraw':
        router.push('/withdraw');
        break;
      case 'deposit':
        router.push('/add-money');
        break;
    }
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
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>David John</Text>
          </View>
          <Pressable 
            style={styles.profileButton}
            onPress={() => router.push('/profile')}
          >
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600" }}
              style={styles.profileImage}
            />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Wallet Balance Card */}
        <View style={styles.balanceCard}>
          <LinearGradient
            colors={['#2B7BEE', '#1A5FC8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.balanceGradient}
          >
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Pressable 
                style={styles.eyeButton}
                onPress={() => {/* Toggle balance visibility */}}
              >
                <Ionicons name="eye-outline" size={20} color="rgba(255,255,255,0.8)" />
              </Pressable>
            </View>
            
            <Text style={styles.balanceAmount}>₦{walletBalance.toLocaleString()}</Text>
            
            <View style={styles.balanceStats}>
              <View style={styles.statItem}>
                <Ionicons name="arrow-up-outline" size={14} color="rgba(255,255,255,0.8)" />
                <Text style={styles.statText}>↑ ₦{monthlyIncome.toLocaleString()}</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="arrow-down-outline" size={14} color="rgba(255,255,255,0.8)" />
                <Text style={styles.statText}>↓ ₦{todaySpent.toLocaleString()}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsCard}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <Pressable
                key={action.id}
                style={styles.quickActionButton}
                onPress={() => handleQuickAction(action.id)}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}15` }]}>
                    <Ionicons name={action.icon as any} size={24} color={action.color} />
                  </View>
                </Animated.View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Transaction Filters */}
        <View style={styles.filterCard}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {/* <View style={styles.filterTabs}>
            {[
              { id: 'all', label: 'All' },
              { id: 'earnings', label: 'Earnings' },
              { id: 'withdrawals', label: 'Withdrawals' },
              { id: 'transfers', label: 'Transfers' },
              { id: 'deposits', label: 'Deposits' },
            ].map((tab) => (
              <Pressable
                key={tab.id}
                style={[
                  styles.filterTab,
                  activeTab === tab.id && styles.filterTabActive
                ]}
                onPress={() => setActiveTab(tab.id as any)}
              >
                <Text style={[
                  styles.filterTabText,
                  activeTab === tab.id && styles.filterTabTextActive
                ]}>
                  {tab.label}
                </Text>
              </Pressable>
            ))}
          </View> */}
        </View>

        {/* Transactions List */}
        <FlatList
          data={getFilteredTransactions()}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          renderItem={({ item }) => {
            const icon = getTransactionIcon(item.type);
            return (
              <View 
                style={styles.transactionCard}
              >
                <View style={styles.transactionLeft}>
                  <View style={[styles.transactionIcon, { backgroundColor: icon.bg }]}>
                    <Ionicons name={icon.icon as any} size={20} color={icon.color} />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionUsername}>{item.username}</Text>
                    <Text style={styles.transactionDate}>
                      {item.date} • {item.time}
                    </Text>
                  </View>
                </View>
                <View style={styles.transactionRight}>
                  <Text style={[
                    styles.transactionAmount,
                    item.amount > 0 ? styles.amountPositive : styles.amountNegative
                  ]}>
                    {item.amount > 0 ? '+' : ''}₦{Math.abs(item.amount).toLocaleString()}
                  </Text>
                  <Text style={styles.transactionType}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </Text>
                </View>
              </View>
            );
          }}
          contentContainerStyle={styles.transactionsList}
        />

        {/* View All Button */}
        <Pressable 
          style={styles.viewAllButton}
          onPress={() => router.push('/transactions')}
        >
          <Text style={styles.viewAllText}>View All Transactions</Text>
          <Ionicons name="chevron-forward-outline" size={20} color="#2B7BEE" />
        </Pressable>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    marginTop: 4,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  balanceCard: {
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 16,
  },
  balanceGradient: {
    padding: 28,
    borderRadius: 28,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 0.5,
  },
  eyeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceAmount: {
    fontSize: 44,
    fontWeight: '900',
    color: 'white',
    marginBottom: 20,
  },
  balanceStats: {
    flexDirection: 'row',
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  quickActionsCard: {
    backgroundColor: 'white',
    borderRadius: 24,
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
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    alignItems: 'center',
    gap: 8,
  },
  quickActionIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  filterCard: {
    marginBottom: 20,
  },
  filterTabs: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    padding: 6,
    marginTop: 12,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
  },
  filterTabActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterTabTextActive: {
    color: '#2B7BEE',
  },
  transactionsList: {
    gap: 12,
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
  transactionUsername: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  amountPositive: {
    color: '#22C55E',
  },
  amountNegative: {
    color: '#EF4444',
  },
  transactionType: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'white',
    paddingVertical: 18,
    borderRadius: 16,
    marginTop: 24,
    marginBottom: 32,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  viewAllText: {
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
});