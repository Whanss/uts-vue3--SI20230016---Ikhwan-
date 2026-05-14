import { defineStore } from "pinia";
import { ref } from "vue";

export const useToastStore = defineStore("toast", () => {
  const toasts = ref([]);
  let nextId = 0;

  function show(message, type = "success") {
    const id = nextId++;
    toasts.value.push({ id, message, type });

    // Auto remove after 3 seconds
    setTimeout(() => {
      remove(id);
    }, 3000);
  }

  function remove(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  return { toasts, show, remove };
});
