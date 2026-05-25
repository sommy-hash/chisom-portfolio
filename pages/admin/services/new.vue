<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'New Service' })

const toast = useToast()
const router = useRouter()
const { upload, uploading } = useImageUpload()

const form = reactive({
  title: '',
  description: '',
  image: '/design.png',
  order: 0,
})

const saving = ref(false)

async function handleImageFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    form.image = await upload(file)
  } catch {
    // toast handled inside useImageUpload
  } finally {
    input.value = ''
  }
}

async function save() {
  if (!form.title || !form.description) {
    toast.add({ title: 'Title and description are required', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/services', { method: 'POST', body: form })
    toast.add({ title: 'Service created', color: 'success' })
    router.push('/admin/services')
  } catch {
    toast.add({ title: 'Failed to create service', color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <div class="flex items-center gap-3">
      <UButton to="/admin/services" variant="ghost" icon="i-lucide-arrow-left" color="neutral" size="sm" aria-label="Back to services" />
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">New Service</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Service Title" required>
          <UInput v-model="form.title" placeholder="Mobile & Web Apps" class="w-full" />
        </UFormField>

        <UFormField label="Description" required>
          <UTextarea v-model="form.description" :rows="3" class="w-full" />
        </UFormField>

        <UFormField label="Cover Image">
          <div class="space-y-3">
            <div v-if="form.image" class="w-full h-28 rounded-xl overflow-hidden bg-admin-surface">
              <img :src="form.image" :alt="`${form.title || 'Service'} cover preview`" loading="lazy" decoding="async" class="w-full h-full object-cover" />
            </div>
            <div class="flex items-center gap-3">
              <label class="cursor-pointer">
                <input type="file" accept="image/*" class="hidden" aria-label="Upload cover image" @change="handleImageFile" />
                <UButton as="span" variant="outline" color="neutral" icon="i-lucide-upload" :loading="uploading">Upload</UButton>
              </label>
              <UInput v-model="form.image" placeholder="Or paste image URL" class="flex-1" />
            </div>
          </div>
        </UFormField>

        <UFormField label="Display Order">
          <UInput v-model.number="form.order" type="number" min="0" class="w-full" />
        </UFormField>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton to="/admin/services" variant="ghost" color="neutral">Cancel</UButton>
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save Service</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
