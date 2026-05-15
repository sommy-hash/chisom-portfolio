<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Edit FAQ' })

const route = useRoute()
const router = useRouter()
const toast = useToast()

const { data: faq } = await useFetch(`/api/faqs/${route.params.id}`)
if (!faq.value) throw createError({ statusCode: 404 })

const form = reactive({
  question: faq.value.question,
  answer: faq.value.answer,
  order: faq.value.order,
})

const saving = ref(false)

async function save() {
  saving.value = true
  try {
    await $fetch(`/api/faqs/${route.params.id}`, { method: 'PUT', body: form })
    toast.add({ title: 'FAQ updated', color: 'success' })
    router.push('/admin/faqs')
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <div class="flex items-center gap-3">
      <UButton to="/admin/faqs" variant="ghost" icon="i-lucide-arrow-left" color="neutral" size="sm" aria-label="Back to FAQs" />
      <h2 class="font-mulish font-bold text-admin-ink text-2xl">Edit FAQ</h2>
    </div>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Question" required>
          <UInput v-model="form.question" class="w-full" />
        </UFormField>
        <UFormField label="Answer" required>
          <UTextarea v-model="form.answer" :rows="4" class="w-full" />
        </UFormField>
        <UFormField label="Display Order">
          <UInput v-model.number="form.order" type="number" min="0" class="w-full" />
        </UFormField>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton to="/admin/faqs" variant="ghost" color="neutral">Cancel</UButton>
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">Save Changes</UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
