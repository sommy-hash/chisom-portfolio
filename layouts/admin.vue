<script setup lang="ts">
const route = useRoute()
const { user, clear } = useUserSession()
const toast = useToast()
const sidebarOpen = ref(false)

watch(() => route.path, () => { sidebarOpen.value = false })

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  navigateTo('/admin/login')
  toast.add({ title: 'Logged out', color: 'success' })
}

const navLinks = [
  { label: 'Dashboard', to: '/admin', icon: 'i-lucide-layout-dashboard', exact: true },
  { label: 'Hero', to: '/admin/hero', icon: 'i-lucide-type' },
  { label: 'Projects', to: '/admin/projects', icon: 'i-lucide-briefcase' },
  { label: 'Playground', to: '/admin/playground', icon: 'i-lucide-sparkles' },
  { label: 'Reviews', to: '/admin/reviews', icon: 'i-lucide-star' },
  { label: 'Services', to: '/admin/services', icon: 'i-lucide-pen-tool' },
  { label: 'FAQs', to: '/admin/faqs', icon: 'i-lucide-help-circle' },
  { label: 'About', to: '/admin/about', icon: 'i-lucide-user' },
  { label: 'Contact', to: '/admin/contact', icon: 'i-lucide-link' },
  { label: 'Settings', to: '/admin/settings', icon: 'i-lucide-settings' },
]

function isActive(link: { to: string; exact?: boolean }) {
  if (link.exact) return route.path === link.to
  return route.path.startsWith(link.to)
}
</script>

<template>
  <div class="min-h-screen bg-admin-surface">
    <!-- Mobile backdrop -->
    <Transition name="fade-backdrop">
      <div
        v-if="sidebarOpen"
        class="md:hidden fixed inset-0 z-30 bg-black/40"
        aria-hidden="true"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- Sidebar -->
    <aside
      class="w-64 bg-white border-r border-admin-border flex flex-col fixed inset-y-0 left-0 z-40 transition-transform duration-200"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'"
      aria-label="Admin navigation"
    >
      <div class="px-6 py-5 border-b border-admin-border flex items-center justify-between">
        <NuxtLink to="/" class="font-afacad font-bold text-admin-ink text-xl">
          chisomce.com
        </NuxtLink>
        <button
          class="md:hidden p-1 rounded text-admin-dim hover:text-admin-ink transition-colors"
          aria-label="Close navigation"
          @click="sidebarOpen = false"
        >
          <UIcon name="i-lucide-x" class="size-4" />
        </button>
      </div>
      <p class="px-6 pt-1.5 pb-2.5 text-xs text-admin-muted font-mulish border-b border-admin-border">Admin Panel</p>

      <nav class="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          :aria-current="isActive(link) ? 'page' : undefined"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-mulish font-semibold transition-colors"
          :class="isActive(link)
            ? 'bg-admin-ink text-white'
            : 'text-admin-dim hover:bg-admin-surface hover:text-admin-ink'"
        >
          <UIcon :name="link.icon" class="size-4 flex-none" />
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="px-4 py-4 border-t border-admin-border">
        <div class="flex items-center gap-3 mb-3">
          <div
            class="size-8 rounded-full bg-admin-ink flex items-center justify-center text-white text-xs font-bold flex-none"
            aria-hidden="true"
          >
            {{ user?.name?.charAt(0) }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-admin-ink font-mulish truncate">{{ user?.name }}</p>
            <p class="text-xs text-admin-muted font-mulish truncate">{{ user?.email }}</p>
          </div>
        </div>
        <UButton
          variant="ghost"
          color="neutral"
          size="sm"
          icon="i-lucide-log-out"
          block
          class="justify-start text-admin-muted hover:text-admin-ink"
          @click="logout"
        >
          Sign out
        </UButton>
      </div>
    </aside>

    <!-- Main content area -->
    <div class="md:ml-64 flex flex-col min-h-screen">
      <header class="sticky top-0 z-20 bg-white border-b border-admin-border px-4 md:px-8 h-14 flex items-center gap-3">
        <button
          class="md:hidden p-1.5 rounded-lg text-admin-dim hover:bg-admin-surface hover:text-admin-ink transition-colors"
          aria-label="Open navigation"
          @click="sidebarOpen = true"
        >
          <UIcon name="i-lucide-menu" class="size-5" />
        </button>
        <h1 class="font-mulish font-semibold text-admin-ink text-base capitalize">
          {{ route.meta.title || route.path.split('/').pop()?.replace(/-/g, ' ') || 'Admin' }}
        </h1>
        <div class="ml-auto flex items-center gap-3">
          <NuxtLink
            to="/"
            target="_blank"
            class="text-sm font-mulish text-admin-muted hover:text-admin-ink flex items-center gap-1.5 transition-colors"
          >
            <UIcon name="i-lucide-external-link" class="size-3.5" />
            View site
          </NuxtLink>
        </div>
      </header>

      <main class="flex-1 px-4 py-6 md:px-8 md:py-8">
        <slot />
      </main>
    </div>

    <UToaster />
  </div>
</template>

<style scoped>
.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.15s ease;
}
.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}
</style>
