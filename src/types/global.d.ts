export {}

declare global {
  interface Window {
    MyReactWidget: typeof import('./widget').MyReactWidget
  }
}