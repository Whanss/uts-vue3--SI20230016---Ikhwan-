<script setup>
import { computed } from "vue";

// Props: parent kirim data ke child
const props = defineProps({
  title: String,
  value: [String, Number],
  subtitle: String,
  color: {
    type: String,
    default: "blue",
  },
  icon: Object,
});

// Emit: child kirim event ke parent
const emit = defineEmits(["click"]);

// Computed: warna icon background
const iconBgClass = computed(() => {
  const map = {
    blue: "bg-blue-500/15",
    green: "bg-green-500/15",
    orange: "bg-orange-500/15",
    purple: "bg-purple-500/15",
    red: "bg-red-500/15",
  };
  return map[props.color] || map.blue;
});

// Computed: warna icon
const iconColorClass = computed(() => {
  const map = {
    blue: "text-blue-400",
    green: "text-green-400",
    orange: "text-orange-400",
    purple: "text-purple-400",
    red: "text-red-400",
  };
  return map[props.color] || map.blue;
});

// Computed: warna value
const valueColor = computed(() => {
  if (props.color === "orange") return "text-orange-400";
  if (props.color === "red") return "text-red-400";
  return "text-foreground";
});

// Computed: gradient border accent
const accentClass = computed(() => {
  const map = {
    blue: "from-blue-500",
    green: "from-green-500",
    orange: "from-orange-500",
    purple: "from-purple-500",
    red: "from-red-500",
  };
  return map[props.color] || map.blue;
});
</script>

<template>
  <div
    class="relative bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden group"
    @click="emit('click')"
  >
    <!-- Top accent line -->
    <div
      class="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      :class="accentClass"
    ></div>

    <!-- Content -->
    <div class="flex items-start justify-between mb-4">
      <span
        class="text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >{{ title }}</span
      >
      <div
        class="w-9 h-9 rounded-xl flex items-center justify-center"
        :class="iconBgClass"
      >
        <component :is="icon" class="w-4 h-4" :class="iconColorClass" />
      </div>
    </div>

    <p class="text-2xl font-bold tracking-tight" :class="valueColor">
      {{ value }}
    </p>
    <p class="text-xs text-muted-foreground mt-1.5">{{ subtitle }}</p>

    <!-- Subtle background glow -->
    <div
      class="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-5 group-hover:opacity-10 transition-opacity blur-xl"
      :class="iconBgClass"
    ></div>
  </div>
</template>
