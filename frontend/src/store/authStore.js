import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: {
                id: 1,
                email: 'john.driver@example.com',
                full_name: 'John Driver',
                phone: '+1 (555) 123-4567',
                user_type: 'driver',
                email_verified: true
            },
            accessToken: 'demo-access-token',
            refreshToken: 'demo-refresh-token',
            isAuthenticated: true,

            setAuth: (user, accessToken, refreshToken) => {
                set({
                    user,
                    accessToken,
                    refreshToken,
                    isAuthenticated: true
                });
            },

            updateUser: (userData) => {
                set({ user: { ...get().user, ...userData } });
            },

            logout: () => {
                set({
                    user: null,
                    accessToken: null,
                    refreshToken: null,
                    isAuthenticated: false
                });
            },

            setAccessToken: (token) => {
                set({ accessToken: token });
            }
        }),
        {
            name: 'auth-storage'
        }
    )
);

export default useAuthStore;
