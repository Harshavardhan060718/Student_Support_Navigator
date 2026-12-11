import { createContext, useContext } from 'react'

export const RequestsContext = createContext(null)

export function useRequests() {
  const context = useContext(RequestsContext)
  if (!context) {
    throw new Error('useRequests must be used within a RequestsProvider')
  }
  return context
}
