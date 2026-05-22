import sanitizeHtml from 'sanitize-html'

// Classes used in existing rich-text content. Keep this allowlist small so an
// attacker (or compromised admin) cannot weaponize Tailwind utilities like
// `fixed inset-0 z-50` to overlay the page.
const CLASS_ALLOWLIST: (string | RegExp)[] = [
  'underline-dots',
  /^text-\[#[0-9a-fA-F]{3,8}\]$/,
]

const RICH_TEXT_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['b', 'strong', 'em', 'span', 'br'],
  allowedAttributes: {},
  allowedClasses: {
    span: CLASS_ALLOWLIST,
    b: CLASS_ALLOWLIST,
    strong: CLASS_ALLOWLIST,
    em: CLASS_ALLOWLIST,
  },
  allowedSchemes: [],
  disallowedTagsMode: 'discard',
}

export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, RICH_TEXT_OPTIONS)
}
