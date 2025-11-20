import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import SimpleNavigator from './src/navigation/SimpleNavigator';

export default function App() {
  return (
    <AuthProvider>
      <SimpleNavigator />
      <StatusBar style="dark" />
    </AuthProvider>
  );
}
