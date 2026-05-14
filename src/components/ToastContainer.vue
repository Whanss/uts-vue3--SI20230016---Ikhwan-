<script setup>
import { useToastStore } from "@/stores/toast";
import { CheckCircle, XCircle, AlertTriangle, X } from "lucide-vue-next";

const toastStore = useToastStore();
</script>

<template>
  <Teleport to="body">
    <div class="fixed top-20 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          class="flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg backdrop-blur-sm"
          :class="{
            'bg-card border-green-500/30': toast.type === 'success',
            'bg-card border-red-500/30': toast.type === 'error',
            'bg-card border-orange-500/30': toast.type === 'warning',
          }"
        >
          <CheckCircle
            v-if="toast.type === 'success'"
            class="w-4 h-4 text-green-500 shrink-0"
          />
          <XCircle
            v-else-if="toast.type === 'error'"
            class="w-4 h-4 text-red-500 shrink-0"
          />
          <AlertTriangle v-else class="w-4 h-4 text-orange-500 shrink-0" />

          <span class="text-sm text-foreground flex-1">{{
            toast.message
          }}</span>

          <button
            @click="toastStore.remove(toast.id)"
            class="text-muted-foreground hover:text-foreground shrink-0"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-enter-active {
  transition: all 0.3s ease-out;
}
.toast-leave-active {
  transition: all 0.2s ease-in;
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
