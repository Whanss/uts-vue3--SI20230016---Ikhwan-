<script setup>
import { ref, computed } from "vue";
import { useProductStore } from "@/stores/product";
import { useHistoryStore } from "@/stores/history";
import { useRouter } from "vue-router";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  AlertTriangle,
  Filter,
} from "lucide-vue-next";

// Komponen shadcn-vue
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import ConfirmDialog from "@/components/ConfirmDialog.vue";
import { useToastStore } from "@/stores/toast";

const productStore = useProductStore();
const historyStore = useHistoryStore();
const router = useRouter();
const toastStore = useToastStore();

// Filter & pencarian (reactive)
const searchQuery = ref("");
const selectedCategory = ref("");
const viewMode = ref("table"); // 'table' | 'grid'

// Computed: produk yang sudah difilter
const filteredProducts = computed(() => {
  let result = productStore.products;

  if (selectedCategory.value) {
    result = result.filter((p) => p.category === selectedCategory.value);
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(query));
  }

  return result;
});

// Stok masuk/keluar
const stockModal = ref({ show: false, product: null, type: "masuk" });
const stockQuantity = ref(1);

function openStockModal(product, type) {
  stockModal.value = { show: true, product, type };
  stockQuantity.value = 1;
}

function confirmStock() {
  const { product, type } = stockModal.value;
  const qty = stockQuantity.value;

  if (type === "masuk") {
    productStore.updateProduct(product.id, { stock: product.stock + qty });
  } else {
    if (qty > product.stock) {
      alert("Jumlah keluar melebihi stok!");
      return;
    }
    productStore.updateProduct(product.id, { stock: product.stock - qty });
  }

  historyStore.addHistory({
    productId: product.id,
    productName: product.name,
    type,
    quantity: qty,
  });

  toastStore.show(
    `${type === "masuk" ? "Stok masuk" : "Stok keluar"}: ${product.name} (${qty} unit)`,
    "success",
  );
  stockModal.value.show = false;
}

// Delete confirm dialog
const deleteDialog = ref({ show: false, product: null });

function deleteProduct(product) {
  deleteDialog.value = { show: true, product };
}

