import { useState } from "react";
import { useNavigate } from "react-router";

export default function StartScreen() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleFlowerClick = () => {
    if (!isDragging) {
      navigate("/messages");
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setDragStart({ x: touch.clientX, y: touch.clientY });
    setIsDragging(false);
  };

  const handleTouchMove = () => {
    setIsDragging(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    const deltaX = Math.abs(touch.clientX - dragStart.x);
    const deltaY = Math.abs(touch.clientY - dragStart.y);

    if (deltaX > 50 || deltaY > 50) {
      navigate("/messages");
    }
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-accent to-secondary p-4 overflow-hidden relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-accent rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full animate-fade-in">
        <div className="text-center">
          <h1 className="text-4xl max-sm:text-3xl font-bold gradient-text mb-4">
            Get Well Soon Husna
          </h1>
          <p className="text-lg max-sm:text-base text-foreground/80 font-medium">
            Husna swipe or click the pink flower
          </p>
        </div>

        <div
          className={`cursor-pointer transition-transform hover:scale-110 active:scale-95 ${isDragging ? "" : "animate-float"}`}
          onClick={handleFlowerClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative">
            <div className="absolute inset-0 pink-glow rounded-full" />
            <img
              src="https://miaoda-site-img.s3cdn.medo.dev/images/87b19a80-a1f0-4f90-a0a6-9ecb29790bfb.jpg"
              alt="Pink flower"
              className="w-64 h-64 max-sm:w-48 max-sm:h-48 object-cover rounded-full shadow-2xl"
              draggable={false}
            />
          </div>
        </div>

        <div className="flex gap-2 items-center text-muted-foreground">
          <div className="text-2xl animate-slide-in">👉</div>
          <span className="text-sm max-sm:text-xs">Tap or swipe to continue</span>
        </div>
      </div>

      <div className="absolute bottom-8 text-center text-xs text-muted-foreground">
        <p>Made with 💕 for Husna</p>
      </div>
    </div>
  );
}
