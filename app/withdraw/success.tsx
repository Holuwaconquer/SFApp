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
  View 
} from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

const { width } = Dimensions.get('window');

export default function WithdrawSuccess() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [sharing, setSharing] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  
  const amount = params?.amount ?? '0';
  const tx = params?.tx ?? `TX${Date.now().toString().slice(-10)}`;
  const bank = params?.bank ? decodeURIComponent(params.bank as string) : '';
  const account = params?.account ?? '';
  const name = params?.name ? decodeURIComponent(params.name as string) : '';
  const timestamp = params?.timestamp ? new Date(params.timestamp as string) : new Date();
  
  const reference = `REF${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
  const dateStr = timestamp.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
  });
  const timeStr = timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const fee = '0.00';
  const total = Number(amount) + Number(fee);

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

  const generatePremiumHtml = () => {
    return `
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
          
          .receipt-container {
            max-width: 480px;
            width: 100%;
            margin: 0 auto;
          }
          
          .receipt {
            background: white;
            border-radius: 24px;
            padding: 40px;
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
          
          .watermark {
            position: absolute;
            opacity: 0.02;
            font-size: 240px;
            font-weight: 900;
            color: #000;
            transform: rotate(-45deg);
            left: -80px;
            top: 30%;
            user-select: none;
            pointer-events: none;
          }
          
          .header {
            text-align: center;
            margin-bottom: 40px;
            position: relative;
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
          
          .receipt-title {
            font-size: 16px;
            color: #666;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 30px;
          }
          
          .amount-section {
            background: linear-gradient(135deg, #f8f9ff 0%, #f0f3ff 100%);
            border-radius: 20px;
            padding: 30px;
            margin-bottom: 40px;
            text-align: center;
            border: 1px solid #eef2ff;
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
          
          .detail-row:last-child {
            border-bottom: none;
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
          
          .total-section {
            background: linear-gradient(135deg, #2B7BEE 0%, #1A5FC8 100%);
            border-radius: 16px;
            padding: 24px;
            margin-top: 40px;
          }
          
          .total-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .total-label {
            color: rgba(255, 255, 255, 0.9);
            font-size: 16px;
            font-weight: 600;
          }
          
          .total-value {
            color: white;
            font-size: 24px;
            font-weight: 800;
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
        <div class="receipt-container">
          <div class="receipt">
            <div class="watermark">✓</div>
            
            <div class="header">
              <div class="success-icon">✓</div>
              <h1 class="bank-name">Conquer Bank</h1>
              <div class="receipt-title">Withdrawal Confirmation</div>
            </div>
            
            <div class="amount-section">
              <div class="amount-label">WITHDRAWAL AMOUNT</div>
              <h2 class="amount">₦${Number(amount).toLocaleString()}</h2>
              <div class="status-badge">WITHDRAWAL SUCCESSFUL</div>
            </div>
            
            <div class="details-table">
              <div class="detail-row">
                <span class="detail-label">Transaction ID</span>
                <span class="detail-value" style="font-family: monospace;">${tx}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Reference</span>
                <span class="detail-value" style="font-family: monospace;">${reference}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Date</span>
                <span class="detail-value">${dateStr}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Time</span>
                <span class="detail-value">${timeStr}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Bank</span>
                <span class="detail-value">${bank}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Account Number</span>
                <span class="detail-value" style="font-family: monospace;">${account}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Account Name</span>
                <span class="detail-value">${name}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Processing Fee</span>
                <span class="detail-value">₦${Number(fee).toLocaleString()}</span>
              </div>
            </div>
            
            <div class="total-section">
              <div class="total-row">
                <span class="total-label">Total Amount Debited</span>
                <span class="total-value">₦${total.toLocaleString()}</span>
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
        </div>
      </body>
      </html>
    `;
  };

  const onShare = async () => {
    try {
      setSharing(true);
      // @ts-ignore
      const Print = await import('expo-print');
      // @ts-ignore
      const Sharing = await import('expo-sharing');

      const { uri } = await Print.printToFileAsync({ 
        html: generatePremiumHtml(),
        base64: false 
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Withdrawal Receipt',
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
          <Text style={styles.headerTitle}>Withdrawal Successful</Text>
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
          
          <Text style={styles.successTitle}>Withdrawal Completed</Text>
          <Text style={styles.successSubtitle}>Your funds have been sent successfully</Text>
          
          <View style={styles.amountSection}>
            <Text style={styles.amountLabel}>AMOUNT WITHDRAWN</Text>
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
              { label: 'Reference', value: reference, monospace: true },
              { label: 'Date', value: dateStr },
              { label: 'Time', value: timeStr },
              { label: 'Bank', value: bank },
              { label: 'Account Number', value: account, monospace: true },
              { label: 'Account Name', value: name },
              { label: 'Processing Fee', value: `₦${Number(fee).toLocaleString()}` },
            ].map((item, index) => (
              <View key={index} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{item.label}</Text>
                <Text style={[styles.detailValue, item.monospace && styles.monospace]}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Total Section */}
          <LinearGradient
            colors={['#2B7BEE', '#1A5FC8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.totalSection}
          >
            <View style={styles.totalRow}>
              <View>
                <Text style={styles.totalLabel}>Total Amount Debited</Text>
                <Text style={styles.totalSubLabel}>Including processing fee</Text>
              </View>
              <Text style={styles.totalAmount}>₦{total.toLocaleString()}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Estimated Delivery */}
        <View style={styles.deliveryCard}>
          <View style={styles.deliveryHeader}>
            <Ionicons name="time-outline" size={24} color="#2B7BEE" />
            <View style={styles.deliveryInfo}>
              <Text style={styles.deliveryTitle}>Estimated Delivery</Text>
              <Text style={styles.deliveryTime}>1 - 3 business hours</Text>
            </View>
          </View>
          <Text style={styles.deliveryNote}>
            Funds will reflect in the destination account within 1-3 business hours.
            Contact support if funds are not received within 24 hours.
          </Text>
        </View>

        {/* Security Badge */}
        <View style={styles.securityCard}>
          <Ionicons name="shield-checkmark" size={24} color="#2B7BEE" />
          <View style={styles.securityInfo}>
            <Text style={styles.securityTitle}>Secure Transaction</Text>
            <Text style={styles.securitySubtitle}>
              256-bit SSL encryption • PCI DSS compliant • Funds protected
            </Text>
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
              title="Make Another Withdrawal"
              onPress={() => router.back()}
              variant="ghost"
              size="medium"
              icon={<Ionicons name="repeat-outline" size={20} color="#2B7BEE" />}
            />
          </View>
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
    maxWidth: '60%',
  },
  monospace: {
    fontFamily: 'Menlo',
  },
  totalSection: {
    borderRadius: 16,
    padding: 20,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.95)',
    marginBottom: 4,
  },
  totalSubLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
  },
  deliveryCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  deliveryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0C4A6E',
    marginBottom: 2,
  },
  deliveryTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0C4A6E',
  },
  deliveryNote: {
    fontSize: 13,
    color: '#0C4A6E',
    lineHeight: 18,
    opacity: 0.9,
  },
  securityCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  securityInfo: {
    flex: 1,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  securitySubtitle: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 16,
  },
  actionButtons: {
    gap: 16,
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
});