<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Contact Links' })

const toast = useToast()
const { upload: uploadDoc, uploading: uploadingDoc } = useDocumentUpload()
const { data: links, refresh } = await useFetch('/api/contact')

const DOC_ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

async function handleDocUpload(
  e: Event,
  target: { href: string; value: string; download: boolean; label: string },
) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  try {
    const { url, filename } = await uploadDoc(file)
    target.href = url
    target.download = true
    if (!target.value) target.value = filename
    toast.add({ title: 'Document uploaded', color: 'success' })
  } catch (err) {
    const msg = err instanceof Error && err.message ? err.message : 'Upload failed'
    toast.add({ title: msg, color: 'error' })
  } finally {
    ;(e.target as HTMLInputElement).value = ''
  }
}

const listEl = ref<HTMLElement | null>(null)
useDragSort(listEl, links, '/api/contact/reorder')

const addModal = ref(false)
const editTarget = ref<{ id: string; label: string; value: string; href: string; external: boolean; download: boolean; iconName: string; order: number } | null>(null)
const editModal = ref(false)
const deleteTarget = ref<{ id: string; label: string } | null>(null)
const deleteModal = ref(false)
const saving = ref(false)

const newLink = reactive({
  label: '',
  value: '',
  href: '',
  external: false,
  download: false,
  iconName: 'sms',
  order: 0,
})

const iconItems = [
  { label: 'SMS/Email', value: 'sms' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Twitter/X', value: 'x' },
  { label: 'Behance', value: 'behance' },
  { label: 'Document', value: 'document' },
]

async function addLink() {
  if (!newLink.label || !newLink.href) {
    toast.add({ title: 'Label and URL are required', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...newLink } })
    Object.assign(newLink, { label: '', value: '', href: '', external: false, download: false, iconName: 'sms', order: 0 })
    addModal.value = false
    await refresh()
    toast.add({ title: 'Contact link added', color: 'success' })
  } catch {
    toast.add({ title: 'Failed to add link', color: 'error' })
  } finally {
    saving.value = false
  }
}

function openEdit(link: NonNullable<typeof links.value>[number]) {
  editTarget.value = { ...link }
  editModal.value = true
}

async function saveEdit() {
  if (!editTarget.value) return
  saving.value = true
  try {
    const { id, ...data } = editTarget.value
    await $fetch(`/api/contact/${id}`, { method: 'PUT', body: data })
    editModal.value = false
    await refresh()
    toast.add({ title: 'Link updated', color: 'success' })
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  } finally {
    saving.value = false
  }
}

