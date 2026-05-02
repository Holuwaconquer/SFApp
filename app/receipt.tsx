import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

export default function ReceiptPage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [saving, setSaving] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));
  
  const recipient = params?.recipient ?? "Recipient";
  const amount = params?.amount ?? "0";
  const tx = params?.tx ?? `TX${Date.now().toString().slice(-10)}`;
  const method = params?.method ?? 'Wallet';
  const reference = params?.reference ?? `REF${Math.random().toString(36).slice(2,9).toUpperCase()}`;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const formattedAmount = Number.isFinite(Number(amount)) ? Number(Number(amount)).toLocaleString() : amount;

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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
            background: linear-gradient(90deg, #667eea, #764ba2);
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
          
          .logo {
            width: 80px;
            height: 80px;
            margin: 0 auto 20px;
            border-radius: 20px;
            overflow: hidden;
          }
          
          .bank-name {
            font-size: 28px;
            font-weight: 700;
            background: linear-gradient(90deg, #667eea, #764ba2);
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
            color: #667eea;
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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
          
          .qr-section {
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 30px 0;
          }
          
          .qr-placeholder {
            width: 120px;
            height: 120px;
            background: #f8f9ff;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px dashed #e0e0e0;
            color: #667eea;
            font-weight: 700;
          }
          
          .verification-note {
            color: #666;
            font-size: 12px;
            margin-top: 10px;
          }
          
          .contact {
            color: #667eea;
            font-weight: 600;
            margin-top: 20px;
            font-size: 14px;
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
            color: #667eea;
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
              <div class="logo">
                <!-- Logo would be base64 encoded here in production -->
              </div>
              <h1 class="bank-name">Conquer Bank</h1>
              <div class="receipt-title">Transfer Confirmation</div>
            </div>
            
            <div class="amount-section">
              <div class="amount-label">TRANSFER AMOUNT</div>
              <h2 class="amount">₦${formattedAmount}</h2>
              <div class="status-badge">TRANSACTION SUCCESSFUL</div>
            </div>
            
            <div class="details-table">
              <div class="detail-row">
                <span class="detail-label">Recipient</span>
                <span class="detail-value">${recipient}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Payment Method</span>
                <span class="detail-value">${method}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Date & Time</span>
                <span class="detail-value">${dateStr}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Transaction ID</span>
                <span class="detail-value" style="font-family: monospace;">${tx}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Reference</span>
                <span class="detail-value" style="font-family: monospace;">${reference}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Processing Fee</span>
                <span class="detail-value">₦0.00</span>
              </div>
            </div>
            
            <div class="total-section">
              <div class="total-row">
                <span class="total-label">Total Amount Debited</span>
                <span class="total-value">₦${formattedAmount}</span>
              </div>
            </div>
            
            <div class="qr-section">
              <div class="qr-placeholder">
                QR Code
              </div>
            </div>
            <div class="verification-note">Scan QR code for transaction verification</div>
            
            <div class="footer">
              <div class="security-badge">
                <span>🔒</span>
                <span>256-bit SSL Encrypted • PCI DSS Compliant</span>
              </div>
              <div class="contact">Need help? Contact support@sf.com</div>
              <div class="print-date">Generated on ${new Date().toLocaleString()}</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  const handleSave = async () => {
    try {
        setSaving(true);
        const html = generatePremiumHtml();

        // @ts-ignore
        const Print = await import('expo-print');
        // @ts-ignore
        const Sharing = await import('expo-sharing');

        const file = await Print.printToFileAsync({ html });
        if (!file?.uri) throw new Error('Failed to generate PDF');

        if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri, {
            mimeType: 'application/pdf',
            dialogTitle: 'Save Transaction Receipt',
            UTI: 'com.adobe.pdf'
        });
        } else {
        Alert.alert('PDF Generated', 'Receipt PDF has been generated. You can save it from the preview.');
        }
    } catch (err: any) {
        console.error('Save error:', err);
        Alert.alert('Error', err?.message ?? 'Unable to generate receipt');
    } finally {
        setSaving(false);
    }
    };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#81b1fa', '#2B7BEE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <View style={styles.header}>
          <Pressable 
            onPress={() => router.back()} 
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color="white" />
          </Pressable>
          <Text style={styles.headerTitle}>Transaction Receipt</Text>
          <View style={styles.headerActions}>
            <Pressable 
              style={styles.shareButton}
              onPress={() => {
                animatePress();
                handleSave();
              }}
              disabled={saving}
            >
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                {saving ? (
                  <ActivityIndicator color="white" size="small" />
                ) : (
                  <>
                    <Ionicons name="share-outline" size={20} color="white" />
                    <Text style={styles.shareButtonText}>Share</Text>
                  </>
                )}
              </Animated.View>
            </Pressable>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.receiptCard}>
          {/* Watermark */}
          <Text style={styles.watermark}>✓</Text>
          
          {/* Header */}
          <View style={styles.receiptHeader}>
            <View style={styles.logoContainer}>
                <Image style={styles.logoImage} source={require("../assets/images/SF.png")} />
            </View>
            <Text style={styles.receiptSubtitle}>Transfer Confirmation</Text>
          </View>

          {/* Amount Section */}
          <View style={styles.amountContainer}>
            <Text style={styles.amountLabel}>TRANSFER AMOUNT</Text>
            <Text style={styles.amount}>₦{formattedAmount}</Text>
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-circle" size={16} color="white" />
              <Text style={styles.statusText}>TRANSACTION SUCCESSFUL</Text>
            </View>
          </View>

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            {[
              { label: 'Recipient', value: recipient },
              { label: 'Payment Method', value: method },
              { label: 'Date & Time', value: dateStr },
              { label: 'Transaction ID', value: tx, monospace: true },
              { label: 'Reference', value: reference, monospace: true },
              { label: 'Processing Fee', value: '₦0.00' },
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
            colors={['#4a93fa', '#1471f3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.totalContainer}
          >
            <Text style={styles.totalLabel}>Total Amount Debited</Text>
            <Text style={styles.totalAmount}>₦{formattedAmount}</Text>
          </LinearGradient>

          {/* Verification QR Placeholder */}
          <View style={styles.qrContainer}>
            <View style={styles.qrPlaceholder}>
              <Ionicons name="qr-code-outline" size={48} color="#2B7BEE" />
              <Text style={styles.qrText}>Transaction QR</Text>
            </View>
            <Text style={styles.qrNote}>Scan for verification</Text>
          </View>

          {/* Security Badge */}
          <View style={styles.securityBadge}>
            <Ionicons name="shield-checkmark" size={20} color="#667eea" />
            <Text style={styles.securityText}>
              256-bit SSL Encrypted • PCI DSS Compliant
            </Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Need assistance? Contact our support team
            </Text>
            <Text style={styles.contactEmail}>support@sf.com</Text>
            <Text style={styles.generatedText}>
              Generated on {timeStr}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Pressable 
            style={styles.primaryButton}
            onPress={handleSave}
            disabled={saving}
          >
            <Ionicons name="download-outline" size={20} color="white" />
            <Text style={styles.primaryButtonText}>
              {saving ? 'Generating...' : 'Download Receipt'}
            </Text>
          </Pressable>
          
          <Pressable 
            style={styles.secondaryButton}
            onPress={() => router.back()}
          >
            <Ionicons name="home-outline" size={20} color="#667eea" />
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9ff',
  },
  gradientHeader: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  shareButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  receiptCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  watermark: {
    position: 'absolute',
    fontSize: 200,
    fontWeight: '900',
    color: '#f0f3ff',
    transform: [{ rotate: '-45deg' }],
    left: -60,
    top: '30%',
    opacity: 0.3,
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logoImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
  },
  bankName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#667eea',
    marginBottom: 4,
  },
  receiptSubtitle: {
    fontSize: 14,
    color: '#666',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  amountContainer: {
    backgroundColor: '#f8f9ff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#eef2ff',
  },
  amountLabel: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: 48,
    fontWeight: '900',
    color: '#1a1a1a',
    marginVertical: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00d4aa',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    gap: 8,
    marginTop: 16,
  },
  statusText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  detailsGrid: {
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  detailValue: {
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },
  monospace: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  totalContainer: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
  },
  totalLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  totalAmount: {
    color: 'white',
    fontSize: 32,
    fontWeight: '800',
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  qrPlaceholder: {
    width: 160,
    height: 160,
    backgroundColor: '#f8f9ff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#eef2ff',
    borderStyle: 'dashed',
    marginBottom: 12,
  },
  qrText: {
    color: '#667eea',
    fontWeight: '700',
    marginTop: 12,
    fontSize: 14,
  },
  qrNote: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9ff',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    marginBottom: 32,
  },
  securityText: {
    fontSize: 13,
    color: '#667eea',
    fontWeight: '600',
    flex: 1,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 4,
  },
  contactEmail: {
    fontSize: 15,
    color: '#667eea',
    fontWeight: '700',
    marginBottom: 16,
  },
  generatedText: {
    fontSize: 11,
    color: '#999',
    letterSpacing: 0.5,
  },
  actionButtons: {
    marginTop: 32,
    gap: 16,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#667eea',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 12,
    borderWidth: 2,
    borderColor: '#eef2ff',
  },
  secondaryButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '700',
  },
});