import { isAxiosError } from "axios";
import { z } from "zod";
import { create } from "zustand";
import { apiClient } from "../api/client";
import { clearAuthSession, getAccessToken, restoreAuthSession } from "./session";

type AuthState = {
    isAdmin: boolean;
    isCheckingSession: boolean;
};

const sessionResponseSchema = z.object({ isAdmin: z.boolean() });
let roleCheckVersion = 0;

export const useAuthStore = create<AuthState>(() => ({
    isAdmin: false,
    isCheckingSession: true,
}));

export async function initializeAuth() {
    restoreAuthSession();
    await refreshAuthRole();
}

export async function refreshAuthRole() {
    const version = ++roleCheckVersion;
    const token = getAccessToken();
    useAuthStore.setState({ isAdmin: false, isCheckingSession: Boolean(token) });
    if (!token) return;

    try {
        const { data } = await apiClient.get<unknown>("/api/auth/session");
        const { isAdmin } = sessionResponseSchema.parse(data);
        if (version === roleCheckVersion) {
            useAuthStore.setState({ isAdmin: isAdmin && getAccessToken() === token });
        }
    } catch (error) {
        if (version === roleCheckVersion && getAccessToken() === token
            && isAxiosError(error) && error.response?.status === 401) {
            clearAuthSession();
        }
        throw error;
    } finally {
        if (version === roleCheckVersion) {
            useAuthStore.setState({ isCheckingSession: false });
        }
    }
}

export function resetAuth() {
    roleCheckVersion++;
    clearAuthSession();
    useAuthStore.setState({ isAdmin: false, isCheckingSession: false });
}