function confirmDelete() {
  if (deleteDialog.value.product) {
    const name = deleteDialog.value.product.name;
    productStore.deleteProduct(deleteDialog.value.product.id);
    toastStore.show(`Produk "${name}" berhasil dihapus`, "success");
  }
  deleteDialog.value = { show: false, product: null };
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-foreground">Daftar Produk</h1>
        <p class="text-sm text-muted-foreground mt-1">
          {{ filteredProducts.length }} dari
          {{ productStore.totalProducts }} produk
        </p>
      </div>
      <Button @click="router.push('/products/add')">
        <Plus class="w-4 h-4" />
        Tambah Produk
      </Button>
    </div>

    <!-- Filter Bar -->
    <div class="bg-card border border-border rounded-xl p-4 shadow-sm">
      <div class="flex flex-col gap-3">
        <div class="relative">
          <Search
            class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            v-model="searchQuery"
            type="text"
            placeholder="Cari produk..."
            class="pl-10"
          />
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <Filter class="w-4 h-4 text-muted-foreground" />
          <button
            @click="selectedCategory = ''"
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition"
            :class="
              selectedCategory === ''
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            "
          >
            Semua
          </button>
          <button
            v-for="cat in productStore.categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition"
            :class="
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-all group"
      >
        <!-- Top: Name + Category -->
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="font-semibold text-foreground">{{ product.name }}</h3>
            <Badge variant="secondary" class="mt-1.5">{{
              product.category
            }}</Badge>
          </div>
          <div
            class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Button
              variant="ghost"
              size="icon-sm"
              @click="router.push(`/products/edit/${product.id}`)"
              class="text-muted-foreground hover:text-blue-400"
            >
              <Pencil class="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              @click="deleteProduct(product)"
              class="text-muted-foreground hover:text-red-400"
            >
              <Trash2 class="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        <!-- Middle: Stats -->
        <div class="grid grid-cols-2 gap-3 mb-4">
          <div class="bg-muted/50 rounded-lg px-3 py-2">
            <p class="text-xs text-muted-foreground">Stok</p>
            <p
              class="text-lg font-bold"
              :class="
                product.stock < 10 ? 'text-orange-400' : 'text-foreground'
              "
            >
              {{ product.stock }}
              <AlertTriangle
                v-if="product.stock < 10"
                class="w-3 h-3 inline text-orange-400"
              />
            </p>
          </div>
          <div class="bg-muted/50 rounded-lg px-3 py-2">
            <p class="text-xs text-muted-foreground">Harga</p>
            <p class="text-lg font-bold text-foreground">
              {{ product.price.toLocaleString("id-ID") }}
            </p>
          </div>
        </div>

        <!-- Bottom: Actions -->
        <div class="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            class="flex-1 text-green-500 border-green-500/30 hover:bg-green-500/10"
            @click="openStockModal(product, 'masuk')"
          >
            <ArrowUpCircle class="w-3.5 h-3.5" />
            Masuk
          </Button>
          <Button
            variant="outline"
            size="sm"
            class="flex-1 text-red-500 border-red-500/30 hover:bg-red-500/10"
            @click="openStockModal(product, 'keluar')"
          >
            <ArrowDownCircle class="w-3.5 h-3.5" />
            Keluar
          </Button>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="filteredProducts.length === 0"
        class="col-span-full text-center py-16 text-muted-foreground"
      >
        <Package class="w-12 h-12 mx-auto mb-3 opacity-30" />
        <p class="font-medium">Tidak ada produk ditemukan</p>
        <p class="text-sm mt-1">Coba ubah filter atau tambah produk baru.</p>
      </div>
    </div>

    <!-- Modal Stok Masuk/Keluar -->
    <Teleport to="body">
      <div
        v-if="stockModal.show"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        @click.self="stockModal.show = false"
      >
        <div
          class="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
        >
          <div class="text-center mb-5">
            <div
              class="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
              :class="
                stockModal.type === 'masuk'
                  ? 'bg-green-500/15'
                  : 'bg-red-500/15'
              "
            >
              <ArrowUpCircle
                v-if="stockModal.type === 'masuk'"
                class="w-6 h-6 text-green-400"
              />
              <ArrowDownCircle v-else class="w-6 h-6 text-red-400" />
            </div>
            <h3 class="font-semibold text-lg text-foreground">
              {{ stockModal.type === "masuk" ? "Stok Masuk" : "Stok Keluar" }}
            </h3>
            <p class="text-sm text-muted-foreground">
              {{ stockModal.product?.name }}
            </p>
          </div>

          <div class="mb-5">
            <label class="text-sm font-medium block mb-1.5 text-foreground"
              >Jumlah</label
            >
            <div class="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon-sm"
                @click="stockQuantity > 1 && stockQuantity--"
              >
                −
              </Button>
              <Input
                v-model.number="stockQuantity"
                v-autofocus
                type="number"
                min="1"
                class="text-center"
              />
              <Button variant="outline" size="icon-sm" @click="stockQuantity++">
                +
              </Button>
            </div>
          </div>

          <div class="flex gap-2">
            <Button
              variant="outline"
              class="flex-1"
              @click="stockModal.show = false"
            >
              Batal
            </Button>
            <Button
              class="flex-1"
              :class="
                stockModal.type === 'masuk'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              "
              @click="confirmStock"
            >
              Konfirmasi
            </Button>
          </div>
        </div>
      </div>
    </Teleport>
    <!-- Confirm Delete Dialog -->
    <ConfirmDialog
      :show="deleteDialog.show"
      title="Hapus Produk"
      :message="`Yakin hapus '${deleteDialog.product?.name}'? Aksi ini tidak bisa dibatalkan.`"
      confirm-text="Ya, Hapus"
      cancel-text="Batal"
      @confirm="confirmDelete"
      @cancel="deleteDialog.show = false"
    />
  </div>
</template>