function confirmDelete(link: { id: string; label: string }) {
  deleteTarget.value = link
  deleteModal.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/contact/${deleteTarget.value.id}`, { method: 'DELETE' })
    deleteModal.value = false
    await refresh()
    toast.add({ title: 'Link deleted', color: 'success' })
  } catch {
    toast.add({ title: 'Delete failed', color: 'error' })
  } finally {
    deleteTarget.value = null
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">Contact Links</h2>
      <UButton icon="i-lucide-plus" color="neutral" @click="addModal = true">Add Link</UButton>
    </div>

    <UCard :ui="{ body: 'p-0' }">
      <div v-if="links?.length" ref="listEl">
        <div
          v-for="link in links"
          :key="link.id"
          class="flex items-center gap-3 px-4 py-3 border-b border-admin-border last:border-0 hover:bg-admin-surface/50 transition-colors"
        >
          <UIcon name="i-lucide-grip-vertical" class="drag-handle size-4 text-admin-muted/40 hover:text-admin-muted cursor-grab flex-none" />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-admin-ink font-mulish">{{ link.label }}</p>
            <p class="text-xs text-admin-muted truncate">{{ link.value || link.href }}</p>
          </div>
          <UBadge variant="soft" color="neutral" size="xs" class="flex-none">{{ link.iconName }}</UBadge>
          <div class="flex items-center gap-1 flex-none">
            <UButton
              icon="i-lucide-pencil"
              variant="ghost"
              color="neutral"
              size="sm"
              :aria-label="`Edit ${link.label}`"
              @click="openEdit(link)"
            />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Delete ${link.label}`"
              @click="confirmDelete(link)"
            />
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-12 text-center px-4">
        <UIcon name="i-lucide-link" class="size-10 text-admin-muted" />
        <p class="font-semibold text-admin-ink font-mulish">No contact links yet</p>
        <p class="text-sm text-admin-muted font-mulish">Add your first link to display on the contact section.</p>
        <UButton icon="i-lucide-plus" color="neutral" class="mt-2" @click="addModal = true">Add Link</UButton>
      </div>
    </UCard>

    <!-- Add modal -->
    <UModal v-model:open="addModal" title="Add Contact Link">
      <template #body>
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <UFormField label="Label" required>
              <UInput v-model="newLink.label" placeholder="Email" class="w-full" />
            </UFormField>
            <UFormField label="Icon">
              <USelect v-model="newLink.iconName" :items="iconItems" class="w-full" />
            </UFormField>
          </div>
          <UFormField label="Display Value">
            <UInput v-model="newLink.value" placeholder="sommyeke@gmail.com" class="w-full" />
          </UFormField>
          <UFormField label="URL / href" required hint="Paste a URL or upload a resume (PDF/DOC).">
            <div class="space-y-2">
              <UInput v-model="newLink.href" placeholder="mailto:... or https://..." class="w-full" />
              <div class="flex items-center gap-2">
                <label class="cursor-pointer">
                  <input
                    type="file"
                    :accept="DOC_ACCEPT"
                    class="hidden"
                    aria-label="Upload resume document"
                    @change="(e) => handleDocUpload(e, newLink)"
                  />
                  <UButton
                    as="span"
                    variant="outline"
                    color="neutral"
                    icon="i-lucide-file-up"
                    size="sm"
                    :loading="uploadingDoc"
                  >
                    Upload PDF / DOC
                  </UButton>
                </label>
                <span class="text-xs text-admin-muted font-mulish">PDF, DOC, DOCX up to 15 MB</span>
              </div>
            </div>
          </UFormField>
          <div class="flex gap-6">
            <label class="flex items-center gap-2 cursor-pointer">
              <UCheckbox v-model="newLink.external" />
              <span class="text-sm font-mulish">Opens in new tab</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <UCheckbox v-model="newLink.download" />
              <span class="text-sm font-mulish">Is a download</span>
            </label>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton variant="ghost" color="neutral" @click="addModal = false">Cancel</UButton>
          <UButton color="neutral" :loading="saving" @click="addLink">Add Link</UButton>
        </div>
      </template>
    </UModal>

    <!-- Edit modal -->
    <UModal v-model:open="editModal" title="Edit Contact Link">
      <template #body>
        <div v-if="editTarget" class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <UFormField label="Label" required>
              <UInput v-model="editTarget.label" class="w-full" />
            </UFormField>
            <UFormField label="Icon">
              <USelect v-model="editTarget.iconName" :items="iconItems" class="w-full" />
            </UFormField>
          </div>
          <UFormField label="Display Value">
            <UInput v-model="editTarget.value" class="w-full" />
          </UFormField>
          <UFormField label="URL / href" required hint="Paste a URL or upload a resume (PDF/DOC).">
            <div class="space-y-2">
              <UInput v-model="editTarget.href" class="w-full" />
              <div class="flex items-center gap-2">
                <label class="cursor-pointer">
                  <input
                    type="file"
                    :accept="DOC_ACCEPT"
                    class="hidden"
                    aria-label="Upload replacement document"
                    @change="(e) => editTarget && handleDocUpload(e, editTarget)"
                  />
                  <UButton
                    as="span"
                    variant="outline"
                    color="neutral"
                    icon="i-lucide-file-up"
                    size="sm"
                    :loading="uploadingDoc"
                  >
                    Upload PDF / DOC
                  </UButton>
                </label>
                <span class="text-xs text-admin-muted font-mulish">PDF, DOC, DOCX up to 15 MB</span>
              </div>
            </div>
          </UFormField>
          <div class="flex gap-6">
            <label class="flex items-center gap-2 cursor-pointer">
              <UCheckbox v-model="editTarget.external" />
              <span class="text-sm font-mulish">Opens in new tab</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <UCheckbox v-model="editTarget.download" />
              <span class="text-sm font-mulish">Is a download</span>
            </label>
          </div>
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
    <UModal v-model:open="deleteModal" title="Delete Link">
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
