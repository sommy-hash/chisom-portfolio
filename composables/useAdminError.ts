/**
 * Turn a failed admin $fetch into a sentence a person can act on.
 *
 * Nitro wraps thrown errors as `{ statusCode, statusMessage, data }`, and a
 * Zod failure arrives as an array of issues under `data.data` — none of which
 * is readable on its own. Admin pages were catching these and showing a fixed
 * "Failed to save" string, so a one-field validation problem looked identical
 * to a database outage.
 */

interface ZodIssueLike {
  path?: (string | number)[]
  message?: string
}

interface FetchErrorLike {
  statusCode?: number
  statusMessage?: string
  message?: string
  data?: {
    statusMessage?: string
    message?: string
    data?: ZodIssueLike[] | unknown
  }
}

/** "href" → "Project URL", so the message names the field as the form labels it. */
const FIELD_LABELS: Record<string, string> = {
  href: 'Project URL',
  image: 'Cover image',
  name: 'Name',
  description: 'Description',
  order: 'Display order',
  tags: 'Tags',
  categories: 'Categories',
  src: 'Image',
  label: 'Label',
  avatar: 'Avatar',
  text: 'Text',
  question: 'Question',
  answer: 'Answer',
  value: 'Value',
}

const labelFor = (path?: (string | number)[]) => {
  const key = String(path?.[0] ?? '')
  return FIELD_LABELS[key] || key || 'Field'
}

export function adminErrorMessage(e: unknown): string {
  const err = e as FetchErrorLike
  const status = err?.statusCode

  // Validation failures carry per-field issues — the most useful case by far.
  const issues = err?.data?.data
  if (Array.isArray(issues) && issues.length) {
    return (issues as ZodIssueLike[])
      .slice(0, 3)
      .map((i) => `${labelFor(i.path)}: ${i.message || 'invalid'}`)
      .join(' · ')
  }

  if (status === 401) return 'Your session expired — sign in again.'
  if (status === 413) return 'That file is too large (10 MB max).'
  if (status === 502) return 'The image host rejected the upload. Try again.'

  const msg = err?.data?.statusMessage || err?.statusMessage || err?.data?.message || err?.message
  if (msg && msg !== 'Failed to fetch') return msg

  return status ? `Request failed (${status}).` : 'Network error — check your connection.'
}
