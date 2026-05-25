<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Playground' })

const toast = useToast()
const { upload, uploading } = useImageUpload()
const { data: images, refresh } = await useFetch('/api/playground')

const gridEl = ref<HTMLElement | null>(null)
useDragSort(gridEl, images, '/api/playground/reorder')

const addModal = ref(false)
const editTarget = ref<{ id: string; src: string; label: string; href: string; order: number } | null>(null)
const editModal = ref(false)
const deleteTarget = ref<{ id: string; label: string } | null>(null)
const deleteModal = ref(false)

const newImage = reactive({ src: '', label: '', href: '', order: 0 })
const saving = ref(false)

async function handleNewFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    newImage.src = await upload(file)
  } catch {
    // toast handled inside useImageUpload
  } finally {
    input.value = ''
  }
}

async function addImage() {
  if (!newImage.src || !newImage.label) {
    toast.add({ title: 'Image URL and label are required', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/playground', { method: 'POST', body: { ...newImage } })
    toast.add({ title: 'Image added', color: 'success' })
    Object.assign(newImage, { src: '', label: '', href: '', order: 0 })
    addModal.value = false
    await refresh()
  } catch {
    toast.add({ title: 'Failed to add image', color: 'error' })
  } finally {
    saving.value = false
  }
}

function openEdit(img: typeof images.value extends (infer T)[] | null ? T : never) {
  editTarget.value = { id: img!.id, src: img!.src, label: img!.label, href: img!.href ?? '', order: img!.order }
  editModal.value = true
}

async function saveEdit() {
  if (!editTarget.value) return
  saving.value = true
  try {
    await $fetch(`/api/playground/${editTarget.value.id}`, {
      method: 'PUT',
      body: {
        src: editTarget.value.src,
        label: editTarget.value.label,
        href: editTarget.value.href,
        order: editTarget.value.order,
      },
    })
    toast.add({ title: 'Image updated', color: 'success' })
    editModal.value = false
    await refresh()
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  } finally {
    saving.value = false
  }
}

async function handleEditFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !editTarget.value) return
  try {
    editTarget.value.src = await upload(file)
  } catch {
    // toast handled inside useImageUpload
  } finally {
    input.value = ''
  }
}

