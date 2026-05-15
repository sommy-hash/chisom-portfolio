<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Dashboard' })

const { data: projects } = await useFetch('/api/projects')
const { data: reviews } = await useFetch('/api/reviews')
const { data: services } = await useFetch('/api/services')
const { data: faqs } = await useFetch('/api/faqs')
const { data: playground } = await useFetch('/api/playground')
const { data: siteConfig } = await useFetch('/api/site-config')
const toast = useToast()

const stats = computed(() => [
  { label: 'Projects', count: projects.value?.length ?? 0, to: '/admin/projects', icon: 'i-lucide-briefcase' },
  { label: 'Reviews', count: reviews.value?.length ?? 0, to: '/admin/reviews', icon: 'i-lucide-star' },
  { label: 'Services', count: services.value?.length ?? 0, to: '/admin/services', icon: 'i-lucide-pen-tool' },
  { label: 'FAQs', count: faqs.value?.length ?? 0, to: '/admin/faqs', icon: 'i-lucide-help-circle' },
  { label: 'Playground', count: playground.value?.length ?? 0, to: '/admin/playground', icon: 'i-lucide-sparkles' },
])

const available = computed(() => siteConfig.value?.availableForWork ?? false)

async function toggleAvailability() {
  try {
    await $fetch('/api/site-config', {
      method: 'PUT',
      body: { availableForWork: !available.value },
    })
    await refreshNuxtData()
    toast.add({ title: 'Availability updated', color: 'success' })
  } catch {
    toast.add({ title: 'Failed to update', color: 'error' })
  }
}

const quickLinks = [
  { label: 'Edit Hero Section', to: '/admin/hero', icon: 'i-lucide-type' },
  { label: 'Add New Project', to: '/admin/projects/new', icon: 'i-lucide-plus' },
  { label: 'Add New Review', to: '/admin/reviews/new', icon: 'i-lucide-plus' },
  { label: 'Edit About Page', to: '/admin/about', icon: 'i-lucide-user' },
  { label: 'Manage FAQs', to: '/admin/faqs', icon: 'i-lucide-help-circle' },
  { label: 'Edit Contact Links', to: '/admin/contact', icon: 'i-lucide-link' },
]
</script>

<template>
  <div class="space-y-8">
    <!-- Availability toggle -->
    <UCard>
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-semibold text-admin-ink font-mulish text-lg">Work Availability</h3>
          <p class="text-sm text-admin-muted font-mulish mt-0.5">
            Currently shown as
            <span :class="available ? 'text-green-600 font-semibold' : 'text-red-500 font-semibold'">
              {{ available ? 'Available to work' : 'Not available' }}
            </span>
            on the site.
          </p>
        </div>
        <USwitch
          :model-value="available"
          color="success"
          aria-label="Toggle work availability"
          @update:model-value="toggleAvailability"
        />
      </div>
    </UCard>

    <!-- Compact stats row -->
    <UCard>
      <div class="flex flex-wrap gap-x-8 gap-y-4 py-1">
        <NuxtLink
          v-for="stat in stats"
          :key="stat.label"
          :to="stat.to"
          class="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
        >
          <UIcon :name="stat.icon" class="size-4 text-admin-muted flex-none" />
          <span class="text-xl font-bold text-admin-ink font-mulish leading-none">{{ stat.count }}</span>
          <span class="text-sm text-admin-muted font-mulish">{{ stat.label }}</span>
        </NuxtLink>
      </div>
    </UCard>

    <!-- Quick links -->
    <div>
      <h2 class="font-mulish font-semibold text-admin-ink text-base mb-4">Quick Actions</h2>
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <NuxtLink
          v-for="link in quickLinks"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-admin-border hover:border-admin-ink hover:shadow-sm transition-all font-mulish text-sm font-semibold text-admin-ink"
        >
          <UIcon :name="link.icon" class="size-4 text-admin-muted" />
          {{ link.label }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
