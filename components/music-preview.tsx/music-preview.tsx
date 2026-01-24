import { Play, SkipBack, SkipForward, Volume2, VolumeX, Pause } from 'lucide-react'
import React, { useState } from 'react'

const MusicPreview = () => {
  const [currentSong, setCurrentSong] = useState(songList[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(35)  

  const handleNext = () => {
    const currentIndex = songList.findIndex(song => song.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % songList.length
    setCurrentSong(songList[nextIndex])
  }

  const handlePrevious = () => {
    const currentIndex = songList.findIndex(song => song.id === currentSong.id)
    const previousIndex = currentIndex === 0 ? songList.length - 1 : currentIndex - 1
    setCurrentSong(songList[previousIndex])
  }

  return (
    <div className='flex items-center gap-4 py-2 pr-6 min-w-[300px]'>

        <hr className='h-10 w-px bg-amber-400/30'/>

      {/* Album Cover */}
      <div className="relative shrink-0">
        <div className="spinning-cog w-14 h-14 rounded-full overflow-hidden shadow-lg">
          <img 
            src={currentSong.songCover} 
            alt={currentSong.songTitle} 
            className='w-full h-full object-cover' 
          />
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Song Info & Mute */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-300">{currentSong.songTitle}</h3>
            <p className="text-xs text-gray-200">{currentSong.songArtist}</p>
          </div>
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-gray-200 hover:text-gray-500 transition-colors p-1"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden cursor-pointer">
          <div 
            className="h-full rounded-full transition-all duration-300"
            style={{ 
              width: `${progress}%`,
              backgroundColor: currentSong.progressBarColor 
            }}
          />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-6">
          <button 
            onClick={handlePrevious}
            className="text-gray-200 hover:text-gray-400 transition-colors hover:scale-110 transform duration-150"
          >
            <SkipBack size={14} fill="currentColor" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-gray-200 hover:text-gray-400 transition-colors hover:scale-110 transform duration-150"
          >
            {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-gray-200 hover:text-gray-400 transition-colors hover:scale-110 transform duration-150"
          >
            <SkipForward size={14} fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MusicPreview

const songList = [
  {
    id: 1, 
    songCover: '/images/rihanna.jpeg', 
    songTitle: 'Man Down', 
    songArtist: 'Rihanna', 
    progressBarColor: '#ef4444'  
  },
  {
    id: 2, 
    songCover: '/images/drake.jpeg', 
    songTitle: 'Headlines', 
    songArtist: 'Drake', 
    progressBarColor: '#eab308'  
  },
  {
    id: 3, 
    songCover: '/images/adele.jpeg', 
    songTitle: 'Hello', 
    songArtist: 'Adele', 
    progressBarColor: '#36454F'  
  },
]