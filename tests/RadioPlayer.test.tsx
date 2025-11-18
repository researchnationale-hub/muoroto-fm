import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { RadioPlayerProvider, useRadioPlayer } from '../components/RadioPlayerContext'
import { RadioPlayer } from '../components/RadioPlayer'

// Mock the Audio API
global.Audio = class MockAudio {
  src = ''
  volume = 1
  paused = true
  
  play = jest.fn().mockResolvedValue(undefined)
  pause = jest.fn()
  addEventListener = jest.fn()
  removeEventListener = jest.fn()
}

describe('RadioPlayer', () => {
  it('renders the player component', () => {
    render(
      <RadioPlayerProvider>
        <RadioPlayer />
      </RadioPlayerProvider>
    )
    
    // The player should be in the document
    expect(screen.getByText('Muoroto FM')).toBeInTheDocument()
  })

  it('toggles play/pause state', () => {
    const TestComponent = () => {
      const { isPlaying, togglePlay } = useRadioPlayer()
      return (
        <div>
          <span data-testid="playing-status">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
          <button onClick={togglePlay} data-testid="toggle-button">
            Toggle
          </button>
        </div>
      )
    }

    render(
      <RadioPlayerProvider>
        <TestComponent />
      </RadioPlayerProvider>
    )

    const status = screen.getByTestId('playing-status')
    const button = screen.getByTestId('toggle-button')

    // Initial state should be paused
    expect(status).toHaveTextContent('Paused')

    // Click to play
    fireEvent.click(button)
    expect(status).toHaveTextContent('Playing')

    // Click to pause
    fireEvent.click(button)
    expect(status).toHaveTextContent('Paused')
  })

  it('updates volume correctly', () => {
    const TestComponent = () => {
      const { volume, setVolume } = useRadioPlayer()
      return (
        <div>
          <span data-testid="volume-level">{volume}</span>
          <button 
            onClick={() => setVolume(0.5)} 
            data-testid="set-volume"
          >
            Set Volume
          </button>
        </div>
      )
    }

    render(
      <RadioPlayerProvider>
        <TestComponent />
      </RadioPlayerProvider>
    )

    const volumeDisplay = screen.getByTestId('volume-level')
    const setVolumeButton = screen.getByTestId('set-volume')

    // Initial volume should be 0.7
    expect(volumeDisplay).toHaveTextContent('0.7')

    // Set volume to 0.5
    fireEvent.click(setVolumeButton)
    expect(volumeDisplay).toHaveTextContent('0.5')
  })

  it('toggles mute state', () => {
    const TestComponent = () => {
      const { isMuted, toggleMute } = useRadioPlayer()
      return (
        <div>
          <span data-testid="mute-status">
            {isMuted ? 'Muted' : 'Unmuted'}
          </span>
          <button onClick={toggleMute} data-testid="mute-button">
            Mute
          </button>
        </div>
      )
    }

    render(
      <RadioPlayerProvider>
        <TestComponent />
      </RadioPlayerProvider>
    )

    const status = screen.getByTestId('mute-status')
    const button = screen.getByTestId('mute-button')

    // Initial state should be unmuted
    expect(status).toHaveTextContent('Unmuted')

    // Click to mute
    fireEvent.click(button)
    expect(status).toHaveTextContent('Muted')

    // Click to unmute
    fireEvent.click(button)
    expect(status).toHaveTextContent('Unmuted')
  })
})