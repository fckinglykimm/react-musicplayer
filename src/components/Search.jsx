import React, { useState } from 'react'
import './Search.css'
import TrackList from './TrackList'

const Search = ({ state, dispatch, actionTypes }) => {
    const [query, setQuery] = useState('')
    const [showSearchInput, setShowSearchInput] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)

    const toggleSearchInput = () => {
        if (!showSearchInput) {
            setIsAnimating(true)
            setTimeout(() => {
                setShowSearchInput(true)
                setIsAnimating(false)
            }, 900)
        } else {
            setShowSearchInput(false)
            setQuery('')
        }
    }

    const handleSearch = (value) => {
        setQuery(value)
    }

    return (
        <div className='page'>
            {showSearchInput && (
                <TrackList 
                    className='bg-fill' 
                    query={query}
                    dispatch={dispatch}
                    actionTypes={actionTypes}
                    searchResults={state.searchResults}
                />
            )}

            <div className='search-overlay'>
                {!showSearchInput && (
                    <div className='button-container'>
                        <button 
                            className={`search-button ${isAnimating ? 'shrinking' : ''}`} 
                            onClick={toggleSearchInput}
                        >
                            141
                        </button>
                    </div>
                )}

                {showSearchInput && (
                    <div className='search-panel'>
                        <div className={`search ${isAnimating ? 'expanding' : ''}`}>
                            <input 
                                type='text' 
                                placeholder='Search songs...' 
                                className='search-input'
                                autoFocus
                                value={query}
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Search