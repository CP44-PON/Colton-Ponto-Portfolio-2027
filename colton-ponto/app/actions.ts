'use server'

// Kept server-side so the address never appears in the page source or client bundle.
const EMAIL = ['cp', 'coltonponto.com'].join('@')

export async function revealEmail() {
  await new Promise((r) => setTimeout(r, 600))
  return EMAIL
}
