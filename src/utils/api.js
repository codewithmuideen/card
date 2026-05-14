// Submit form data to a PHP endpoint and return a normalized result.
// Forces a 5-second minimum spinner per UX requirement.
// Treats success ONLY when:
//   - PHP responds with JSON { ok: true }, OR
//   - The final URL is success.html (PHPMailer's 302 redirect on non-AJAX)
// Everything else (network error, HTML error page, unknown body, 5xx) → fail.
export async function submitForm(endpoint, data) {
  const formData = new FormData()
  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined && v !== null) formData.append(k, v)
  })

  const minDelay = new Promise((res) => setTimeout(res, 5000))

  // 20-second hard cap so a hung SMTP cannot block forever.
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20000)

  let resp = null
  try {
    const fetchPromise = fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
      },
      redirect: 'follow',
      signal: controller.signal,
    }).catch(() => null)

    const [r] = await Promise.all([fetchPromise, minDelay])
    resp = r
  } finally {
    clearTimeout(timeout)
  }

  if (!resp) return { ok: false, error: 'Network problem, try again later.' }

  // Read response body once.
  const text = await resp.text().catch(() => '')

  // 1) Did PHP return JSON?
  try {
    const json = JSON.parse(text)
    if (json && typeof json.ok === 'boolean') {
      return json.ok
        ? { ok: true, message: json.message }
        : { ok: false, error: json.message || 'Network problem, try again later.' }
    }
  } catch (_) {
    /* not JSON, fall through */
  }

  // 2) Non-AJAX fallback: PHP redirected to success.html
  if (resp.url && /success\.html/i.test(resp.url)) return { ok: true }

  // 3) Anything else is treated as failure.
  return { ok: false, error: 'Network problem, try again later.' }
}
