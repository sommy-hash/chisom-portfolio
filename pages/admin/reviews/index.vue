<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin', title: 'Reviews' })

const toast = useToast()
const { data: reviews, refresh } = await useFetch('/api/reviews')

const listEl = ref<HTMLElement | null>(null)
useDragSort(listEl, reviews, '/api/reviews/reorder')

const deleteTarget = ref<{ id: string; name: string } | null>(null)
const deleteModal = ref(false)

function confirmDelete(review: { id: string; name: string }) {
  deleteTarget.value = review
  deleteModal.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  try {
    await $fetch(`/api/reviews/${deleteTarget.value.id}`, { method: 'DELETE' })
    toast.add({ title: 'Review deleted', color: 'success' })
    await refresh()
  } catch {
    toast.add({ title: 'Delete failed', color: 'error' })
  } finally {
    deleteModal.value = false
    deleteTarget.value = null
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="font-mulish font-bold text-admin-ink text-2xl">Reviews</h2>
        <p class="text-sm text-admin-muted font-mulish">{{ reviews?.length ?? 0 }} total</p>
      </div>
      <UButton to="/admin/reviews/new" icon="i-lucide-plus" color="neutral">Add Review</UButton>
    </div>

    <UCard :ui="{ body: 'p-0' }">
      <div v-if="reviews?.length" ref="listEl">
        <div
          v-for="review in reviews"
          :key="review.id"
          class="flex items-center gap-3 px-4 py-3 border-b border-admin-border last:border-0 hover:bg-admin-surface/50 transition-colors"
        >
          <UIcon name="i-lucide-grip-vertical" class="drag-handle size-4 text-admin-muted/40 hover:text-admin-muted cursor-grab flex-none" />
          <img
            :src="cloudinaryThumb(review.avatar, 80, 80)"
            :alt="`${review.name} avatar`"
            loading="lazy"
            decoding="async"
            class="size-9 rounded-full object-cover flex-none"
          />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-admin-ink font-mulish">{{ review.name }}</p>
            <p class="text-xs text-admin-muted">{{ review.role }}, {{ review.company }}</p>
          </div>
          <UBadge :color="review.col === 'left' ? 'info' : 'warning'" variant="soft" size="xs" class="flex-none">{{ review.col }}</UBadge>
          <div class="flex items-center gap-1 flex-none">
            <UButton
              :to="`/admin/reviews/${review.id}`"
              icon="i-lucide-pencil"
              variant="ghost"
              color="neutral"
              size="sm"
              :aria-label="`Edit review by ${review.name}`"
            />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              color="error"
              size="sm"
              :aria-label="`Delete review by ${review.name}`"
              @click="confirmDelete(review)"
            />
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-12 text-center px-4">
        <UIcon name="i-lucide-star" class="size-10 text-admin-muted" />
        <p class="font-semibold text-admin-ink font-mulish">No reviews yet</p>
        <p class="text-sm text-admin-muted font-mulish">Add client reviews to showcase on the site.</p>
        <UButton to="/admin/reviews/new" icon="i-lucide-plus" color="neutral" class="mt-2">Add Review</UButton>
      </div>
    </UCard>

    <UModal v-model:open="deleteModal" title="Delete Review">
      <template #body>
        <p class="font-mulish text-admin-ink">
          Delete review by <strong>{{ deleteTarget?.name }}</strong>? This cannot be undone.
        </p>
      </template>
      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton variant="ghost" color="neutral" @click="deleteModal = false">Cancel</UButton>
          <UButton color="error" @click="doDelete">Delete</UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>
