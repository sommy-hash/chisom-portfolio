<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'New FAQ' })

const toast = useToast()
const router = useRouter()

const form = reactive({ question: '', answer: '', order: 0 })
const saving = ref(false)

async function save() {
  if (!form.question || !form.answer) {
    toast.add({ title: 'Question and answer are required', color: 'error' })
    return
  }
  saving.value = true
  try {
    await $fetch('/api/faqs', { method: 'POST', body: form })
    toast.add({ title: 'FAQ added', color: 'success' })
    router.push('/admin/faqs')
  } catch {
    toast.add({ title: 'Failed to add FAQ', color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <div class="flex items-center gap-3">
      <UButton to="/admin/faqs" variant="ghost" icon="i-lucide-arrow-left" color="neutral" size="sm" aria-label="Back to FAQs" />
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">New FAQ</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Question" required>
          <UInput v-model="form.question" placeholder="What types of projects do you work on?" class="w-full" />
        </UFormField>
        <UFormField label="Answer" required>
          <UTextarea v-model="form.answer" :rows="4" placeholder="Type your answer..." class="w-full" />
        </UFormField>
        <UFormField label="Display Order">
          <UInput v-model.number="form.order" type="number" min="0" class="w-full" />
        </UFormField>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton to="/admin/faqs" variant="ghost" color="neutral">Cancel</UButton>
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save FAQ</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
