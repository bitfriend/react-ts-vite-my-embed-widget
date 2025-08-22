import React from 'react'
import ReactDOM from 'react-dom/client'
import { MyWidget, WidgetProps } from './MyWidget'

export interface WidgetConfig extends WidgetProps {
  containerId?: string
  container?: HTMLElement
}

export class MyReactWidget {
  static init(config: WidgetConfig = {}) {
    const {
      containerId = 'my-widget-container',
      container,
      ...widgetProps
    } = config

    let targetContainer: HTMLElement

    if (container) {
      targetContainer = container
    } else {
      let existingContainer = document.getElementById(containerId)
      if (!existingContainer) {
        existingContainer = document.createElement('div')
        existingContainer.id = containerId
        document.body.appendChild(existingContainer)
      }
      targetContainer = existingContainer
    }

    const root = ReactDOM.createRoot(targetContainer)
    root.render(React.createElement(MyWidget, widgetProps))

    return {
      unmount: () => {
        root.unmount()
        if (!container && targetContainer.parentNode) {
          targetContainer.parentNode.removeChild(targetContainer)
        }
      },
      update: (newProps: WidgetProps) => {
        root.render(React.createElement(MyWidget, { ...widgetProps, ...newProps }))
      }
    }
  }
}

// Global export for UMD
if (typeof window !== 'undefined') {
  ;(window as any).MyReactWidget = MyReactWidget
}

export default MyReactWidget