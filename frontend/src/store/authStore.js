import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { disconnectSocket } from '../services/socket';
import usePresenceStore from './presenceStore';

const authStorage = {
    getItem: (name) => {
        const session = sessionStorage.getItem(name);
        return session ?? localStorage.getItem(name);
    },
    setItem: (name, value) => {
        const { state } = JSON.parse(value);
        const storage = state?.rememberMe ? localStorage : sessionStorage;
        const otherStorage = state?.rememberMe ? sessionStorage : localStorage;
        storage.setItem(name, value);
        otherStorage.removeItem(name);
    },
    removeItem: (name) => {
        sessionStorage.removeItem(name);
        localStorage.removeItem(name);
    },
};

const useAuthStore = create(
    persist(
        (set) => ({
            token: null,
            user: null,
            isAuthenticated: false,
            rememberMe: false,
            setAuth: (token, user, rememberMe) => set((state) => ({
                token,
                user,
                isAuthenticated: true,
                rememberMe: rememberMe ?? state.rememberMe,
            })),
            logout: () => {
                disconnectSocket();
                usePresenceStore.getState().clear();
                set({ token: null, user: null, isAuthenticated: false, rememberMe: false });
            },
        }),
        {
            name: 'chatapp-auth',
            storage: createJSONStorage(() => authStorage),
            partialize: (state) => ({
                token: state.token,
                user: state.user,
                rememberMe: state.rememberMe,
            }),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    if (state.token && state.user) {
                        state.setAuth(state.token, state.user, state.rememberMe);
                    } else {
                        state.logout();
                    }
                }
            },
        },
    ),
);

export default useAuthStore;