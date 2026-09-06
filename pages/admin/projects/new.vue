<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'New Project' })

const toast = useToast()
const router = useRouter()
const { upload, uploading } = useImageUpload()

const form = reactive({
  name: '',
  description: '',
  href: '#',
  tags: [] as string[],
  categories: [] as string[],
  image: '',
  order: 0,
  featured: true,
})

const tagInput = ref('')
const categoryInput = ref('')
const saving = ref(false)

function addTag() {
  const val = tagInput.value.trim()
  if (val && !form.tags.includes(val)) form.tags.push(val)
  tagInput.value = ''
}

function removeTag(tag: string) {
  form.tags = form.tags.filter((t) => t !== tag)
}

function addCategory() {
  const val = categoryInput.value.trim()
  if (val && !form.categories.includes(val)) form.categories.push(val)
  categoryInput.value = ''
}

function removeCategory(cat: string) {
  form.categories = form.categories.filter((c) => c !== cat)
}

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
  if (!form.name || !form.description || !form.image) {
    toast.add({ title: 'Name, description, and image are required', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/projects', { method: 'POST', body: form })
    toast.add({ title: 'Project created', color: 'success' })
    router.push('/admin/projects')
  } catch (e) {
    // Surface what actually went wrong. This used to be a bare `catch` that
    // showed "Failed to create project" no matter the cause, which made a
    // simple validation error (a URL typed without https://) impossible to
    // diagnose from the UI.
    toast.add({
      title: 'Failed to create project',
      description: adminErrorMessage(e),
      color: 'error',
      duration: 8000,
    })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <div class="flex items-center gap-3">
      <UButton to="/admin/projects" variant="ghost" icon="i-lucide-arrow-left" color="neutral" size="sm" aria-label="Back to projects" />
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">New Project</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Project Name" required>
          <UInput v-model="form.name" placeholder="Konectgate" class="w-full" />
        </UFormField>

        <UFormField label="Description" required>
          <UTextarea v-model="form.description" placeholder="Brief description of the project..." :rows="4" class="w-full" />
        </UFormField>

        <UFormField label="Project URL">
          <UInput v-model="form.href" placeholder="https://..." class="w-full" />
        </UFormField>

        <UFormField label="Cover Image" required>
          <div class="space-y-3">
            <div v-if="form.image" class="relative w-full h-40 rounded-xl overflow-hidden bg-admin-surface">
              <img :src="form.image" :alt="`${form.name || 'Project'} cover preview`" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              <UButton
                icon="i-lucide-x"
                size="xs"
                color="neutral"
                aria-label="Remove image"
                class="absolute top-2 right-2"
                @click="form.image = ''"
              />
            </div>
            <div class="flex items-center gap-3">
              <label class="cursor-pointer">
                <input type="file" accept="image/*" class="hidden" aria-label="Upload cover image" @change="handleImageFile" />
                <UButton as="span" variant="outline" color="neutral" icon="i-lucide-upload" :loading="uploading">
                  Upload Image
                </UButton>
              </label>
              <UInput v-model="form.image" placeholder="Or paste an image URL" class="flex-1" />
            </div>
          </div>
        </UFormField>

        <UFormField label="Tags">
          <div class="space-y-2">
            <div class="flex gap-2">
              <UInput v-model="tagInput" placeholder="Web App" class="flex-1" @keydown.enter.prevent="addTag" />
              <UButton variant="outline" color="neutral" @click="addTag">Add</UButton>
            </div>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="tag in form.tags"
                :key="tag"
                variant="soft"
                color="neutral"
                class="gap-1 cursor-pointer"
                @click="removeTag(tag)"
              >
                {{ tag }}
                <UIcon name="i-lucide-x" class="size-3" />
              </UBadge>
            </div>
          </div>
        </UFormField>

        <UFormField label="Categories">
          <div class="space-y-2">
            <div class="flex gap-2">
              <UInput v-model="categoryInput" placeholder="apps / websites" class="flex-1" @keydown.enter.prevent="addCategory" />
              <UButton variant="outline" color="neutral" @click="addCategory">Add</UButton>
            </div>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="cat in form.categories"
                :key="cat"
                variant="soft"
                color="neutral"
                class="gap-1 cursor-pointer"
                @click="removeCategory(cat)"
              >
                {{ cat }}
                <UIcon name="i-lucide-x" class="size-3" />
              </UBadge>
            </div>
          </div>
        </UFormField>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Display Order">
            <UInput v-model.number="form.order" type="number" min="0" class="w-full" />
          </UFormField>
          <UFormField label="Featured on Home">
            <div class="flex items-center gap-3 pt-1">
              <USwitch v-model="form.featured" color="success" aria-label="Featured on home page" />
              <span class="text-sm text-admin-muted font-mulish">{{ form.featured ? 'Shown on home page' : 'Hidden from home page' }}</span>
            </div>
          </UFormField>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton to="/admin/projects" variant="ghost" color="neutral">Cancel</UButton>
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">
            Save Project
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
