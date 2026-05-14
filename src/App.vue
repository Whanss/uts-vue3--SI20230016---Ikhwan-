<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { LayoutDashboard, Package, History, Github, Sun, Moon, Monitor } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'
import ToastContainer from '@/components/ToastContainer.vue'

const route = useRoute()
const themeStore = useThemeStore()

const navItems = [
  { to: '/', name: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', name: 'product', label: 'Produk', icon: Package },
  { to: '/history', name: 'history', label: 'Riwayat', icon: History },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Top Navbar -->
    <header class="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo + Nav -->
        <div class="flex items-center gap-8">
          <!-- Logo -->
          <RouterLink to="/" class="flex items-center gap-2.5">
            <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 10L12 4l9 6" />
                <path d="M4 10v10h16V10" />
                <rect x="7" y="14" width="4" height="4" rx="0.5" fill="currentColor" opacity="0.4" />
                <rect x="13" y="14" width="4" height="4" rx="0.5" fill="currentColor" opacity="0.4" />
                <rect x="10" y="10" width="4" height="4" rx="0.5" fill="currentColor" opacity="0.7" />
              </svg>
            </div>
            <span class="font-bold text-foreground">Si-Inventaris</span>
          </RouterLink>

          <!-- Navigation Tabs -->
          <nav class="flex items-center gap-1">
            <RouterLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              :class="
                route.name?.startsWith(item.name)
                  ? 'border border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              "
            >
              <component :is="item.icon" class="w-4 h-4" />
              {{ item.label }}
            </RouterLink>
          </nav>
        </div>

        <!-- Right side: Theme + GitHub -->
        <div class="flex items-center gap-3">
          <!-- Theme Switcher -->
          <div class="flex items-center gap-0.5 bg-muted p-1 rounded-lg">
            <button
              @click="themeStore.setMode('light')"
              class="p-1.5 rounded-md transition"
              :class="themeStore.mode === 'light' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'"
              title="Light"
            >
              <Sun class="w-3.5 h-3.5" />
            </button>
            <button
              @click="themeStore.setMode('dark')"
              class="p-1.5 rounded-md transition"
              :class="themeStore.mode === 'dark' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'"
              title="Dark"
            >
              <Moon class="w-3.5 h-3.5" />
            </button>
            <button
              @click="themeStore.setMode('system')"
              class="p-1.5 rounded-md transition"
              :class="themeStore.mode === 'system' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'"
              title="System"
            >
              <Monitor class="w-3.5 h-3.5" />
            </button>
          </div>

          <!-- GitHub -->
          <a
            href="https://github.com/Whanss"
            target="_blank"
            rel="noopener"
            class="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition"
          >
            <Github class="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>

    <!-- Page Content -->
    <main class="max-w-7xl mx-auto px-6 py-8">
      <RouterView />
    </main>

    <!-- Toast Notifications -->
    <ToastContainer />
  </div>
</template>
