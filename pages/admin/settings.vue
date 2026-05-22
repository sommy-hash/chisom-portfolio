<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Settings' })

const toast = useToast()
const { user } = useUserSession()

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const savingPassword = ref(false)

async function changePassword() {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    toast.add({ title: 'New passwords do not match', color: 'error' })
    return
  }
  if (passwordForm.newPassword.length < 12) {
    toast.add({ title: 'Password must be at least 12 characters', color: 'error' })
    return
  }
  savingPassword.value = true
  try {
    await $fetch('/api/auth/change-password', {
      method: 'PUT',
      body: {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      },
    })
    Object.assign(passwordForm, { currentPassword: '', newPassword: '', confirmPassword: '' })
    toast.add({ title: 'Password changed successfully', color: 'success' })
  } catch (e: unknown) {
    const msg = (e as { data?: { statusMessage?: string } })?.data?.statusMessage ?? 'Failed to change password'
    toast.add({ title: msg, color: 'error' })
  } finally {
    savingPassword.value = false
  }
}
</script>

<template>
  <div class="max-w-lg space-y-6">
    <h2 class="font-mulish font-bold text-admin-ink text-2xl">Settings</h2>

    <UCard>
      <template #header>
        <h3 class="font-semibold text-admin-ink font-mulish">Account</h3>
      </template>
      <div class="space-y-3">
        <div class="flex items-center gap-4">
          <div
            class="size-14 rounded-full bg-admin-ink flex items-center justify-center text-white text-xl font-bold flex-none"
            aria-hidden="true"
          >
            {{ user?.name?.charAt(0) }}
          </div>
          <div>
            <p class="font-semibold text-admin-ink font-mulish">{{ user?.name }}</p>
            <p class="text-sm text-admin-muted font-mulish">{{ user?.email }}</p>
          </div>
        </div>
      </div>
    </UCard>

    <UCard>
      <template #header>
        <h3 class="font-semibold text-admin-ink font-mulish">Change Password</h3>
      </template>
      <div class="space-y-4">
        <UFormField label="Current Password">
          <UInput v-model="passwordForm.currentPassword" type="password" autocomplete="current-password" class="w-full" />
        </UFormField>
        <UFormField label="New Password">
          <UInput v-model="passwordForm.newPassword" type="password" autocomplete="new-password" class="w-full" />
        </UFormField>
        <UFormField label="Confirm New Password">
          <UInput v-model="passwordForm.confirmPassword" type="password" autocomplete="new-password" class="w-full" />
        </UFormField>
      </div>

      <template #footer>
        <div class="flex justify-end">
          <UButton color="neutral" :loading="savingPassword" @click="changePassword">
            Update Password
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>
