import { useState, useRef, useCallback } from 'react'

interface SwipeGestureOptions {
  onSwipeLeft: () => void
  onSwipeRight: () => void
  threshold?: number
}

export function useSwipeGesture({ onSwipeLeft, onSwipeRight, threshold = 100 }: SwipeGestureOptions) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [rotation, setRotation] = useState(0)
  const startPos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })

  const handleStart = useCallback((clientX: number, clientY: number) => {
    setIsDragging(true)
    startPos.current = { x: clientX, y: clientY }
    currentPos.current = { x: clientX, y: clientY }
  }, [])

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!isDragging) return

    currentPos.current = { x: clientX, y: clientY }
    const deltaX = clientX - startPos.current.x
    const deltaY = clientY - startPos.current.y
    
    setDragOffset({ x: deltaX, y: deltaY })
    
    // Calculate rotation based on horizontal movement
    const rotationDegree = (deltaX / 10) * 0.5
    setRotation(Math.max(-15, Math.min(15, rotationDegree)))
  }, [isDragging])

  const handleEnd = useCallback(() => {
    if (!isDragging) return

    const deltaX = currentPos.current.x - startPos.current.x
    const deltaY = currentPos.current.y - startPos.current.y
    
    // Check if swipe distance exceeds threshold
    if (Math.abs(deltaX) > threshold) {
      if (deltaX > 0) {
        onSwipeRight()
      } else {
        onSwipeLeft()
      }
    }

    // Reset state
    setIsDragging(false)
    setDragOffset({ x: 0, y: 0 })
    setRotation(0)
  }, [isDragging, threshold, onSwipeLeft, onSwipeRight])

  // Mouse events
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    handleStart(e.clientX, e.clientY)
  }, [handleStart])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY)
  }, [handleMove])

  const handleMouseUp = useCallback(() => {
    handleEnd()
  }, [handleEnd])

  // Touch events
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    handleStart(touch.clientX, touch.clientY)
  }, [handleStart])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    handleMove(touch.clientX, touch.clientY)
  }, [handleMove])

  const handleTouchEnd = useCallback(() => {
    handleEnd()
  }, [handleEnd])

  const getCardStyle = () => {
    if (!isDragging) {
      return {
        transform: 'translate(0px, 0px) rotate(0deg)',
        transition: 'transform 0.3s ease-out'
      }
    }

    return {
      transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`,
      transition: 'none'
    }
  }

  const getOpacity = () => {
    if (!isDragging) return 1
    const distance = Math.abs(dragOffset.x)
    return Math.max(0.5, 1 - distance / 300)
  }

  return {
    isDragging,
    dragOffset,
    rotation,
    getCardStyle,
    getOpacity,
    handlers: {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
      onMouseLeave: handleMouseUp, // Handle mouse leaving the card
    }
  }
}