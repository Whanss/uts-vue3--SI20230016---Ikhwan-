<script setup>
import { useProductStore } from "@/stores/product";
import { useHistoryStore } from "@/stores/history";
import { watch } from "vue";
import { useRouter } from "vue-router";
import {
  Package,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  ArrowUpCircle,
  ArrowDownCircle,
  ArrowRight,
  Banknote,
} from "lucide-vue-next";
import StatCard from "@/components/StatCard.vue";
import { Button } from "@/components/ui/button";

const productStore = useProductStore();
const historyStore = useHistoryStore();
const router = useRouter();

// Watch: alert ketika ada produk stok menipis (< 10)
watch(
  () => productStore.lowStockProducts,
  (lowStock) => {
    if (lowStock.length > 0) {
      console.warn(`⚠️ ${lowStock.length} produk stok menipis!`);
    }
  },
  { immediate: true },
);

// Handler emit dari StatCard
function handleCardClick(type) {
  if (type === "products" || type === "lowstock") {
    router.push("/products");
  }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Welcome Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-foreground">Dashboard</h1>
        <p class="text-sm text-muted-foreground mt-1">
          Pantau stok dan aktivitas inventaris kamu.
        </p>
      </div>
    </div>

    <!-- Statistik Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Produk"
        :value="productStore.totalProducts"
        subtitle="jenis barang"
        color="blue"
        :icon="Package"
        @click="handleCardClick('products')"
      />
      <StatCard
        title="Total Stok"
        :value="productStore.totalStock"
        subtitle="unit tersedia"
        color="green"
        :icon="TrendingUp"
        @click="handleCardClick('products')"
      />
      <StatCard
        title="Stok Menipis"
        :value="productStore.lowStockProducts.length"
        subtitle="perlu restock"
        color="orange"
        :icon="AlertTriangle"
        @click="handleCardClick('lowstock')"
      />
      <StatCard
        title="Nilai Inventaris"
        :value="'Rp ' + productStore.totalValue.toLocaleString('id-ID')"
        subtitle="total aset"
        color="purple"
        :icon="DollarSign"
        @click="handleCardClick('products')"
      />
    </div>

    <!-- Two Column: Stok Menipis + Riwayat -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Stok Menipis -->
      <div
        class="bg-card border border-border rounded-xl overflow-hidden shadow-sm"
      >
        <div
          class="flex items-center justify-between px-5 py-4 border-b border-border"
        >
          <h3
            class="font-semibold text-foreground text-sm flex items-center gap-2"
          >
            <AlertTriangle class="w-4 h-4 text-orange-400" />
            Stok Menipis
          </h3>
          <Button
            variant="ghost"
            size="sm"
            @click="router.push('/products')"
            class="text-xs text-muted-foreground"
          >
            Lihat Semua
            <ArrowRight class="w-3 h-3" />
          </Button>
        </div>
        <div class="p-5">
          <div
            v-if="productStore.lowStockProducts.length === 0"
            class="text-sm text-muted-foreground text-center py-6"
          >
            Semua stok aman.
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="product in productStore.lowStockProducts"
              :key="product.id"
            >
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-sm text-foreground font-medium">{{
                  product.name
                }}</span>
                <span
                  class="text-xs font-mono font-semibold"
                  :class="
                    product.stock <= 3 ? 'text-red-400' : 'text-orange-400'
                  "
                >
                  {{ product.stock }} sisa
                </span>
              </div>
              <div class="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-700 ease-out"
                  :class="
                    product.stock <= 3
                      ? 'bg-gradient-to-r from-red-500 to-red-400'
                      : 'bg-gradient-to-r from-orange-500 to-orange-400'
                  "
                  :style="{ width: `${(product.stock / 10) * 100}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Riwayat Terakhir -->
      <div
        class="bg-card border border-border rounded-xl overflow-hidden shadow-sm"
      >
        <div
          class="flex items-center justify-between px-5 py-4 border-b border-border"
        >
          <h3 class="font-semibold text-foreground text-sm">
            Aktivitas Terakhir
          </h3>
          <Button
            variant="ghost"
            size="sm"
            @click="router.push('/history')"
            class="text-xs text-muted-foreground"
          >
            Lihat Semua
            <ArrowRight class="w-3 h-3" />
          </Button>
        </div>
        <div class="p-5">
          <div
            v-if="historyStore.sortedHistories.length === 0"
            class="text-sm text-muted-foreground text-center py-6"
          >
            Belum ada aktivitas.
          </div>
          <div v-else class="space-y-3">
            <div
              v-for="h in historyStore.sortedHistories.slice(0, 5)"
              :key="h.id"
              class="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-accent/50 transition"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center"
                  :class="
                    h.type === 'masuk' ? 'bg-green-500/15' : 'bg-red-500/15'
                  "
                >
                  <ArrowUpCircle
                    v-if="h.type === 'masuk'"
                    class="w-4 h-4 text-green-400"
                  />
                  <ArrowDownCircle v-else class="w-4 h-4 text-red-400" />
                </div>
                <div>
                  <p class="text-sm font-medium text-foreground">
                    {{ h.productName }}
                  </p>
                  <p class="text-xs text-muted-foreground">
                    {{ h.type === "masuk" ? "Masuk" : "Keluar" }}
                  </p>
                </div>
              </div>
              <span
                class="text-sm font-semibold"
                :class="h.type === 'masuk' ? 'text-green-400' : 'text-red-400'"
              >
                {{ h.type === "masuk" ? "+" : "-" }}{{ h.quantity }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
