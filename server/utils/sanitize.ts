import sanitizeHtml from 'sanitize-html'

// Allowed HTML for rich-text fields rendered with v-html (reviews, subheadline, paragraphs)
const RICH_TEXT_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['b', 'strong', 'em', 'span', 'br'],
  allowedAttributes: {
    span: ['class'],
    b: ['class'],
    strong: ['class'],
  },
  disallowedTagsMode: 'discard',
}

export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, RICH_TEXT_OPTIONS)
}
