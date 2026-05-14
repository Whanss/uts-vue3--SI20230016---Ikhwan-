import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useHistoryStore = defineStore("history", () => {
  const histories = ref([]);

  // Computed: riwayat diurutkan dari terbaru
  const sortedHistories = computed(() => {
    return [...histories.value].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );
  });

  // Computed: total barang masuk
  const totalIn = computed(() => {
    return histories.value
      .filter((h) => h.type === "masuk")
      .reduce((sum, h) => sum + h.quantity, 0);
  });

  // Computed: total barang keluar
  const totalOut = computed(() => {
    return histories.value
      .filter((h) => h.type === "keluar")
      .reduce((sum, h) => sum + h.quantity, 0);
  });

  function addHistory(entry) {
    histories.value.push({
      id: Date.now(),
      date: new Date().toISOString(),
      ...entry,
    });
  }

  return {
    histories,
    sortedHistories,
    totalIn,
    totalOut,
    addHistory,
  };
});
