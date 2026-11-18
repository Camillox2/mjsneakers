// Caminhos da vitrine: /categoria/dunk, /marca/nike e os dois juntos.
// A barra de endereço acompanha o filtro para o link ir direto nos pares.

export function slugify(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const brandSlugOf = (brand) => slugify(brand?.slug || brand?.name)
export const categorySlugOf = (category) => slugify(category?.slug || category?.name)

// Casa slug exato (ou o nome); se não achar, aceita um extra na frente ou
// atrás quando só um item serve (ex.: nike-dunk → dunk).
export function findBySlug(list, raw) {
  const s = slugify(raw)
  if (!s || !Array.isArray(list)) return null
  const exact = list.find((item) => slugify(item.slug) === s || slugify(item.name) === s)
  if (exact) return exact
  const loose = list.filter((item) => {
    const sl = slugify(item.slug) || slugify(item.name)
    return sl && sl !== s && (s.endsWith(`-${sl}`) || sl.endsWith(`-${s}`))
  })
  return loose.length === 1 ? loose[0] : null
}

export function shopPath({ brand, brandSlug, category, categorySlug, search } = {}) {
  const b = brand ? brandSlugOf(brand) : slugify(brandSlug)
  const c = category ? categorySlugOf(category) : slugify(categorySlug)
  let path = '/'
  if (b && c) path = `/marca/${b}/categoria/${c}`
  else if (b) path = `/marca/${b}`
  else if (c) path = `/categoria/${c}`
  const q = String(search || '').trim()
  if (q) path += `?busca=${encodeURIComponent(q)}`
  return path
}

export function catalogUrl(opts) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  return `${origin}${shopPath(opts)}`
}

export function isStorefrontPath(pathname) {
  if (!pathname || pathname === '/') return true
  return pathname.startsWith('/categoria/') || pathname.startsWith('/marca/')
}
