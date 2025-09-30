import { authService } from './auth';

const API_BASE_URL = 'https://api-contatos-30-05-2025-1-qypf.onrender.com/api';

interface Contact {
  id?: string;
  nome: string;
  telefone?: string;
  email?: string;
}

class ContactsService {
  async getAll(): Promise<Contact[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/contatos`, {
        method: 'GET',
        headers: authService.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Falha ao obter contatos');
      }

      const data = await response.json();
      return Array.isArray(data) ? data : data.contatos || [];
    } catch (error) {
      console.error('Get contacts error:', error);
      throw error;
    }
  }

  async create(contact: Omit<Contact, 'id'>): Promise<Contact> {
    try {
      const response = await fetch(`${API_BASE_URL}/contatos`, {
        method: 'POST',
        headers: authService.getAuthHeaders(),
        body: JSON.stringify(contact),
      });

      if (!response.ok) {
        console.log(await response.json())
        throw new Error('Falha ao criar contato');
      }

      return await response.json();
    } catch (error) {
      console.error('Create contact error:', error);
      throw error;
    }
  }

  async update(id: string, contact: Partial<Contact>): Promise<Contact> {
    try {
      const response = await fetch(`${API_BASE_URL}/contatos/${id}`, {
        method: 'PUT',
        headers: authService.getAuthHeaders(),
        body: JSON.stringify(contact),
      });

      if (!response.ok) {
        throw new Error('Falha ao atualizar contato');
      }

      return await response.json();
    } catch (error) {
      console.error('Update contact error:', error);
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/contatos/${id}`, {
        method: 'DELETE',
        headers: authService.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Falha ao deletar contato');
      }
      console.log(await response.json())
    } catch (error) {
      console.error('Delete contact error:', error);
      throw error;
    }
  }

  async getById(id: string): Promise<Contact> {
    try {
      const response = await fetch(`${API_BASE_URL}/contatos/${id}`, {
        method: 'GET',
        headers: authService.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch contact');
      }

      return await response.json();
    } catch (error) {
      console.error('Get contact error:', error);
      throw error;
    }
  }
}

export const contactsService = new ContactsService();