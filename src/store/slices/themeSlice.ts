import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ThemeState {
  mode: 'light' | 'dark'
  readingMode: boolean
}

const initialState: ThemeState = {
  mode: 'dark',
  readingMode: false,
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.mode = action.payload
    },
    toggleReadingMode: (state) => {
      state.readingMode = !state.readingMode
    },
    setReadingMode: (state, action: PayloadAction<boolean>) => {
      state.readingMode = action.payload
    },
  },
})

export const {
  toggleTheme,
  setTheme,
  toggleReadingMode,
  setReadingMode,
} = themeSlice.actions

export default themeSlice.reducer