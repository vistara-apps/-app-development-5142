import React, { useState, useRef, useEffect } from 'react'
import { clsx } from 'clsx'

export default function ActionMenu({ children, items }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {children}
      </div>
      
      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-48 rounded-md bg-surface shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {items.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.action()
                  setIsOpen(false)
                }}
                className={clsx(
                  'flex w-full items-center gap-x-2 px-4 py-2 text-sm hover:bg-gray-50 transition-colors text-left',
                  item.destructive ? 'text-red-600' : 'text-text-primary'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}