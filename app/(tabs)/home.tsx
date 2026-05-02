import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

const NAVIGATION_ITEMS = [
  { 
    id: 1, 
    title: "Available Jobs", 
    subtitle: "4 new requests", 
    icon: "briefcase-outline", 
    route: "/(tabs)/jobs", 
    tab: "available", 
    count: 4,
    color: '#2B7BEE',
    gradient: ['#2B7BEE', '#1A5FC8']
  },
  { 
    id: 2, 
    title: "Accepted Jobs", 
    subtitle: "2 in progress", 
    icon: "checkmark-circle-outline", 
    route: "/(tabs)/jobs", 
    tab: "accepted", 
    count: 2,
    color: '#00B894',
    gradient: ['#00B894', '#00A884']
  },
  { 
    id: 3, 
    title: "Active Jobs", 
    subtitle: "1 ongoing", 
    icon: "play-circle-outline", 
    route: "/(tabs)/jobs", 
    tab: "active", 
    count: 1,
    color: '#F97316',
    gradient: ['#F97316', '#EA580C']
  },
  { 
    id: 4, 
    title: "Completed", 
    subtitle: "3 this month", 
    icon: "checkmark-done-circle-outline", 
    route: "/(tabs)/jobs", 
    tab: "completed", 
    count: 3,
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#7C3AED']
  },
  { 
    id: 5, 
    title: "Messages", 
    subtitle: "4 unread", 
    icon: "chatbubbles-outline", 
    route: "/(tabs)/messages", 
    count: 4,
    color: '#EC4899',
    gradient: ['#EC4899', '#DB2777']
  },
  { 
    id: 6, 
    title: "Wallet", 
    subtitle: "Earnings & Balance", 
    icon: "wallet-outline", 
    route: "/(tabs)/wallet",
    color: '#10B981',
    gradient: ['#10B981', '#059669']
  },
  { 
    id: 7, 
    title: "History", 
    subtitle: "Withdrawals & Payments", 
    icon: "time-outline", 
    route: "/(tabs)/withdrawal",
    color: '#6366F1',
    gradient: ['#6366F1', '#4F46E5']
  },
  { 
    id: 8, 
    title: "Withdraw", 
    subtitle: "Transfer funds", 
    icon: "cash-outline", 
    route: "/withdraw",
    color: '#F59E0B',
    gradient: ['#F59E0B', '#D97706']
  },
];

