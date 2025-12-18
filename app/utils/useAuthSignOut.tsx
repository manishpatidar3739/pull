import { useAuth } from '../contexts/Auth';

/**
 * Hook to get the signOut function for use in utilities
 * This provides a way to access the signOut function outside of React components
 */
export function useAuthSignOut() {
    const { signOut } = useAuth();
    return signOut;
}

/**
 * Global signOut function that can be set from anywhere
 * This is a simpler approach than the global reference
 */
let globalSignOutFunction: (() => Promise<void>) | null = null;

export function setGlobalSignOutFunction(signOutFn: () => Promise<void>) {
    globalSignOutFunction = signOutFn;
}

export function getGlobalSignOutFunction() {
    return globalSignOutFunction;
}
