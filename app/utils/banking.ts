import Constants from 'expo-constants';

export type VerificationResult = {
  name: string;
  raw?: any;
  savedFile?: string;
};

export async function verifyAccountAndSave(bank: string, account: string): Promise<VerificationResult> {
  const extra = (Constants?.expoConfig && (Constants.expoConfig as any).extra) || (Constants as any).manifest?.extra || {};
  const endpoint = extra?.BANK_VERIFICATION_URL;
  const key = extra?.BANK_VERIFICATION_KEY;
  const timestamp = new Date().toISOString();

  if (endpoint && key) {
    // call remote verification service
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ bank, account }),
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => '');
      throw new Error(`Verification service error (${resp.status}): ${text}`);
    }

    const data = await resp.json();
    const name = data?.account_name || data?.accountName || data?.data?.account_name || data?.data?.accountName;

    if (!name) throw new Error('Verification service returned unexpected response');

    const saved = await saveVerificationReceipt({ bank, account, name, timestamp, source: 'api', raw: data });
    return { name, raw: data, savedFile: saved };
  }

  // fallback: mocked verification
  const mockedName = account.endsWith('0') ? 'Amina Yusuf' : 'David John';
  const saved = await saveVerificationReceipt({ bank, account, name: mockedName, timestamp, source: 'mock' });
  return { name: mockedName, raw: { mocked: true }, savedFile: saved };
}

export async function saveVerificationReceipt(payload: Record<string, any>) {
  try {
    // dynamic import to avoid build-time dependency
    // @ts-ignore
    const FileSystem = await import('expo-file-system');
    // @ts-ignore - documentDirectory may not be defined in some environments during type checks
    const dir = (FileSystem.documentDirectory || FileSystem.cacheDirectory || '') + 'verifications/';
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true }).catch(() => {});

    const fileName = `verif-${Date.now()}.json`;
    const path = dir + fileName;
    await FileSystem.writeAsStringAsync(path, JSON.stringify(payload, null, 2));

    // maintain index
    const indexPath = dir + 'index.json';
    try {
      const exists = await FileSystem.getInfoAsync(indexPath);
      let index: any[] = [];
      if (exists.exists) {
        const content = await FileSystem.readAsStringAsync(indexPath);
        index = JSON.parse(content) || [];
      }
      index.unshift({ file: fileName, ...payload });
      await FileSystem.writeAsStringAsync(indexPath, JSON.stringify(index, null, 2));
    } catch (err) {
      // swallow index errors
      console.warn('index write error', err);
    }

    return path;
  } catch (err) {
    console.warn('saveVerificationReceipt failed', err);
    return undefined;
  }
}

export async function saveTransactionReceipt(payload: Record<string, any>) {
  try {
    // @ts-ignore
    const FileSystem = await import('expo-file-system');
    // @ts-ignore - documentDirectory may not be defined in some environments during type checks
    const dir = (FileSystem.documentDirectory || FileSystem.cacheDirectory || '') + 'receipts/';
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true }).catch(() => {});

    const fileName = `receipt-${Date.now()}.json`;
    const path = dir + fileName;
    await FileSystem.writeAsStringAsync(path, JSON.stringify(payload, null, 2));

    // maintain index
    const indexPath = dir + 'index.json';
    try {
      const exists = await FileSystem.getInfoAsync(indexPath);
      let index: any[] = [];
      if (exists.exists) {
        const content = await FileSystem.readAsStringAsync(indexPath);
        index = JSON.parse(content) || [];
      }
      index.unshift({ file: fileName, ...payload });
      await FileSystem.writeAsStringAsync(indexPath, JSON.stringify(index, null, 2));
    } catch (err) {
      console.warn('receipt index write error', err);
    }

    return path;
  } catch (err) {
    console.warn('saveTransactionReceipt failed', err);
    return undefined;
  }
}

export default function BankingUtils() { return null; }
