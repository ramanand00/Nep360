import { create } from 'zustand'
import { issuesAPI } from '../utils/api'

export const useAppStore = create((set, get) => ({
  // State
  issues: [],
  filteredIssues: [],
  filters: {
    category: '',
    status: '',
    dateRange: '',
    search: ''
  },
  loading: false,
  stats: {},

  // Actions
  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } })
    get().applyFilters()
  },

  applyFilters: () => {
    const { issues, filters } = get()
    let filtered = issues

    if (filters.category) {
      filtered = filtered.filter(issue => issue.category === filters.category)
    }

    if (filters.status) {
      filtered = filtered.filter(issue => issue.status === filters.status)
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(issue => 
        issue.title.toLowerCase().includes(searchLower) ||
        issue.description.toLowerCase().includes(searchLower)
      )
    }

    set({ filteredIssues: filtered })
  },

  fetchIssues: async () => {
    set({ loading: true })
    try {
      const response = await issuesAPI.getAll()
      set({ 
        issues: response.data.issues,
        filteredIssues: response.data.issues
      })
    } catch (error) {
      console.error('Error fetching issues:', error)
    } finally {
      set({ loading: false })
    }
  },

  fetchStats: async () => {
    try {
      const response = await issuesAPI.getStats()
      set({ stats: response.data })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }
}))