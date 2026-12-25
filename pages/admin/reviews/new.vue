<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'New Review' })

const toast = useToast()
const router = useRouter()
const { upload, uploading } = useImageUpload()

const form = reactive({
  name: '',
  role: '',
  company: '',
  text: '',
  avatar: '',
  col: 'left' as 'left' | 'right',
  order: 0,
})

const saving = ref(false)

async function handleAvatarFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    form.avatar = await upload(file)
  } catch {
    // toast handled inside useImageUpload
  } finally {
    input.value = ''
  }
}

async function save() {
  if (!form.name || !form.text || !form.role || !form.company) {
    toast.add({ title: 'Please fill in all required fields', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/reviews', { method: 'POST', body: form })
    toast.add({ title: 'Review added', color: 'success' })
    router.push('/admin/reviews')
  } catch {
    toast.add({ title: 'Failed to add review', color: 'error' })
  } finally {
    saving.value = false
  }
}

const colOptions = [
  { label: 'Left Column', value: 'left' },
  { label: 'Right Column', value: 'right' },
]
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <div class="flex items-center gap-3">
      <UButton to="/admin/reviews" variant="ghost" icon="i-lucide-arrow-left" color="neutral" size="sm" aria-label="Back to reviews" />
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">New Review</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Client Name" required>
            <UInput v-model="form.name" placeholder="Artus G." class="w-full" />
          </UFormField>
          <UFormField label="Role" required>
            <UInput v-model="form.role" placeholder="Founder" class="w-full" />
          </UFormField>
        </div>

        <UFormField label="Company" required>
          <UInput v-model="form.company" placeholder="Lunar Solutions" class="w-full" />
        </UFormField>

        <UFormField label="Review Text (HTML allowed)" required>
          <UTextarea v-model="form.text" placeholder="Write review text here. Use <b>, <span class='underline-dots'>...</span> for styling." :rows="5" class="w-full" />
          <template #help>
            <span class="text-xs text-admin-muted">Supports HTML tags: &lt;b&gt;, &lt;span class="underline-dots"&gt;</span>
          </template>
        </UFormField>

        <UFormField label="Client Avatar">
          <div class="space-y-3">
            <div v-if="form.avatar" class="flex items-center gap-3">
              <img :src="form.avatar" :alt="`${form.name || 'Client'} avatar`" loading="lazy" decoding="async" class="size-16 rounded-full object-cover" />
              <UButton variant="ghost" color="neutral" size="sm" @click="form.avatar = ''">Remove</UButton>
            </div>
            <div class="flex items-center gap-3">
              <label class="cursor-pointer">
                <input type="file" accept="image/*" class="hidden" aria-label="Upload client avatar" @change="handleAvatarFile" />
                <UButton as="span" variant="outline" color="neutral" icon="i-lucide-upload" :loading="uploading">Upload</UButton>
              </label>
              <UInput v-model="form.avatar" placeholder="Or paste avatar URL" class="flex-1" />
            </div>
          </div>
        </UFormField>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Layout Column">
            <USelect v-model="form.col" :items="colOptions" class="w-full" />
          </UFormField>
          <UFormField label="Display Order">
            <UInput v-model.number="form.order" type="number" min="0" class="w-full" />
          </UFormField>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton to="/admin/reviews" variant="ghost" color="neutral">Cancel</UButton>
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save Review</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
