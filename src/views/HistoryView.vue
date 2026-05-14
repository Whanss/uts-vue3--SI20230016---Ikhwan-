<script setup>
import { computed } from "vue";
import { useHistoryStore } from "@/stores/history";
import {
  ArrowUpCircle,
  ArrowDownCircle,
  TrendingUp,
  TrendingDown,
} from "lucide-vue-next";

const historyStore = useHistoryStore();

// Computed: format tanggal
const formattedHistories = computed(() => {
  return historyStore.sortedHistories.map((h) => ({
    ...h,
    formattedDate: new Date(h.date).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));
});
</script>

<template>
  <div class="space-y-6">
    <!-- Ringkasan -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-card border border-border rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm text-muted-foreground">Total Barang Masuk</span>
          <div
            class="w-8 h-8 bg-green-500/15 rounded-lg flex items-center justify-center"
          >
            <TrendingUp class="w-4 h-4 text-green-400" />
          </div>
        </div>
        <p class="text-3xl font-bold text-green-400">
          {{ historyStore.totalIn }}
        </p>
        <p class="text-xs text-muted-foreground mt-1">unit masuk</p>
      </div>
      <div class="bg-card border border-border rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm text-muted-foreground">Total Barang Keluar</span>
          <div
            class="w-8 h-8 bg-red-500/15 rounded-lg flex items-center justify-center"
          >
            <TrendingDown class="w-4 h-4 text-red-400" />
          </div>
        </div>
        <p class="text-3xl font-bold text-red-400">
          {{ historyStore.totalOut }}
        </p>
        <p class="text-xs text-muted-foreground mt-1">unit keluar</p>
      </div>
    </div>

    <!-- Tabel Riwayat -->
    <div
      class="bg-card border border-border rounded-xl overflow-hidden shadow-sm"
    >
      <div class="px-5 py-4 border-b border-border">
        <h3 class="font-semibold text-foreground">Log Transaksi</h3>
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-muted/50 border-b border-border">
            <th class="text-left px-5 py-3.5 font-medium text-muted-foreground">
              Tipe
            </th>
            <th class="text-left px-5 py-3.5 font-medium text-muted-foreground">
              Produk
            </th>
            <th
              class="text-right px-5 py-3.5 font-medium text-muted-foreground"
            >
              Jumlah
            </th>
            <th
              class="text-right px-5 py-3.5 font-medium text-muted-foreground"
            >
              Tanggal
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="h in formattedHistories"
            :key="h.id"
            class="border-b border-border last:border-0 hover:bg-accent/30 transition"
          >
            <td class="px-5 py-4">
              <span
                class="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                :class="
                  h.type === 'masuk'
                    ? 'bg-green-500/15 text-green-400'
                    : 'bg-red-500/15 text-red-400'
                "
              >
                <ArrowUpCircle v-if="h.type === 'masuk'" class="w-3 h-3" />
                <ArrowDownCircle v-else class="w-3 h-3" />
                {{ h.type === "masuk" ? "Masuk" : "Keluar" }}
              </span>
            </td>
            <td class="px-5 py-4 font-medium text-foreground">
              {{ h.productName }}
            </td>
            <td
              class="px-5 py-4 text-right font-semibold"
              :class="h.type === 'masuk' ? 'text-green-400' : 'text-red-400'"
            >
              {{ h.type === "masuk" ? "+" : "-" }}{{ h.quantity }} unit
            </td>
            <td class="px-5 py-4 text-right text-muted-foreground">
              {{ h.formattedDate }}
            </td>
          </tr>
          <tr v-if="formattedHistories.length === 0">
            <td
              colspan="4"
              class="px-5 py-12 text-center text-muted-foreground"
            >
              Belum ada riwayat transaksi.<br />
              <span class="text-xs"
                >Lakukan stok masuk/keluar di halaman Produk.</span
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
