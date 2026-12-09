import { writable, derived } from "svelte/store";
import { browser } from "$app/environment";
import { translations, defaultLang, supportedLangs } from "./translations.js";

// Récupère la langue sauvegardée (uniquement côté navigateur)
function getInitialLang() {
    if (!browser) return defaultLang;
    const saved = localStorage.getItem("lang");
    return supportedLangs.includes(saved) ? saved : defaultLang;
}

export const lang = writable(getInitialLang());

// Persiste à chaque changement
if (browser) {
    lang.subscribe((value) => {
        localStorage.setItem("lang", value);
        document.documentElement.lang = value;
    });
}

// Fonction utilitaire pour basculer
export function toggleLang() {
    lang.update((current) => (current === "fr" ? "en" : "fr"));
}

// Store dérivé : objet de traductions courant
export const t = derived(lang, ($lang) => translations[$lang] ?? translations[defaultLang]);