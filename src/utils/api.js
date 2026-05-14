// Submit form data to a PHP endpoint and return a normalized result.
// PHPMailer scripts return 302 redirects, which fetch follows transparently.
// We add a forced 5-second spinner delay per UX requirement, then resolve.
export async function submitForm(endpoint, data) {
  const formData = new FormData()
  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined && v !== null) formData.append(k, v)
  })

  const minDelay = new Promise((res) => setTimeout(res, 5000))

  try {
    const [resp] = await Promise.all([
      fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'Accept': 'application/json',
        },
        redirect: 'follow',
      }).catch(() => null),
      minDelay,
    ])

    if (!resp) return { ok: false, error: 'Network problem, try again later.' }

    const text = await resp.text().catch(() => '')
    try {
      const json = JSON.parse(text)
      if (json && typeof json.ok === 'boolean') return json.ok ? { ok: true } : { ok: false, error: json.message || 'Network problem, try again later.' }
    } catch (_) { /* not json */ }

    // Fallback: detect redirect to success.html
    const ok = resp.ok || (resp.url && /success/i.test(resp.url)) || /success/i.test(text)
    return ok ? { ok: true } : { ok: false, error: 'Network problem, try again later.' }
  } catch (e) {
    return { ok: false, error: 'Network problem, try again later.' }
  }
}
