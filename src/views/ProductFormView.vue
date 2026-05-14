<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProductStore } from "@/stores/product";
import { useToastStore } from "@/stores/toast";
import { ArrowLeft, Package } from "lucide-vue-next";

// Komponen shadcn-vue
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const route = useRoute();
const router = useRouter();
const productStore = useProductStore();

// Cek apakah mode edit
const isEdit = computed(() => route.name === "product-edit");
const productId = computed(() => Number(route.params.id));

// Form state
const form = ref({
  name: "",
  category: "",
  stock: 0,
  price: 0,
});

// Validasi error
const errors = ref({});

// Load data produk jika mode edit (lifecycle hook: onMounted)
onMounted(() => {
  if (isEdit.value) {
    const product = productStore.getProductById(productId.value);
    if (product) {
      form.value = { ...product };
    } else {
      router.push("/products");
    }
  }
});

function validate() {
  const e = {};

  if (!form.value.name.trim()) {
    e.name = "Nama produk wajib diisi";
  }
  if (!form.value.category.trim()) {
    e.category = "Kategori wajib diisi";
  }
  if (form.value.stock < 0) {
    e.stock = "Stok tidak boleh negatif";
  }
  if (form.value.price <= 0) {
    e.price = "Harga harus lebih dari 0";
  }

  errors.value = e;
  return Object.keys(e).length === 0;
}

function handleSubmit() {
  if (!validate()) return;

  const toastStore = useToastStore();

  if (isEdit.value) {
    productStore.updateProduct(productId.value, {
      name: form.value.name,
      category: form.value.category,
      stock: form.value.stock,
      price: form.value.price,
    });
    toastStore.show(
      `Produk "${form.value.name}" berhasil diperbarui`,
      "success",
    );
  } else {
    productStore.addProduct({
      name: form.value.name,
      category: form.value.category,
      stock: form.value.stock,
      price: form.value.price,
    });
    toastStore.show(
      `Produk "${form.value.name}" berhasil ditambahkan`,
      "success",
    );
  }

  router.push("/products");
}
</script>

<template>
  <div class="max-w-xl mx-auto">
    <!-- Back button -->
    <Button
      variant="ghost"
      size="sm"
      @click="router.push('/products')"
      class="mb-6 text-muted-foreground"
    >
      <ArrowLeft class="w-4 h-4" />
      Kembali
    </Button>

    <!-- Form Card -->
    <Card class="shadow-sm">
      <CardHeader class="text-center pb-2">
        <div
          class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3"
        >
          <Package class="w-6 h-6 text-primary" />
        </div>
        <CardTitle>{{
          isEdit ? "Edit Produk" : "Tambah Produk Baru"
        }}</CardTitle>
        <CardDescription>
          {{
            isEdit
              ? "Perbarui informasi produk."
              : "Isi detail produk yang ingin ditambahkan."
          }}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Nama Produk -->
          <div>
            <label class="text-sm font-medium block mb-1.5 text-foreground"
              >Nama Produk</label
            >
            <Input
              v-model="form.name"
              v-autofocus
              type="text"
              placeholder="Contoh: Beras 5kg"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1.5">
              {{ errors.name }}
            </p>
          </div>

          <!-- Kategori -->
          <div>
            <label class="text-sm font-medium block mb-1.5 text-foreground"
              >Kategori</label
            >
            <Input
              v-model="form.category"
              type="text"
              list="category-list"
              placeholder="Contoh: Sembako"
            />
            <datalist id="category-list">
              <option
                v-for="cat in productStore.categories"
                :key="cat"
                :value="cat"
              />
            </datalist>
            <p v-if="errors.category" class="text-red-500 text-xs mt-1.5">
              {{ errors.category }}
            </p>
          </div>

          <!-- Stok & Harga -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="text-sm font-medium block mb-1.5 text-foreground"
                >Stok Awal</label
              >
              <Input v-model.number="form.stock" type="number" min="0" />
              <p v-if="errors.stock" class="text-red-500 text-xs mt-1.5">
                {{ errors.stock }}
              </p>
            </div>
            <div>
              <label class="text-sm font-medium block mb-1.5 text-foreground"
                >Harga (Rp)</label
              >
              <Input v-model.number="form.price" type="number" min="0" />
              <p v-if="errors.price" class="text-red-500 text-xs mt-1.5">
                {{ errors.price }}
              </p>
            </div>
          </div>

          <!-- Tombol -->
          <div class="flex gap-3 pt-3">
            <Button type="submit" class="flex-1">
              {{ isEdit ? "Simpan Perubahan" : "Tambah Produk" }}
            </Button>
            <Button
              type="button"
              variant="outline"
              @click="router.push('/products')"
            >
              Batal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
