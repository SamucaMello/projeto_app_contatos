import { Alert } from "react-native";

const API_BASE_URL = 'https://api-contatos-30-05-2025-1-qypf.onrender.com/api';

class AuthService {
  private token: string | null = null;

  async login(email: string, password: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/usuarios/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, "senha":password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      this.token = data.token || data.access_token;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async register(email: string, password: string, name?: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/usuarios/registrar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, "senha": password, "nome": name }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível se registrar');
      }
      console.log(await response.json())
      Alert.alert("Usuário criado com sucesso!","Faça o login.")

    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    this.token = null;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }
}

export const authService = new AuthService();