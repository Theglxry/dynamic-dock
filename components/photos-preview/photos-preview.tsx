'use client';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PhotosPreview = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedPhotos, setLikedPhotos] = useState<number[]>([])

  const currentPhoto = photosList[currentIndex]

  const toggleLike = (photoId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setLikedPhotos(prev => 
      prev.includes(photoId) 
        ? prev.filter(id => id !== photoId)
        : [...prev, photoId]
    )
  }

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photosList.length)
  }

  const prevPhoto = () => {
    setCurrentIndex((prev) => prev === 0 ? photosList.length - 1 : prev - 1)
  }

  return (
    <div className='flex items-center gap-4 py-2 pr-6 min-w-[320px]'>
        <hr className='h-10 w-px bg-amber-400/30'/>

      {/* Main Photo Display */}
      <div className="relative shrink-0">
        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentPhoto.id}
              src={currentPhoto.photoUrl}
              alt={currentPhoto.photoName}
              className='w-full h-full object-cover'
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            />
          </AnimatePresence>
        </div>
        {/* Photo gradient overlay */}
        <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-purple-400/10 to-pink-400/10 blur-xl -z-10" />
      </div>

      {/* Photo Info & Controls */}
      <div className="flex-1 flex flex-col gap-1">
        {/* Photo Info & Like */}
        <div className="flex items-start justify-between">
          <div className='flex gap-3'>
            <h3 className="text-xs font-semibold text-gray-300">{currentPhoto.photoName}</h3>
            <p className="text-xs text-gray-200 italic">({currentPhoto.date})</p>
          </div>
          <button 
            onClick={(e) => toggleLike(currentPhoto.id, e)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1 hover:scale-110 transform duration-150"
          >
            <Heart 
              size={14} 
              className={likedPhotos.includes(currentPhoto.id) ? 'fill-red-500 text-red-500' : ''}
            />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="flex gap-1.5 overflow-hidden">
          {photosList.map((photo, index) => (
            <button
              key={photo.id}
              onClick={() => setCurrentIndex(index)}
              className={`w-8 h-8 rounded-lg overflow-hidden transition-all duration-200 ${
                index === currentIndex 
                  ? 'ring-2 ring-blue-500 scale-110' 
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <img 
                src={photo.photoUrl} 
                alt={photo.photoName}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={prevPhoto}
              className="text-gray-200 hover:text-gray-400 transition-colors hover:scale-110 transform duration-150"
            >
              <ChevronLeft size={24} />
            </button>
            
            <span className="text-sm text-gray-400 font-medium">
              {currentIndex + 1} / {photosList.length}
            </span>
            
            <button 
              onClick={nextPhoto}
              className="text-gray-200 hover:text-gray-400 transition-colors hover:scale-110 transform duration-150"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <span className="text-xs text-gray-400">
            {likedPhotos.length} favorited
          </span>
        </div>
      </div>
    </div>
  )
}

export default PhotosPreview

const photosList = [
  {
    id: 1,
    photoUrl: '/images/sunsetbeach.jpeg',
    photoName: 'Sunset Beach',
    date: 'Today'
  },
  {
    id: 2,
    photoUrl: '/images/citylights.jpeg',
    photoName: 'City Lights',
    date: 'Yesterday'
  },
  {
    id: 3,
    photoUrl: '/images/mountainview.jpeg',
    photoName: 'Mountain View',
    date: '2 days ago'
  },
  {
    id: 4,
    photoUrl: '/images/coffeetime.jpeg',
    photoName: 'Coffee Time',
    date: '3 days ago'
  },
  {
    id: 5,
    photoUrl: '/images/portrait.jpeg',
    photoName: 'Portrait',
    date: '1 week ago'
  },
  {
    id: 6,
    photoUrl: '/images/naturewalk.jpeg',
    photoName: 'Nature Walk',
    date: '1 week ago'
  },
]