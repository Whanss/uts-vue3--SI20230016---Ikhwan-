<script setup>
import { AlertTriangle } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

defineProps({
  show: Boolean,
  title: { type: String, default: "Konfirmasi" },
  message: { type: String, default: "Apakah kamu yakin?" },
  confirmText: { type: String, default: "Hapus" },
  cancelText: { type: String, default: "Batal" },
});

const emit = defineEmits(["confirm", "cancel"]);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      @click.self="emit('cancel')"
    >
      <div
        class="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
      >
        <div class="text-center mb-5">
          <div
            class="w-12 h-12 bg-red-500/15 rounded-full flex items-center justify-center mx-auto mb-3"
          >
            <AlertTriangle class="w-6 h-6 text-red-400" />
          </div>
          <h3 class="font-semibold text-lg text-foreground">{{ title }}</h3>
          <p class="text-sm text-muted-foreground mt-1">{{ message }}</p>
        </div>

        <div class="flex gap-2">
          <Button variant="outline" class="flex-1" @click="emit('cancel')">
            {{ cancelText }}
          </Button>
          <Button
            class="flex-1 bg-red-600 hover:bg-red-700 text-white"
            @click="emit('confirm')"
          >
            {{ confirmText }}
          </Button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
