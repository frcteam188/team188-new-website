// team188.com/conduct: the Codes of Conduct, behind one shared password.
//
// The PDFs are not in this (public) repo or in public/: they live in the private R2 bucket
// `team188-conduct` and are only streamed to a request carrying a valid session cookie.
// Build and upload them with `npm run conduct:pdfs` and `npm run conduct:upload`.
// Set the password with `npx wrangler secret put CONDUCT_PASSWORD`; changing it signs everyone out.

export type ConductEnv = {
  CONDUCT_PASSWORD?: string
  CONDUCT?: R2Bucket
}

export type ConductDoc = { file: string; title: string; note: string }
export type ConductGroup = { heading: string; blurb: string; docs: ConductDoc[] }

export const CONDUCT_GROUPS: ConductGroup[] = [
  {
    heading: 'Adopted codes',
    blurb: 'The codes currently in effect, with editorial corrections. The rules are the same as the signed Rev. 1.',
    docs: [
      { file: 'mentor-code-of-conduct-rev1.pdf', title: 'Mentor Code of Conduct', note: 'Rev. 1 (editorial corrections) · with commitment page' },
      { file: 'member-code-of-conduct-rev1.pdf', title: 'Member Code of Conduct', note: 'Rev. 1 (editorial corrections) · with acknowledgement page' },
    ],
  },
  {
    heading: 'Quick references',
    blurb: 'One-page summaries for the room and for new members. The full codes are the official versions.',
    docs: [
      { file: 'mentor-code-of-conduct-quick-reference.pdf', title: 'Mentor quick reference', note: 'One page · Rev. 1' },
      { file: 'member-code-of-conduct-quick-reference.pdf', title: 'Member quick reference', note: 'One page · Rev. 1' },
    ],
  },
  {
    heading: 'Drafts for vote',
    blurb: 'Proposed Rev. 1.1 wording. Not in effect until adopted under the amendment process.',
    docs: [
      { file: 'mentor-code-of-conduct-rev1.1-draft.pdf', title: 'Mentor Code of Conduct', note: 'Rev. 1.1 draft · proposed changes marked' },
      { file: 'member-code-of-conduct-rev1.1-draft.pdf', title: 'Member Code of Conduct', note: 'Rev. 1.1 draft · proposed changes marked' },
    ],
  },
]

export const CONDUCT_FILES = new Set(CONDUCT_GROUPS.flatMap((g) => g.docs.map((d) => d.file)))

export const SESSION_COOKIE = 'conduct_session'
export const SESSION_DAYS = 30

const encoder = new TextEncoder()

const toHex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

async function hmac(secret: string, message: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(message)))
}

/** Compares two strings in time that depends only on their length. */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** True when `attempt` is the password. Both sides are hashed first so the comparison leaks nothing about length. */
export async function checkPassword(attempt: string, password: string) {
  const [a, b] = await Promise.all([hmac('conduct-password', attempt), hmac('conduct-password', password)])
  return safeEqual(a, b)
}

/** A cookie value `<expiry>.<signature>`, signed with the password so changing it ends every session. */
export async function createSession(password: string, now = Date.now()) {
  const expires = String(now + SESSION_DAYS * 24 * 60 * 60 * 1000)
  return `${expires}.${await hmac(password, `conduct-session:${expires}`)}`
}

export async function verifySession(value: string | undefined, password: string, now = Date.now()) {
  if (!value) return false
  const [expires, signature] = value.split('.')
  if (!expires || !signature || !/^\d+$/.test(expires) || Number(expires) < now) return false
  return safeEqual(signature, await hmac(password, `conduct-session:${expires}`))
}
