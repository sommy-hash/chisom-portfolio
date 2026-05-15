<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Hero Section' })

const toast = useToast()
const { data: hero, refresh } = await useFetch('/api/hero')

const form = reactive({
  headline: hero.value?.headline ?? '',
  subheadline: hero.value?.subheadline ?? '',
  ctaLabel: hero.value?.ctaLabel ?? '',
  ctaLink: hero.value?.ctaLink ?? '',
  emailLabel: hero.value?.emailLabel ?? '',
  email: hero.value?.email ?? '',
})

const saving = ref(false)

async function save() {
  saving.value = true
  try {
    await $fetch('/api/hero', { method: 'PUT', body: form })
    await refresh()
    toast.add({ title: 'Hero section updated', color: 'success' })
  } catch {
    toast.add({ title: 'Update failed', color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl space-y-6">
    <h2 class="font-mulish font-bold text-admin-ink text-2xl">Hero Section</h2>

    <UCard>
      <div class="space-y-5">
        <UFormField label="Headline">
          <UTextarea v-model="form.headline" :rows="2" class="w-full" />
          <template #help>
            <span class="text-xs text-admin-muted">Use \n for line breaks</span>
          </template>
        </UFormField>

        <UFormField label="Subheadline">
          <UTextarea v-model="form.subheadline" :rows="4" class="w-full" />
          <template #help>
            <span class="text-xs text-admin-muted">Supports HTML for emphasis: &lt;span class="text-[#2A2A2A]"&gt;</span>
          </template>
        </UFormField>

        <USeparator />

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Primary CTA Label">
            <UInput v-model="form.ctaLabel" placeholder="Book a call" class="w-full" />
          </UFormField>
          <UFormField label="Primary CTA Link">
            <UInput v-model="form.ctaLink" placeholder="https://cal.com/..." class="w-full" />
          </UFormField>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Email CTA Label">
            <UInput v-model="form.emailLabel" placeholder="Send an email" class="w-full" />
          </UFormField>
          <UFormField label="Email Address">
            <UInput v-model="form.email" type="email" placeholder="sommyeke@gmail.com" class="w-full" />
          </UFormField>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end">
          <UButton color="neutral" :loading="saving" icon="i-lucide-save" @click="save">
            Save Changes
          </UButton>
        </div>
      </template>
    </UCard>

    <UCard>
      <div class="text-center py-4">
        <p class="text-sm font-mulish text-admin-muted">Preview how changes look</p>
        <UButton to="/" target="_blank" variant="outline" color="neutral" icon="i-lucide-external-link" class="mt-3">
          Open site
        </UButton>
      </div>
    </UCard>
  </div>
</template>