const QUICK_STATS = [
  { id: 1, label: "Today's Earnings", value: "₦4,500", icon: "trending-up-outline", color: "#22C55E" },
  { id: 2, label: "This Week", value: "₦18,200", icon: "calendar-outline", color: "#3B82F6" },
  { id: 3, label: "This Month", value: "₦52,800", icon: "stats-chart-outline", color: "#8B5CF6" },
];

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [scaleAnim] = useState(new Animated.Value(1));
  const router = useRouter();

  const totalBalance = 128000;
  const todayEarnings = 4500;
  const completedJobs = 12;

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

  const handleNavigation = (route: string, tab?: string) => {
    if (tab) {
      router.push({
        pathname: route,
        params: { tab }
      } as any);
    } else {
      router.push(route as any);
    }
  };

  const handleQuickAction = (item: any) => {
    animatePress();
    handleNavigation(item.route, item.tab);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom','left','right']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#2B7BEE', '#1A5FC8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View>
              <Text style={styles.greeting}>Good morning,</Text>
              <Text style={styles.userName}>David John</Text>
            </View>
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
        {/* Balance Card */}
        <Pressable 
          style={styles.balanceCard}
          onPress={() => router.push('/(tabs)/wallet')}
        >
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
                onPress={() => setShowBalance(!showBalance)}
              >
                <Ionicons 
                  name={showBalance ? "eye-outline" : "eye-off-outline"} 
                  size={20} 
                  color="rgba(255,255,255,0.8)" 
                />
              </Pressable>
            </View>
            
            <Text style={styles.balanceAmount}>
              {showBalance ? `₦${totalBalance.toLocaleString()}` : "••••••"}
            </Text>
            
            <View style={styles.balanceStats}>
              <View style={styles.balanceStat}>
                <Ionicons name="arrow-up-outline" size={14} color="rgba(255,255,255,0.8)" />
                <Text style={styles.balanceStatText}>
                  Today: ₦{todayEarnings.toLocaleString()}
                </Text>
              </View>
              <View style={styles.balanceStat}>
                <Ionicons name="checkmark-circle-outline" size={14} color="rgba(255,255,255,0.8)" />
                <Text style={styles.balanceStatText}>
                  Jobs: {completedJobs} completed
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        {/* Quick Stats */}
        <View style={styles.quickStatsCard}>
          <Text style={styles.sectionTitle}>Performance Overview</Text>
          <View style={styles.quickStatsGrid}>
            {QUICK_STATS.map((stat) => (
              <View key={stat.id} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <View style={[styles.statIcon, { backgroundColor: `${stat.color}15` }]}>
                    <Ionicons name={stat.icon as any} size={20} color={stat.color} />
                  </View>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Navigation Grid */}
        <View style={styles.navigationCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>

          <View style={styles.navigationGrid}>
            {NAVIGATION_ITEMS.map((item) => (
              <Pressable
                key={item.id}
                style={styles.navigationItem}
                onPress={() => handleQuickAction(item)}
              >
                <LinearGradient
                  colors={item.gradient as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.navigationIcon}
                >  
                  <Ionicons name={item.icon as any} size={24} color="white" />
                  {item.count && (
                    <View style={styles.countBadge}>
                      <Text style={styles.countText}>{item.count}</Text>
                    </View>
                  )}
                </LinearGradient>
                <Text style={styles.navigationTitle}>{item.title}</Text>
                <Text style={styles.navigationSubtitle}>{item.subtitle}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
          </View>

          <View style={styles.activityList}>
            {[
              { id: 1, type: 'payment', title: 'Payment Received', amount: '₦4,500', time: '10:30 AM', icon: 'cash-outline', color: '#22C55E' },
              { id: 2, type: 'job', title: 'Job Completed', amount: '₦3,200', time: 'Yesterday', icon: 'checkmark-circle-outline', color: '#3B82F6' },
              { id: 3, type: 'withdrawal', title: 'Withdrawal Processed', amount: '₦10,000', time: '2 days ago', icon: 'arrow-up-outline', color: '#F97316' },
            ].map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[styles.activityIcon, { backgroundColor: `${activity.color}15` }]}>
                  <Ionicons name={activity.icon as any} size={20} color={activity.color} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
                <Text style={[
                  styles.activityAmount,
                  activity.type === 'withdrawal' ? styles.amountNegative : styles.amountPositive
                ]}>
                  {activity.type === 'withdrawal' ? '-' : '+'}{activity.amount}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoCard}>
          <LinearGradient
            colors={['#EC4899', '#DB2777']}
            style={styles.promoGradient}
          >
            <View style={styles.promoContent}>
              <View>
                <Text style={styles.promoTitle}>Earn More Today!</Text>
                <Text style={styles.promoText}>
                  Complete 5 jobs this week and earn 15% bonus
                </Text>
              </View>
              <View style={styles.promoIcon}>
                <Ionicons name="trophy-outline" size={32} color="white" />
              </View>
            </View>
            <Pressable style={styles.promoButton}>
              <Text style={styles.promoButtonText}>Learn More</Text>
            </Pressable>
          </LinearGradient>
        </View>

        {/* Support Card */}
        <View style={styles.supportCard}>
          <Ionicons name="help-circle-outline" size={24} color="#2B7BEE" />
          <View style={styles.supportInfo}>
            <Text style={styles.supportTitle}>Need Help?</Text>
            <Text style={styles.supportText}>
              Our support team is available 24/7
            </Text>
          </View>
          <Pressable style={styles.supportButton}>
            <Text style={styles.supportButtonText}>Contact</Text>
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
    marginBottom: 24,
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
    // keep horizontal padding but remove top spacing so the first card sits
    // directly beneath the header gradient instead of leaving a white gap
    paddingHorizontal: 24,
    paddingTop: 0,
    paddingBottom: 40,
  },
  balanceCard: {
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 6},
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 8,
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
    gap: 12,
  },
  balanceStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceStatText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  quickStatsCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  quickStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  navigationCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#b5b5b5',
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
  navigationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  navigationItem: {
    width: (width - 80) / 4,
    alignItems: 'center',
    marginBottom: 16,
  },
  navigationIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  countBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  countText: {
    fontSize: 10,
    fontWeight: '900',
    color: 'white',
  },
  navigationTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
    textAlign: 'center',
  },
  navigationSubtitle: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
    textAlign: 'center',
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#b5b5b5',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  activityList: {
    gap: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  activityAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  amountPositive: {
    color: '#22C55E',
  },
  amountNegative: {
    color: '#EF4444',
  },
  promoCard: {
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  promoGradient: {
    padding: 24,
    borderRadius: 28,
  },
  promoContent: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'wrap-reverse'
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
  },
  promoText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    maxWidth: '90%'
  },
  promoIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoButton: {
    backgroundColor: 'white',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  promoButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EC4899',
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    flexWrap: 'wrap'
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  supportText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  supportButton: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  supportButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0C4A6E',
  },
});