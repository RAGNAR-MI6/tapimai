const Svg = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
)
export const Chat = () => <Svg><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21z" /><path d="M9 9c0 3.5 2.5 6 6 6l1-1.8-2.3-1-1 1c-1.2-.4-2.1-1.3-2.5-2.5l1-1-1-2.3L8.9 8z" /></Svg>
export const Phone = () => <Svg><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Svg>
export const Check = () => <Svg><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
export const Menu = () => <Svg><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
export const Close = () => <Svg><path d="M6 6l12 12M18 6L6 18" /></Svg>
export const Pin = () => <Svg><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Svg>
