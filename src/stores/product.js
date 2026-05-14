import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductStore = defineStore("product", () => {
  const products = ref([
    { id: 1, name: "Beras 5kg", category: "Sembako", stock: 25, price: 65000 },
    {
      id: 2,
      name: "Minyak Goreng 1L",
      category: "Sembako",
      stock: 8,
      price: 18000,
    },
    {
      id: 3,
      name: "Sabun Cuci",
      category: "Kebersihan",
      stock: 3,
      price: 12000,
    },
    { id: 4, name: "Kopi Sachet", category: "Minuman", stock: 50, price: 2000 },
    {
      id: 5,
      name: "Gula Pasir 1kg",
      category: "Sembako",
      stock: 12,
      price: 14000,
    },
  ]);

  const nextId = ref(6);

  // Computed: daftar kategori unik
  const categories = computed(() => {
    const cats = products.value.map((p) => p.category);
    return [...new Set(cats)];
  });

  // Computed: total produk
  const totalProducts = computed(() => products.value.length);

  // Computed: total stok keseluruhan
  const totalStock = computed(() =>
    products.value.reduce((sum, p) => sum + p.stock, 0),
  );

  // Computed: produk dengan stok menipis (< 10)
  const lowStockProducts = computed(() =>
    products.value.filter((p) => p.stock < 10),
  );

  // Computed: total nilai inventaris
  const totalValue = computed(() =>
    products.value.reduce((sum, p) => sum + p.stock * p.price, 0),
  );

  function addProduct(product) {
    products.value.push({ ...product, id: nextId.value++ });
  }

  function updateProduct(id, updatedData) {
    const index = products.value.findIndex((p) => p.id === id);
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedData };
    }
  }

  function deleteProduct(id) {
    products.value = products.value.filter((p) => p.id !== id);
  }

  function getProductById(id) {
    return products.value.find((p) => p.id === id);
  }

  return {
    products,
    categories,
    totalProducts,
    totalStock,
    lowStockProducts,
    totalValue,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
  };
});
