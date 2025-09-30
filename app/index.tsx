import { Redirect } from 'expo-router';
import { authService } from '@/services/auth';

export default function IndexScreen() {
  // Verificar se o usuário está autenticado
  const isAuthenticated = authService.isAuthenticated();
  
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }
  
  return <Redirect href="/auth/login" />;
}