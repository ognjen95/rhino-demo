import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuth } from '../hooks/use-auth';

const mockValidateCredentials = jest.fn();
jest.mock('@repo/config', () => ({
  validateCredentials: (email: string, password: string) => mockValidateCredentials(email, password),
}));

const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: jest.fn((key: string) => { delete store[key]; }),
    clear: jest.fn(() => { store = {}; }),
  };
})();

Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

describe('useAuth Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.clear();
  });

  describe('initial state', () => {
    it('starts with unauthenticated state after loading', async () => {
      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });

    it('loads user from localStorage if exists', async () => {
      const storedUser = {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        createdAt: '2024-01-01',
      };
      mockLocalStorage.getItem.mockReturnValueOnce(JSON.stringify(storedUser));

      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(storedUser);
    });

    it('clears invalid localStorage data', async () => {
      mockLocalStorage.getItem.mockReturnValueOnce('invalid-json');

      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('auth_user');
    });
  });

  describe('login', () => {
    it('successfully logs in with valid credentials', async () => {
      const mockUser = { id: '1', email: 'test@example.com', name: 'Test User' };
      mockValidateCredentials.mockReturnValue({ user: mockUser });

      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      let loginResult: { success: boolean };
      await act(async () => {
        loginResult = await result.current.login({
          email: 'test@example.com',
          password: 'password123',
        });
      });

      expect(loginResult!.success).toBe(true);
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user?.email).toBe('test@example.com');
      expect(mockLocalStorage.setItem).toHaveBeenCalled();
    });

    it('fails login with invalid credentials', async () => {
      mockValidateCredentials.mockReturnValue(null);

      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      let loginResult: { success: boolean; error?: string };
      await act(async () => {
        loginResult = await result.current.login({
          email: 'wrong@example.com',
          password: 'wrongpassword',
        });
      });

      expect(loginResult!.success).toBe(false);
      expect(loginResult!.error).toBe('Invalid email or password');
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.error).toBe('Invalid email or password');
    });

    it('clears error state on new login attempt', async () => {
      mockValidateCredentials.mockReturnValue(null);

      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      // First failed login
      await act(async () => {
        await result.current.login({
          email: 'wrong@example.com',
          password: 'wrong',
        });
      });

      expect(result.current.error).toBe('Invalid email or password');

      // Attempt another login - error should be cleared during attempt
      mockValidateCredentials.mockReturnValue({ user: { id: '1', email: 'test@example.com', name: 'Test' } });
      
      await act(async () => {
        await result.current.login({
          email: 'test@example.com',
          password: 'password',
        });
      });

      expect(result.current.error).toBeNull();
    });
  });

  describe('logout', () => {
    it('clears user state on logout', async () => {
      const mockUser = { id: '1', email: 'test@example.com', name: 'Test User' };
      mockValidateCredentials.mockReturnValue({ user: mockUser });

      const { result } = renderHook(() => useAuth());

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      await act(async () => {
        await result.current.login({
          email: 'test@example.com',
          password: 'password123',
        });
      });

      expect(result.current.isAuthenticated).toBe(true);

      act(() => {
        result.current.logout();
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('auth_user');
    });
  });
});
