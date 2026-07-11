import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from './supabaseClient'
import { categories as seedCategories, dishes as seedDishes } from '../data/dishes'

export function useMenu() {
  const [state, setState] = useState({
    categories: seedCategories,
    dishes: seedDishes,
    loading: isSupabaseConfigured,
    error: null,
  })

  useEffect(() => {
    if (!isSupabaseConfigured) return

    let cancelled = false

    async function load() {
      const [{ data: categoriesData, error: categoriesError }, { data: dishesData, error: dishesError }] =
        await Promise.all([
          supabase.from('categories').select('*').order('ordre'),
          supabase.from('dishes').select('*'),
        ])

      if (cancelled) return

      if (categoriesError || dishesError) {
        setState((s) => ({ ...s, loading: false, error: categoriesError || dishesError }))
        return
      }

      setState({
        categories: categoriesData?.length ? categoriesData : seedCategories,
        dishes: dishesData?.length ? dishesData : seedDishes,
        loading: false,
        error: null,
      })
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}
