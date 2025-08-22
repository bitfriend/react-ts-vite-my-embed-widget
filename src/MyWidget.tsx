import React from 'react'

export interface WidgetProps {
  title?: string
  message?: string
  onButtonClick?: () => void
  className?: string
}

export const MyWidget: React.FC<WidgetProps> = ({
  title = 'My Widget',
  message = 'Hello from React Widget!',
  onButtonClick,
  className = ''
}) => {
  return (
    <div className={`widget-container ${className}`} style={{
      padding: '20px',
      border: '2px solid #007acc',
      borderRadius: '8px',
      backgroundColor: '#f0f8ff',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ color: '#007acc', margin: '0 0 15px 0' }}>{title}</h2>
      <p style={{ margin: '0 0 15px 0', color: '#333' }}>{message}</p>
      <button
        onClick={onButtonClick}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007acc',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Click Me
      </button>
    </div>
  )
}