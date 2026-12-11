export const CONCERN_MIN_LENGTH = 20
export const CONCERN_MAX_LENGTH = 1000
const CONCERN_STORAGE_KEY = 'ssn_pending_concern'

export function validateConcern(value) {
  const raw = typeof value === 'string' ? value : ''
  const trimmed = raw.trim()

  if (!trimmed) {
    return 'Please describe your concern before continuing.'
  }

  if (trimmed.length < CONCERN_MIN_LENGTH) {
    return `Please enter at least ${CONCERN_MIN_LENGTH} characters (${CONCERN_MIN_LENGTH - trimmed.length} more needed).`
  }

  if (raw.length > CONCERN_MAX_LENGTH) {
    return `Concern description cannot exceed ${CONCERN_MAX_LENGTH} characters.`
  }

  return ''
}

export function saveDraftConcern(description) {
  const payload = {
    description: description.trim(),
    submittedAt: new Date().toISOString(),
  }
  sessionStorage.setItem(CONCERN_STORAGE_KEY, JSON.stringify(payload))
  return payload
}

export function getDraftConcern() {
  try {
    const raw = sessionStorage.getItem(CONCERN_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed.description === 'string') {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function clearDraftConcern() {
  sessionStorage.removeItem(CONCERN_STORAGE_KEY)
}
