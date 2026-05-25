export function useImageUpload() {
  const toast = useToast()
  const uploading = ref(false)
  const error = ref<string | null>(null)

  async function upload(file: File): Promise<string> {
    uploading.value = true
    error.value = null

    try {
      const form = new FormData()
      form.append('file', file)

      const data = await $fetch<{ url: string }>('/api/upload', {
        method: 'POST',
        body: form,
      })

      return data.url
    } catch (e: any) {
      const msg = e?.statusMessage || e?.data?.statusMessage || (e instanceof Error ? e.message : 'Upload failed')
      error.value = msg
      toast.add({ title: msg, color: 'error' })
      throw e
    } finally {
      uploading.value = false
    }
  }

  return { upload, uploading, error }
}
