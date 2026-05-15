export function useImageUpload() {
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
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Upload failed'
      error.value = msg
      throw e
    } finally {
      uploading.value = false
    }
  }

  return { upload, uploading, error }
}
