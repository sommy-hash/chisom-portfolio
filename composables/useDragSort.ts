import type { Ref } from 'vue'

export function useDragSort<T extends { id: string }>(
  listRef: Ref<HTMLElement | null>,
  items: Ref<T[] | null>,
  reorderUrl: string,
) {
  const toast = useToast()

  onMounted(async () => {
    if (!listRef.value) return
    const Sortable = (await import('sortablejs')).default
    Sortable.create(listRef.value, {
      handle: '.drag-handle',
      animation: 150,
      ghostClass: 'drag-ghost',
      async onEnd(evt) {
        const oldIdx = evt.oldIndex
        const newIdx = evt.newIndex
        if (oldIdx === newIdx || oldIdx == null || newIdx == null || !items.value) return
        const reordered = [...items.value]
        const [moved] = reordered.splice(oldIdx, 1)
        reordered.splice(newIdx, 0, moved)
        items.value = reordered
        try {
          await $fetch(reorderUrl, { method: 'POST', body: { ids: reordered.map(i => i.id) } })
        } catch {
          toast.add({ title: 'Reorder failed', color: 'error' })
        }
      },
    })
  })
}
