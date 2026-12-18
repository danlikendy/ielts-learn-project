export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, symbol => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[symbol])
}
