import React from 'react'
import './TrackPlayer.css'
import { useNavigate } from 'react-router-dom'

const TrackPlayer = ({ currentTrack }) => {
  const navigate = useNavigate()

  if (!currentTrack) {
    return (
      <div className='player-page'>
        <button className='back-btn' onClick={() => navigate('/')}>← Back</button>
        <div className='player-content'>
          <p>No track selected</p>
        </div>
      </div>
    )
  }

  return (
    <div className='player-page'>
      <button className='back-btn' onClick={() => navigate('/')}>← Back</button>
      
      <div className='player-content'>
        <div className='player-cover'>
          <img src={currentTrack.cover} alt={currentTrack.title} />
        </div>

        <div className='player-info'>
          <h1 className='player-title'>{currentTrack.title}</h1>
          <p className='player-artist'>{currentTrack.artist}</p>
        </div>

        {currentTrack.streamUrl && (
          <audio
            src={currentTrack.streamUrl}
            controls
            autoPlay
            className='audio-player'
            crossOrigin='anonymous'
          />
        )}
      </div>
    </div>
  )
}

export default TrackPlayer
