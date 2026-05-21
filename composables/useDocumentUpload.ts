export function useDocumentUpload() {
  const uploading = ref(false)
  const error = ref<string | null>(null)

  async function upload(file: File): Promise<{ url: string; filename: string }> {
    uploading.value = true
    error.value = null

    try {
      const form = new FormData()
      form.append('file', file)

      const data = await $fetch<{ url: string; filename: string }>('/api/upload/document', {
        method: 'POST',
        body: form,
      })

      return data
    } catch (e: unknown) {
      const fe = e as {
        data?: {
          data?: { message?: string }
          statusMessage?: string
          message?: string
        }
        statusMessage?: string
        message?: string
      }
      const msg =
        fe?.data?.data?.message ||
        fe?.data?.message ||
        fe?.data?.statusMessage ||
        fe?.statusMessage ||
        fe?.message ||
        'Upload failed'
      error.value = msg
      throw new Error(msg)
    } finally {
      uploading.value = false
    }
  }

  return { upload, uploading, error }
}
