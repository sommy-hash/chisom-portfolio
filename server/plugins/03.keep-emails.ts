// Cloudflare swaps email addresses for a link of its own, and our CSP blocks the
// script that swaps them back, so mailto links broke. These comments are
// Cloudflare's way to ask it to leave a page's emails alone.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    html.bodyPrepend.unshift('<!--email_off-->')
    html.bodyAppend.push('<!--/email_off-->')
  })
})
