import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, Text, View } from 'react-native';
import ExpoDeviceIdentifier from 'expo-device-identifier';

import { styles } from './styles';

type IdentifierState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; id: string }
  | { status: 'error'; code: string; message: string };

export default function App() {
  const [state, setState] = useState<IdentifierState>({ status: 'idle' });

  const loadIdentifier = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const id = await ExpoDeviceIdentifier.getIdentifier();
      setState({ status: 'success', id });
    } catch (error) {
      const { code, message } = error as Error & { code?: string };
      setState({ status: 'error', code: code ?? 'UNKNOWN', message });
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>ExpoDeviceIdentifier</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Device identifier</Text>
        {state.status === 'idle' && (
          <Text style={styles.placeholder}>Press the button to fetch it</Text>
        )}
        {state.status === 'loading' && <ActivityIndicator />}
        {state.status === 'success' && (
          <Text selectable style={styles.identifier}>
            {state.id}
          </Text>
        )}
        {state.status === 'error' && (
          <>
            <Text style={styles.errorCode}>{state.code}</Text>
            <Text style={styles.errorMessage}>{state.message}</Text>
          </>
        )}
      </View>
      <Button title="Get identifier" onPress={loadIdentifier} />
    </View>
  );
}
