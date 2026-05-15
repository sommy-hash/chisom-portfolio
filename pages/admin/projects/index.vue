<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Projects' })

const toast = useToast()
const { data: projects, refresh } = await useFetch('/api/projects')

const listEl = ref<HTMLElement | null>(null)
useDragSort(listEl, projects, '/api/projects/reorder')

const deleteTarget = ref<{ id: string; name: string } | null>(null)
const deleteModal = ref(false)

function confirmDelete(project: { id: string; name: string }) {
  deleteTarget.value = project
  deleteModal.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/projects/${deleteTarget.value.id}`, { method: 'DELETE' })
    toast.add({ title: 'Project deleted', color: 'success' })
    await refresh()
  } catch {
    toast.add({ title: 'Delete failed', color: 'error' })
  } finally {
    deleteModal.value = false
    deleteTarget.value = null
  }
}

async function toggleFeatured(id: string, current: boolean) {
  try {
    await $fetch(`/api/projects/${id}`, { method: 'PUT', body: { featured: !current } })
    await refresh()
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="font-mulish font-bold text-admin-ink text-2xl">Projects</h2>
        <p class="text-sm text-admin-muted font-mulish">{{ projects?.length ?? 0 }} total</p>
      </div>
      <UButton to="/admin/projects/new" icon="i-lucide-plus" color="neutral">Add Project</UButton>
    </div>

    <UCard :ui="{ body: 'p-0' }">
      <div v-if="projects?.length" ref="listEl">
        <div
          v-for="project in projects"
          :key="project.id"
          class="flex items-center gap-3 px-4 py-3 border-b border-admin-border last:border-0 hover:bg-admin-surface/50 transition-colors"
        >
          <UIcon name="i-lucide-grip-vertical" class="drag-handle size-4 text-admin-muted/40 hover:text-admin-muted cursor-grab flex-none" />
          <img
            :src="cloudinaryThumb(project.image, 128, 96)"
            :alt="project.name"
            loading="lazy"
            decoding="async"
            class="w-14 h-10 object-cover rounded-lg flex-none"
          />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-admin-ink font-mulish truncate">{{ project.name }}</p>
            <div class="flex flex-wrap gap-1 mt-0.5">
              <UBadge v-for="tag in project.tags" :key="tag" variant="soft" color="neutral" size="xs">{{ tag }}</UBadge>
            </div>
          </div>
          <USwitch
            :model-value="project.featured"
            color="success"
            size="sm"
            :aria-label="`Toggle featured for ${project.name}`"
            class="flex-none"
            @update:model-value="toggleFeatured(project.id, project.featured)"
          />
          <div class="flex items-center gap-1 flex-none">
            <UButton
              :to="`/admin/projects/${project.id}`"
              icon="i-lucide-pencil"
              variant="ghost"
              color="neutral"
              size="sm"
              :aria-label="`Edit ${project.name}`"
            />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Delete ${project.name}`"
              @click="confirmDelete(project)"
            />
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-12 text-center px-4">
        <UIcon name="i-lucide-briefcase" class="size-10 text-admin-muted" />
        <p class="font-semibold text-admin-ink font-mulish">No projects yet</p>
        <p class="text-sm text-admin-muted font-mulish">Add your first project to display it on the site.</p>
        <UButton to="/admin/projects/new" icon="i-lucide-plus" color="neutral" class="mt-2">Add Project</UButton>
      </div>
    </UCard>

    <UModal v-model:open="deleteModal" title="Delete Project">
      <template #body>
        <p class="font-mulish text-admin-ink">
          Delete <strong>{{ deleteTarget?.name }}</strong>? This cannot be undone.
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
