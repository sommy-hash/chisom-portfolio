<script setup lang="ts">
definePageMeta({ layout: false })

const { loggedIn, fetch: refreshSession } = useUserSession()
const toast = useToast()
const route = useRoute()

if (loggedIn.value) {
  navigateTo('/admin')
}

// Surface OAuth callback failures redirected back here via ?error=
onMounted(() => {
  const errors: Record<string, string> = {
    unauthorized: 'That Google account is not authorised for admin access.',
    oauth: 'Google sign-in failed. Please try again.',
  }
  const err = route.query.error as string | undefined
  if (err && errors[err]) {
    toast.add({ title: errors[err], color: 'error' })
  }
})

const form = reactive({ email: '', password: '' })
const loading = ref(false)

async function submit() {
  loading.value = true
  try {
    await $fetch('/api/auth/login', { method: 'POST', body: form })
    await refreshSession()
    navigateTo('/admin')
  } catch (e: unknown) {
    const msg = (e as { data?: { statusMessage?: string } })?.data?.statusMessage ?? 'Login failed'
    toast.add({ title: msg, color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-admin-surface flex items-center justify-center p-4">
    <UCard class="w-full max-w-sm">
      <template #header>
        <div class="text-center">
          <h1 class="font-afacad font-bold text-admin-ink text-2xl">Admin Login</h1>
          <p class="text-sm text-admin-muted font-mulish mt-1">chisomce.com</p>
        </div>
      </template>

      <form class="space-y-4" @submit.prevent="submit">
        <UFormField label="Email" name="email">
          <UInput
            v-model="form.email"
            type="email"
            placeholder="admin@chisomce.com"
            autocomplete="email"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="Password" name="password">
          <UInput
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            autocomplete="current-password"
            required
            class="w-full"
          />
        </UFormField>

        <UButton
          type="submit"
          color="neutral"
          block
          :loading="loading"
          class="mt-2"
        >
          Sign in
        </UButton>
      </form>

      <div class="flex items-center gap-3 my-4">
        <span class="h-px flex-1 bg-admin-border" />
        <span class="text-xs text-admin-muted font-mulish">or</span>
        <span class="h-px flex-1 bg-admin-border" />
      </div>

      <UButton
        to="/auth/google"
        external
        color="neutral"
        variant="outline"
        block
        icon="i-logos-google-icon"
      >
        Continue with Google
      </UButton>
    </UCard>

    <UToaster />
  </div>
</template>
