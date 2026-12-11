import { useState } from 'react'
import { INITIAL_SUPPORT_REQUESTS } from '../data/mockData.js'
import { RequestsContext } from './useRequests.js'

const REQUESTS_STORAGE_KEY = 'ssn_student_portal_requests'

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10)
}

function buildDefaultTimeline(req) {
  const events = [
    {
      id: `${req.id}-created`,
      label: 'Support request submitted',
      detail: `Assigned to ${req.department}`,
      date: req.createdAt,
    },
  ]

  if (req.status === 'In Progress') {
    events.push({
      id: `${req.id}-progress`,
      label: 'Under department review',
      detail: `${req.department} is actively reviewing your request.`,
      date: req.updatedAt,
    })
  } else if (req.status === 'Resolved') {
    events.push({
      id: `${req.id}-resolved`,
      label: 'Request resolved',
      detail: `Completed and closed by ${req.department}.`,
      date: req.updatedAt,
    })
  }

  return events
}

function readStoredRequests() {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY)
    if (!raw) return INITIAL_SUPPORT_REQUESTS
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed
    }
    return INITIAL_SUPPORT_REQUESTS
  } catch {
    return INITIAL_SUPPORT_REQUESTS
  }
}

function generateNextRequestId(requests) {
  const maxNum = requests.reduce((max, item) => {
    const match = /^REQ-(\d+)$/i.exec(item.id || '')
    const num = match ? Number.parseInt(match[1], 10) : 1000
    return Number.isNaN(num) ? max : Math.max(max, num)
  }, 1048)
  return `REQ-${maxNum + 1}`
}

export function RequestsProvider({ children }) {
  const [requests, setRequests] = useState(() => readStoredRequests())

  const persistRequests = (nextRequests) => {
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(nextRequests))
    setRequests(nextRequests)
  }

  const createRequest = ({
    title,
    category,
    department,
    priority = 'Normal',
    summary,
  }) => {
    const today = getTodayDateString()
    const id = generateNextRequestId(requests)
    const cleanTitle = title.trim()
    const cleanSummary = summary.trim()

    const newTicket = {
      id,
      title: cleanTitle,
      category,
      department,
      status: 'Pending',
      priority,
      createdAt: today,
      updatedAt: today,
      summary: cleanSummary,
      timeline: [
        {
          id: `${id}-created`,
          label: 'Support request submitted',
          detail: `Routed to ${department} (${priority} priority).`,
          date: today,
        },
      ],
    }

    const updated = [newTicket, ...requests]
    persistRequests(updated)
    return newTicket
  }

  const addFollowUpNote = (requestId, noteText) => {
    const trimmed = noteText.trim()
    if (!trimmed) return null

    const today = getTodayDateString()
    const updated = requests.map((req) => {
      if (req.id !== requestId) return req
      const existingTimeline =
        Array.isArray(req.timeline) && req.timeline.length > 0
          ? req.timeline
          : buildDefaultTimeline(req)

      return {
        ...req,
        updatedAt: today,
        timeline: [
          ...existingTimeline,
          {
            id: `${req.id}-note-${Date.now()}`,
            label: 'Student follow-up added',
            detail: trimmed,
            date: today,
          },
        ],
      }
    })

    persistRequests(updated)
    return updated.find((req) => req.id === requestId) || null
  }

  const getTimeline = (req) => {
    if (!req) return []
    if (Array.isArray(req.timeline) && req.timeline.length > 0) {
      return req.timeline
    }
    return buildDefaultTimeline(req)
  }

  return (
    <RequestsContext.Provider
      value={{
        requests,
        createRequest,
        addFollowUpNote,
        getTimeline,
      }}
    >
      {children}
    </RequestsContext.Provider>
  )
}
