<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Edit Review' })

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { upload, uploading } = useImageUpload()

const { data: review } = await useFetch(`/api/reviews/${route.params.id}`)
if (!review.value) throw createError({ statusCode: 404 })

const form = reactive({
  name: review.value.name,
  role: review.value.role,
  company: review.value.company,
  text: review.value.text,
  avatar: review.value.avatar,
  col: review.value.col as 'left' | 'right',
  order: review.value.order,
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
  saving.value = true
  try {
    await $fetch(`/api/reviews/${route.params.id}`, { method: 'PUT', body: form })
    toast.add({ title: 'Review updated', color: 'success' })
    router.push('/admin/reviews')
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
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
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">Edit Review</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Client Name" required>
            <UInput v-model="form.name" class="w-full" />
          </UFormField>
          <UFormField label="Role" required>
            <UInput v-model="form.role" class="w-full" />
          </UFormField>
        </div>

        <UFormField label="Company" required>
          <UInput v-model="form.company" class="w-full" />
        </UFormField>

        <UFormField label="Review Text (HTML allowed)" required>
          <UTextarea v-model="form.text" :rows="5" class="w-full" />
          <template #help>
            <span class="text-xs text-admin-muted">Supports HTML tags: &lt;b&gt;, &lt;span class="underline-dots"&gt;</span>
          </template>
        </UFormField>

        <UFormField label="Client Avatar">
          <div class="space-y-3">
            <div v-if="form.avatar" class="flex items-center gap-3">
              <img :src="form.avatar" :alt="`${form.name} avatar`" loading="lazy" decoding="async" class="size-16 rounded-full object-cover" />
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
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save Changes</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
