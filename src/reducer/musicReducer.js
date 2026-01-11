export const initialState = {
  currentTrack: null,
  isPlaying: false,
  queue: [],
  searchResults: [],
  loading: false,
  error: null
}

export const actionTypes = {
  SET_CURRENT_TRACK: 'SET_CURRENT_TRACK',
  SET_PLAYING: 'SET_PLAYING',
  SET_QUEUE: 'SET_QUEUE',
  SET_SEARCH_RESULTS: 'SET_SEARCH_RESULTS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
}

export const musicReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_CURRENT_TRACK:
      return { ...state, currentTrack: action.payload }
    case actionTypes.SET_PLAYING:
      return { ...state, isPlaying: action.payload }
    case actionTypes.SET_QUEUE:
      return { ...state, queue: action.payload }
    case actionTypes.SET_SEARCH_RESULTS:
      return { ...state, searchResults: action.payload }
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload }
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload }
    case actionTypes.CLEAR_ERROR:
      return { ...state, error: null }
    default:
      return state
  }
}
