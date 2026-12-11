import { SUPPORT_CATEGORIES } from '../data/supportResources.js'

const URGENT_KEYWORDS = [
  'urgent',
  'immediately',
  'today',
  'tonight',
  'tomorrow',
  'emergency',
  'locked out',
  'crisis',
  'unsafe',
  'harassment',
  'cutoff',
]

const HIGH_PRIORITY_KEYWORDS = [
  'deadline',
  'friday',
  'monday',
  'this week',
  'expired',
  'blocked',
  'cannot access',
  'unable to',
  'exam',
  'hold',
  'overdue',
  'disbursement',
]

const SAFETY_KEYWORDS = [
  'immediate danger',
  'emergency',
  'unsafe',
  'threat',
  'harassment',
  'assault',
  'self-harm',
  'crisis',
  'suicide',
]

function detectPriority(normalizedText) {
  if (URGENT_KEYWORDS.some((kw) => normalizedText.includes(kw))) {
    return 'Urgent'
  }
  if (HIGH_PRIORITY_KEYWORDS.some((kw) => normalizedText.includes(kw))) {
    return 'High'
  }
  return 'Normal'
}

export function analyzeConcern(concernText) {
  const normalized = (concernText || '').toLowerCase()

  const scored = SUPPORT_CATEGORIES.map((entry) => {
    const matchedKeywords = entry.keywords.filter((kw) =>
      normalized.includes(kw),
    )
    return {
      entry,
      score: matchedKeywords.length,
      matchedKeywords,
    }
  }).sort((a, b) => b.score - a.score)

  const topMatch = scored[0]
  const hasKeywordMatch = topMatch && topMatch.score > 0

  const primary = hasKeywordMatch ? topMatch.entry : SUPPORT_CATEGORIES[0]
  const alternatives = scored
    .filter((item) => item.entry.id !== primary.id)
    .slice(0, 3)
    .map((item) => item.entry)

  const matchConfidence =
    topMatch.score >= 3
      ? 'Strong Match'
      : topMatch.score >= 1
        ? 'Recommended Match'
        : 'Suggested Starting Point'

  const suggestedPriority = detectPriority(normalized)
  const safetyAlert = SAFETY_KEYWORDS.some((kw) => normalized.includes(kw))

  return {
    primary,
    alternatives,
    suggestedPriority,
    matchConfidence,
    matchedKeywords: hasKeywordMatch ? topMatch.matchedKeywords.slice(0, 4) : [],
    safetyAlert,
  }
}
