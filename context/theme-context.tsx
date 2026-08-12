"use client";

import React, {
    useEffect,
    createContext,
    useContext,
    useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

type ThemeContextProviderProps = {
    children: React.ReactNode;
};

type ThemeContextType = {
    theme: Theme;
    toggleTheme: () => void;
    isThemeReady: boolean;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

// The theme lives in localStorage and in the OS preference, both of which only
// exist in the browser. useSyncExternalStore lets us read them without making the
// server and the client disagree during hydration: React renders the server
// snapshot first, then re-renders with the real value once hydration finishes.
const listeners = new Set<() => void>();

function emitThemeChange() {
    for (const listener of listeners) {
        listener();
    }
}

function subscribe(onStoreChange: () => void) {
    listeners.add(onStoreChange);
    window.addEventListener("storage", onStoreChange);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", onStoreChange);

    return () => {
        listeners.delete(onStoreChange);
        window.removeEventListener("storage", onStoreChange);
        media.removeEventListener("change", onStoreChange);
    };
}

// Dark is the intended look of the site, so it is the default for anyone who has
// not chosen a theme yet. The OS preference is deliberately not consulted.
const DEFAULT_THEME: Theme = "dark";

function getThemeSnapshot(): Theme {
    const stored = window.localStorage.getItem("theme") as Theme | null;

    if (stored === "light" || stored === "dark") {
        return stored;
    }

    return DEFAULT_THEME;
}

export default function ThemeContextProvider({
    children,
}: ThemeContextProviderProps) {
    const theme = useSyncExternalStore(
        subscribe,
        getThemeSnapshot,
        () => DEFAULT_THEME
    );
    const isThemeReady = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );

    const toggleTheme = () => {
        window.localStorage.setItem("theme", theme === "light" ? "dark" : "light");
        emitThemeChange();
    };

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    return (
        <ThemeContext.Provider
        value={{
            theme,
            toggleTheme,
            isThemeReady,
        }}
        >
        {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (context === null) {
        throw new Error("useTheme must be used within a ThemeContextProvider");
    }

    return context;
}
