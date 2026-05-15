<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Services' })

const toast = useToast()
const { data: services, refresh } = await useFetch('/api/services')

const listEl = ref<HTMLElement | null>(null)
useDragSort(listEl, services, '/api/services/reorder')

const deleteTarget = ref<{ id: string; title: string } | null>(null)
const deleteModal = ref(false)

function confirmDelete(service: { id: string; title: string }) {
  deleteTarget.value = service
  deleteModal.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/services/${deleteTarget.value.id}`, { method: 'DELETE' })
    toast.add({ title: 'Service deleted', color: 'success' })
    await refresh()
  } catch {
    toast.add({ title: 'Delete failed', color: 'error' })
  } finally {
    deleteModal.value = false
    deleteTarget.value = null
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="font-mulish font-bold text-admin-ink text-2xl">Services</h2>
        <p class="text-sm text-admin-muted font-mulish">{{ services?.length ?? 0 }} total</p>
      </div>
      <UButton to="/admin/services/new" icon="i-lucide-plus" color="neutral">Add Service</UButton>
    </div>

    <UCard :ui="{ body: 'p-0' }">
      <div v-if="services?.length" ref="listEl">
        <div
          v-for="service in services"
          :key="service.id"
          class="flex items-center gap-3 px-4 py-3 border-b border-admin-border last:border-0 hover:bg-admin-surface/50 transition-colors"
        >
          <UIcon name="i-lucide-grip-vertical" class="drag-handle size-4 text-admin-muted/40 hover:text-admin-muted cursor-grab flex-none" />
          <img
            :src="cloudinaryThumb(service.image, 128, 80)"
            :alt="service.title"
            loading="lazy"
            decoding="async"
            class="w-14 h-9 object-cover rounded-lg flex-none"
          />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-admin-ink font-mulish">{{ service.title }}</p>
            <p class="text-xs text-admin-muted truncate max-w-xs">{{ service.description }}</p>
          </div>
          <div class="flex items-center gap-1 flex-none">
            <UButton
              :to="`/admin/services/${service.id}`"
              icon="i-lucide-pencil"
              variant="ghost"
              color="neutral"
              size="sm"
              :aria-label="`Edit ${service.title}`"
            />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Delete ${service.title}`"
              @click="confirmDelete(service)"
            />
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-12 text-center px-4">
        <UIcon name="i-lucide-pen-tool" class="size-10 text-admin-muted" />
        <p class="font-semibold text-admin-ink font-mulish">No services yet</p>
        <p class="text-sm text-admin-muted font-mulish">Add services to showcase what you offer.</p>
        <UButton to="/admin/services/new" icon="i-lucide-plus" color="neutral" class="mt-2">Add Service</UButton>
      </div>
    </UCard>

    <UModal v-model:open="deleteModal" title="Delete Service">
      <template #body>
        <p class="font-mulish text-admin-ink">
          Delete <strong>{{ deleteTarget?.title }}</strong>? This cannot be undone.
        </p>
      </template>
      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton variant="ghost" color="neutral" @click="deleteModal = false">Cancel</UButton>
          <UButton color="error" @click="doDelete">Delete</UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>
