import { useEffect, useState } from 'react'

const OPEN_HOUR = 8
const CLOSE_HOUR = 22
const TIMEZONE = 'Africa/Douala'

function getDoualaHour() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    hour: 'numeric',
    hour12: false,
  }).formatToParts(new Date())
  return Number(parts.find((p) => p.type === 'hour').value) % 24
}

function computeIsOpen() {
  const hour = getDoualaHour()
  return hour >= OPEN_HOUR && hour < CLOSE_HOUR
}

export function useOpenStatus() {
  const [isOpen, setIsOpen] = useState(computeIsOpen)

  useEffect(() => {
    const id = setInterval(() => setIsOpen(computeIsOpen()), 60000)
    return () => clearInterval(id)
  }, [])

  return isOpen
}
