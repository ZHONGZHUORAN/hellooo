import { useCustomCursor } from '@/hooks/useCustomCursor';

export function CustomCursor() {
  const { position, isVisible, isClicking, cursorType } = useCustomCursor();

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[100] transition-transform duration-75"
      style={{
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${isClicking ? 0.8 : 1})`,
      }}
    >
      {cursorType === 'hand' ? (
        <div className="text-2xl select-none" style={{ filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.5))' }}>
          👆
        </div>
      ) : (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          className="drop-shadow-lg"
        >
          <defs>
            <linearGradient id="bladeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b0000" />
              <stop offset="50%" stopColor="#ff2222" />
              <stop offset="100%" stopColor="#8b0000" />
            </linearGradient>
          </defs>
          
          <line
            x1="4"
            y1="28"
            x2="28"
            y2="4"
            stroke="url(#bladeGradient)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          <line
            x1="28"
            y1="4"
            x2="24"
            y2="8"
            stroke="#4a4a4a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          <line
            x1="26"
            y1="6"
            x2="30"
            y2="2"
            stroke="#6a6a6a"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          
          <ellipse
            cx="8"
            cy="24"
            rx="4"
            ry="3"
            fill="#2a2a2a"
          />
          
          <ellipse
            cx="6"
            cy="25"
            rx="2"
            ry="1.5"
            fill="#4a4a4a"
          />
        </svg>
      )}
    </div>
  );
}