function confirmDelete(img: { id: string; label: string }) {
  deleteTarget.value = img
  deleteModal.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/playground/${deleteTarget.value.id}`, { method: 'DELETE' })
    toast.add({ title: 'Image deleted', color: 'success' })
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
        <h2 class="font-mulish font-bold text-admin-ink text-2xl">Playground Images</h2>
        <p class="text-sm text-admin-muted font-mulish">{{ images?.length ?? 0 }} images</p>
      </div>
      <UButton icon="i-lucide-plus" color="neutral" @click="addModal = true">Add Image</UButton>
    </div>

    <div v-if="images?.length">
      <div ref="gridEl" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="img in images"
          :key="img.id"
          class="bg-white rounded-xl overflow-hidden border border-admin-border group relative"
        >
          <!-- drag handle -->
          <div class="drag-handle absolute top-2 left-2 z-10 bg-black/40 rounded-md p-1 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
            <UIcon name="i-lucide-grip-vertical" class="size-3.5 text-white" />
          </div>
          <div class="relative aspect-[3/4] overflow-hidden">
            <img
              :src="img.src"
              :alt="img.label"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 group-focus-within:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
              <UButton
                icon="i-lucide-pencil"
                size="sm"
                color="neutral"
                variant="solid"
                :aria-label="`Edit ${img.label}`"
                @click="openEdit(img)"
              />
              <UButton
                icon="i-lucide-trash-2"
                size="sm"
                color="error"
                variant="solid"
                :aria-label="`Delete ${img.label}`"
                @click="confirmDelete(img)"
              />
            </div>
          </div>
          <div class="px-3 py-2">
            <p class="text-sm font-semibold text-admin-ink font-mulish truncate">{{ img.label }}</p>
          </div>
        </div>
      </div>

      <button
        class="mt-4 w-full bg-white rounded-xl border-2 border-dashed border-admin-border hover:border-admin-ink transition-colors flex items-center justify-center gap-2 py-6 text-admin-muted hover:text-admin-ink"
        @click="addModal = true"
      >
        <UIcon name="i-lucide-plus" class="size-5" />
        <span class="text-sm font-mulish font-semibold">Add Image</span>
      </button>
    </div>

    <!-- Empty state -->
    <UCard v-else>
      <div class="flex flex-col items-center gap-3 py-12 text-center">
        <UIcon name="i-lucide-image" class="size-10 text-admin-muted" />
        <p class="font-semibold text-admin-ink font-mulish">No images yet</p>
        <p class="text-sm text-admin-muted font-mulish">Add your first playground image to get started.</p>
        <UButton icon="i-lucide-plus" color="neutral" class="mt-2" @click="addModal = true">Add Image</UButton>
      </div>
    </UCard>

    <!-- Add modal -->
    <UModal v-model:open="addModal" title="Add Playground Image">
      <template #body>
        <div class="space-y-4">
          <UFormField label="Image">
            <div class="space-y-3">
              <div v-if="newImage.src" class="w-full h-40 rounded-xl overflow-hidden bg-admin-surface">
                <img :src="newImage.src" alt="Upload preview" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              </div>
              <div class="flex items-center gap-3">
                <label class="cursor-pointer">
                  <input type="file" accept="image/*" class="hidden" aria-label="Upload image file" @change="handleNewFile" />
                  <UButton as="span" variant="outline" color="neutral" icon="i-lucide-upload" :loading="uploading">Upload</UButton>
                </label>
                <UInput v-model="newImage.src" placeholder="Or paste URL" class="flex-1" />
              </div>
            </div>
          </UFormField>
          <UFormField label="Label" required>
            <UInput v-model="newImage.label" placeholder="Triply home screen" class="w-full" />
          </UFormField>
          <UFormField label="Link" hint="Optional. Where the image links to when clicked.">
            <UInput v-model="newImage.href" placeholder="https://dribbble.com/shots/…" class="w-full" />
          </UFormField>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton variant="ghost" color="neutral" @click="addModal = false">Cancel</UButton>
          <UButton color="neutral" :loading="saving" @click="addImage">Add Image</UButton>
        </div>
      </template>
    </UModal>

    <!-- Edit modal -->
    <UModal v-model:open="editModal" title="Edit Image">
      <template #body>
        <div v-if="editTarget" class="space-y-4">
          <UFormField label="Image">
            <div class="space-y-3">
              <div v-if="editTarget.src" class="w-full h-40 rounded-xl overflow-hidden bg-admin-surface">
                <img :src="editTarget.src" :alt="editTarget.label" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              </div>
              <div class="flex items-center gap-3">
                <label class="cursor-pointer">
                  <input type="file" accept="image/*" class="hidden" aria-label="Upload replacement image" @change="handleEditFile" />
                  <UButton as="span" variant="outline" color="neutral" icon="i-lucide-upload" :loading="uploading">Upload</UButton>
                </label>
                <UInput v-model="editTarget.src" placeholder="Or paste URL" class="flex-1" />
              </div>
            </div>
          </UFormField>
          <UFormField label="Label" required>
            <UInput v-model="editTarget.label" class="w-full" />
          </UFormField>
          <UFormField label="Link" hint="Optional. Where the image links to when clicked.">
            <UInput v-model="editTarget.href" placeholder="https://dribbble.com/shots/…" class="w-full" />
          </UFormField>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton variant="ghost" color="neutral" @click="editModal = false">Cancel</UButton>
          <UButton color="neutral" :loading="saving" @click="saveEdit">Save Changes</UButton>
        </div>
      </template>
    </UModal>

    <!-- Delete modal -->
    <UModal v-model:open="deleteModal" title="Delete Image">
      <template #body>
        <p class="font-mulish text-admin-ink">
          Delete <strong>{{ deleteTarget?.label }}</strong>? This cannot be undone.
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
