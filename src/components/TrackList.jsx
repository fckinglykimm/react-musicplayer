import React, { useEffect } from 'react'
import './TrackList.css'
import { useNavigate } from 'react-router-dom'

const TrackList = ({ 
  className = '', 
  query = '', 
  dispatch = null, 
  actionTypes = null,
  searchResults = []
}) => {
  const navigate = useNavigate()

  useEffect(() => {
    if (!query || !dispatch || !actionTypes) return

    const controller = new AbortController()
    const fetchTracks = async () => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true })
        
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=20`,
          { signal: controller.signal }
        )

        if (!res.ok) throw new Error('iTunes search failed')

        const data = await res.json()
        const tracks = (data.results || []).map((item) => ({
          id: item.trackId,
          title: item.trackName || 'Unknown',
          artist: item.artistName || 'Unknown',
          cover: item.artworkUrl100?.replace('100x100', '300x300') || 'https://via.placeholder.com/300',
          streamUrl: item.previewUrl || null,
          duration: item.trackTimeMillis || 0
        }))

        dispatch({ type: actionTypes.SET_SEARCH_RESULTS, payload: tracks })
        dispatch({ type: actionTypes.SET_LOADING, payload: false })
      } catch (err) {
        if (!controller.signal.aborted) {
          dispatch({ type: actionTypes.SET_ERROR, payload: 'Could not load tracks' })
          dispatch({ type: actionTypes.SET_LOADING, payload: false })
        }
      }
    }

    fetchTracks()
    return () => controller.abort()
  }, [query, dispatch, actionTypes])

  const handleTrackClick = (track) => {
    if (dispatch && actionTypes) {
      dispatch({ type: actionTypes.SET_CURRENT_TRACK, payload: track })
      navigate('/player')
    }
  }

  const displayTracks = searchResults.length > 0 ? searchResults : []

  return (
    <div className={`tracklist-shell ${className}`}>
      <div className='tracklist-container'>
        {displayTracks.length === 0 && query && (
          <div className='track-empty'>No tracks found for "{query}"</div>
        )}
        {displayTracks.map((track) => (
          <div 
            className='track-container' 
            key={track.id}
            onClick={() => handleTrackClick(track)}
            style={{ cursor: 'pointer' }}
          >
            <div className='track-img'>
              <img src={track.cover} alt={track.title} className='img'/>
            </div>
            <div className='track-info'>
              <div className='track-title'>{track.title}</div>
              <div className='track-artist'>{track.artist}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrackList