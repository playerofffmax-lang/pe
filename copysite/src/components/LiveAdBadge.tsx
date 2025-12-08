export default function LiveAdBadge() {
  const handleClick = () => {
    window.open('https://dmwinn.xyz/', '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed top-4 right-4 z-[1002] cursor-pointer transition-transform hover:scale-105"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label="Visit DmWin Game"
    >
      <div className="p-2">
        <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden border-2 relative mb-4 border-red-500 animate-pulse-ring">
          <div className="absolute top-0 w-10 flex justify-center z-10">
            <div
              className="font-bold text-center rounded-b select-none bg-red-500 text-white px-2"
              style={{ fontSize: '0.4em', lineHeight: 1, padding: '2px' }}
            >
              LIVE
            </div>
          </div>
          <img
            loading="eager"
            src="/ads.webp"
            alt="DmWin Game"
            className="min-h-[40px] min-w-[40px] object-cover"
          />
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(239, 68, 68, 0);
          }
        }

        .animate-pulse-ring {
          animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
