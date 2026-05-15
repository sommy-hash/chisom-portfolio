<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'About Page' })

const toast = useToast()
const { data: about, refresh } = await useFetch('/api/about')

const form = reactive({
  statusText: about.value?.statusText ?? '',
  headline: about.value?.headline ?? '',
  paragraphs: [...(about.value?.paragraphs ?? [])],
  sectionTitle: about.value?.sectionTitle ?? '',
  items: [...(about.value?.items ?? [])],
})

const saving = ref(false)
const newParagraph = ref('')
const newItem = ref('')

function addParagraph() {
  const val = newParagraph.value.trim()
  if (val) { form.paragraphs.push(val); newParagraph.value = '' }
}

function removeParagraph(i: number) { form.paragraphs.splice(i, 1) }

function addItem() {
  const val = newItem.value.trim()
  if (val) { form.items.push(val); newItem.value = '' }
}

function removeItem(i: number) { form.items.splice(i, 1) }

async function save() {
  saving.value = true
  try {
    await $fetch('/api/about', { method: 'PUT', body: form })
    await refresh()
    toast.add({ title: 'About page updated', color: 'success' })
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <h2 class="font-mulish font-bold text-admin-ink text-2xl">About Page</h2>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Status Text">
          <UInput v-model="form.statusText" placeholder="[Status: Probably inside Figma right now.]" class="w-full" />
        </UFormField>

        <UFormField label="Headline">
          <UTextarea v-model="form.headline" :rows="2" class="w-full" />
          <template #help>
            <span class="text-xs text-admin-muted">Use \n for line breaks</span>
          </template>
        </UFormField>

        <USeparator label="Bio Paragraphs" />

        <div class="space-y-3">
          <div
            v-for="(para, i) in form.paragraphs"
            :key="i"
            class="flex gap-2 items-start"
          >
            <UTextarea v-model="form.paragraphs[i]" :rows="2" class="flex-1 text-sm" />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Remove paragraph ${i + 1}`"
              @click="removeParagraph(i)"
            />
          </div>
          <div class="flex gap-2">
            <UTextarea
              v-model="newParagraph"
              placeholder="Add a new paragraph... (supports HTML)"
              :rows="2"
              class="flex-1 text-sm"
              @keydown.ctrl.enter="addParagraph"
            />
            <UButton icon="i-lucide-plus" variant="outline" color="neutral" aria-label="Add paragraph" @click="addParagraph" />
          </div>
        </div>

        <USeparator label="Interests Section" />

        <UFormField label="Section Title">
          <UInput v-model="form.sectionTitle" class="w-full" />
        </UFormField>

        <div class="space-y-2">
          <div
            v-for="(item, i) in form.items"
            :key="i"
            class="flex gap-2 items-center"
          >
            <UInput v-model="form.items[i]" class="flex-1 text-sm" />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Remove item ${i + 1}`"
              @click="removeItem(i)"
            />
          </div>
          <div class="flex gap-2">
            <UInput v-model="newItem" placeholder="Add a new item..." class="flex-1 text-sm" @keydown.enter="addItem" />
            <UButton icon="i-lucide-plus" variant="outline" color="neutral" aria-label="Add item" @click="addItem" />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end">
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save Changes</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
