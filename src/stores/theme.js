import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useThemeStore = defineStore("theme", () => {
  const mode = ref(localStorage.getItem("theme") || "system"); // 'light' | 'dark' | 'system'

  function applyTheme(value) {
    const root = document.documentElement;

    if (value === "dark") {
      root.classList.add("dark");
    } else if (value === "light") {
      root.classList.remove("dark");
    } else {
      // System: ikut preferensi OS
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }

  function setMode(newMode) {
    mode.value = newMode;
    localStorage.setItem("theme", newMode);
    applyTheme(newMode);
  }

  // Watch perubahan system theme
  function initTheme() {
    applyTheme(mode.value);

    // Listen perubahan theme OS (untuk mode system)
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => {
        if (mode.value === "system") {
          applyTheme("system");
        }
      });
  }

  return {
    mode,
    setMode,
    initTheme,
  };
});
