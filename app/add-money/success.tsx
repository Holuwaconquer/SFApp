import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

const { width } = Dimensions.get('window');

export default function AddMoneySuccess() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [sharing, setSharing] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const amount = params?.amount ?? '0';
  const tx = params?.tx ?? `TX${Date.now().toString().slice(-10)}`;
  const method = params?.method ?? 'Card';
  const card = params?.card ?? '';
  const timestamp = params?.timestamp ? new Date(params.timestamp as string) : new Date();

  const dateStr = timestamp.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
  });
  const timeStr = timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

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

  const onShare = async () => {
    try {
      setSharing(true);
      // @ts-ignore
      const Print = await import('expo-print');
      // @ts-ignore
      const Sharing = await import('expo-sharing');

      const html = `
        <!doctype html>
        <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
              background: linear-gradient(135deg, #2B7BEE 0%, #1A5FC8 100%);
              min-height: 100vh;
              padding: 40px 20px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            
            .receipt {
              background: white;
              border-radius: 24px;
              padding: 40px;
              max-width: 480px;
              width: 100%;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
              position: relative;
              overflow: hidden;
            }
            
            .receipt:before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 4px;
              background: linear-gradient(90deg, #2B7BEE, #1A5FC8);
            }
            
            .header {
              text-align: center;
              margin-bottom: 40px;
            }
            
            .success-icon {
              width: 80px;
              height: 80px;
              margin: 0 auto 20px;
              border-radius: 40px;
              background: linear-gradient(135deg, #00d4aa, #00b894);
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-size: 36px;
              font-weight: bold;
            }
            
            .bank-name {
              font-size: 28px;
              font-weight: 700;
              background: linear-gradient(90deg, #2B7BEE, #1A5FC8);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              margin-bottom: 8px;
            }
            
            .amount-section {
              text-align: center;
              margin-bottom: 40px;
            }
            
            .amount-label {
              font-size: 14px;
              color: #2B7BEE;
              font-weight: 600;
              margin-bottom: 12px;
              letter-spacing: 1px;
            }
            
            .amount {
              font-size: 48px;
              font-weight: 800;
              color: #1a1a1a;
              margin: 0;
            }
            
            .status-badge {
              display: inline-block;
              background: linear-gradient(135deg, #00d4aa, #00b894);
              color: white;
              padding: 8px 24px;
              border-radius: 50px;
              font-weight: 700;
              font-size: 14px;
              margin-top: 20px;
              letter-spacing: 1px;
            }
            
            .details-table {
              margin: 40px 0;
            }
            
            .detail-row {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 16px 0;
              border-bottom: 1px solid #f0f0f0;
            }
            
            .detail-label {
              color: #666;
              font-size: 14px;
              font-weight: 500;
            }
            
            .detail-value {
              color: #1a1a1a;
              font-weight: 600;
              font-size: 15px;
              text-align: right;
            }
            
            .footer {
              text-align: center;
              margin-top: 40px;
              padding-top: 30px;
              border-top: 1px dashed #e0e0e0;
            }
            
            .security-badge {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              background: #f8f9ff;
              padding: 12px 20px;
              border-radius: 12px;
              margin-top: 20px;
              font-size: 12px;
              color: #2B7BEE;
              font-weight: 600;
            }
            
            .print-date {
              font-size: 12px;
              color: #999;
              margin-top: 30px;
            }
          </style>
        </head>
        <body>
          <div class="receipt">
            <div class="header">
              <div class="success-icon">✓</div>
              <h1 class="bank-name">Conquer Bank</h1>
              <div style="color: #666; letter-spacing: 2px; text-transform: uppercase;">Deposit Receipt</div>
            </div>
            
            <div class="amount-section">
              <div class="amount-label">DEPOSIT AMOUNT</div>
              <h2 class="amount">₦${Number(amount).toLocaleString()}</h2>
              <div class="status-badge">DEPOSIT SUCCESSFUL</div>
            </div>
            
            <div class="details-table">
              <div class="detail-row">
                <span class="detail-label">Transaction ID</span>
                <span class="detail-value" style="font-family: monospace;">${tx}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Payment Method</span>
                <span class="detail-value">${method}</span>
              </div>
              ${card ? `<div class="detail-row">
                <span class="detail-label">Card</span>
                <span class="detail-value">•••• ${card}</span>
              </div>` : ''}
              <div class="detail-row">
                <span class="detail-label">Date</span>
                <span class="detail-value">${dateStr}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Time</span>
                <span class="detail-value">${timeStr}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Status</span>
                <span class="detail-value">Completed</span>
              </div>
            </div>
            
            <div class="footer">
              <div class="security-badge">
                <span>🔒</span>
                <span>256-bit SSL Encrypted • PCI DSS Compliant</span>
              </div>
              <div class="print-date">Generated on ${timestamp.toLocaleString()}</div>
            </div>
          </div>
        </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ 
        html,
        base64: false 
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Deposit Receipt',
          UTI: 'com.adobe.pdf'
        });
      } else {
        Alert.alert('Success', 'Receipt PDF has been generated.');
      }
    } catch (err: any) {
      console.error(err);
      Alert.alert('Error', 'Unable to generate receipt');
    } finally {
      setSharing(false);
    }
  };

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
          <Text style={styles.headerTitle}>Deposit Successful</Text>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Success Celebration */}
        <View style={styles.successCard}>
          <LinearGradient
            colors={['#00d4aa', '#00b894']}
            style={styles.successIcon}
          >
            <Ionicons name="checkmark" size={36} color="white" />
          </LinearGradient>
          
          <Text style={styles.successTitle}>Deposit Completed</Text>
          <Text style={styles.successSubtitle}>Your wallet has been credited successfully</Text>
          
          <View style={styles.amountSection}>
            <Text style={styles.amountLabel}>AMOUNT ADDED</Text>
            <Text style={styles.amount}>₦{Number(amount).toLocaleString()}</Text>
          </View>
        </View>

        {/* Transaction Details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <Ionicons name="receipt-outline" size={20} color="#2B7BEE" />
            <Text style={styles.detailsTitle}>Transaction Details</Text>
          </View>

          <View style={styles.detailsGrid}>
            {[
              { label: 'Transaction ID', value: tx, monospace: true },
              { label: 'Payment Method', value: method },
              ...(card ? [{ label: 'Card', value: `•••• ${card}`, monospace: true }] : []),
              { label: 'Date', value: dateStr },
              { label: 'Time', value: timeStr },
              { label: 'Status', value: 'Completed', status: 'success' },
            ].map((item, index) => (
              <View key={index} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{item.label}</Text>
                {item.status === 'success' ? (
                  <View style={styles.statusBadge}>
                    <Ionicons name="checkmark-circle" size={14} color="white" />
                    <Text style={styles.statusBadgeText}>{item.value}</Text>
                  </View>
                ) : (
                  <Text style={[styles.detailValue, item.monospace && styles.monospace]}>
                    {item.value}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Wallet Update */}
        <View style={styles.walletUpdateCard}>
          <LinearGradient
            colors={['#2B7BEE', '#1A5FC8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.walletUpdateGradient}
          >
            <View style={styles.walletUpdateRow}>
              <View>
                <Text style={styles.walletUpdateLabel}>Wallet Updated</Text>
                <Text style={styles.walletUpdateSubLabel}>Available balance increased</Text>
              </View>
              <Ionicons name="wallet-outline" size={32} color="rgba(255,255,255,0.9)" />
            </View>
          </LinearGradient>
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsCard}>
          <Text style={styles.nextStepsTitle}>What's Next?</Text>
          <View style={styles.nextStepsGrid}>
            <View style={styles.nextStepItem}>
              <View style={styles.nextStepIcon}>
                <Ionicons name="paper-plane-outline" size={24} color="#2B7BEE" />
              </View>
              <Text style={styles.nextStepText}>Send Money</Text>
            </View>
            <View style={styles.nextStepItem}>
              <View style={styles.nextStepIcon}>
                <Ionicons name="cash-outline" size={24} color="#2B7BEE" />
              </View>
              <Text style={styles.nextStepText}>Withdraw Funds</Text>
            </View>
            <View style={styles.nextStepItem}>
              <View style={styles.nextStepIcon}>
                <Ionicons name="card-outline" size={24} color="#2B7BEE" />
              </View>
              <Text style={styles.nextStepText}>Make Payments</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Pressable 
            style={styles.primaryButton}
            onPress={() => {
              animatePress();
              onShare();
            }}
            disabled={sharing}
          >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <View style={styles.buttonContent}>
                {sharing ? (
                  <Text style={styles.buttonText}>Preparing Receipt...</Text>
                ) : (
                  <>
                    <Ionicons name="share-outline" size={20} color="white" />
                    <Text style={styles.buttonText}>Share Receipt</Text>
                  </>
                )}
              </View>
            </Animated.View>
          </Pressable>

          <View style={styles.secondaryButtons}>
            <PrimaryButton
              title="Back to Wallet"
              onPress={() => router.push('/(tabs)/wallet')}
              variant="secondary"
              size="medium"
              icon={<Ionicons name="wallet-outline" size={20} color="#2B7BEE" />}
            />
            <PrimaryButton
              title="Add More Money"
              onPress={() => router.back()}
              variant="ghost"
              size="medium"
              icon={<Ionicons name="add-circle-outline" size={20} color="#2B7BEE" />}
            />
          </View>
        </View>

        {/* Security Badge */}
        <View style={styles.securityBadge}>
          <Ionicons name="shield-checkmark" size={20} color="#2B7BEE" />
          <Text style={styles.securityText}>
            Your funds are protected with bank-level security
          </Text>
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
  successCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    marginBottom: 24,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 24,
  },
  amountSection: {
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  amountLabel: {
    fontSize: 13,
    color: '#0C4A6E',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: 40,
    fontWeight: '900',
    color: '#1E293B',
  },
  detailsCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    marginBottom: 24,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  detailsGrid: {
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'right',
  },
  monospace: {
    fontFamily: 'Menlo',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00B894',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  walletUpdateCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
  },
  walletUpdateGradient: {
    padding: 24,
    borderRadius: 24,
  },
  walletUpdateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  walletUpdateLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  walletUpdateSubLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  nextStepsCard: {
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
  nextStepsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  nextStepsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nextStepItem: {
    alignItems: 'center',
    gap: 12,
  },
  nextStepIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#BAE6FD',
  },
  nextStepText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'center',
  },
  actionButtons: {
    gap: 16,
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#2B7BEE',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2B7BEE',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  secondaryButtons: {
    gap: 12,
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