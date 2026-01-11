import React, { useReducer } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Search from './components/Search.jsx'
import TrackPlayer from './components/TrackPlayer.jsx'
import { musicReducer, initialState, actionTypes } from './reducer/musicReducer'

const App = () => {
  const [state, dispatch] = useReducer(musicReducer, initialState)

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Search state={state} dispatch={dispatch} actionTypes={actionTypes} />} />
        <Route 
          path='/player' 
          element={
            <TrackPlayer 
              currentTrack={state.currentTrack}
              isPlaying={state.isPlaying}
              dispatch={dispatch}
              actionTypes={actionTypes}
            />
          } 
        />
      </Routes>
    </Router>
  )
}

export default App