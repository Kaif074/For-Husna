import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";

const messages = [
  {
    text: "Get well soon Husna💕",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/87b19a80-a1f0-4f90-a0a6-9ecb29790bfb.jpg",
  },
  {
    text: "All Izz Well Husna ji❤️‍🩹",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/59274a3e-5b61-45a8-8163-7083872ed47d.jpg",
  },
  {
    text: "Haar kar jeetne waale ko baazigar kehte hai (jeeto uss bhukhar sa aap baazigar ho)💝",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/c9e8e4cb-353a-4860-a9c8-9b8060132c79.jpg",
  },
  {
    text: "Babu moshai, zindagi badi honi chahiye, lambhi nahi💖 (chota tho aap ho but)",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/0903537d-ecf2-4f3b-a07d-4c3392180dfc.jpg",
  },
  {
    text: "Tension lene ka nahi, sirf dene ka!(give that tension to your bhukhar)",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/59274a3e-5b61-45a8-8163-7083872ed47d.jpg",
  },
  {
    text: "Get well soon Sundi💔",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/c9e8e4cb-353a-4860-a9c8-9b8060132c79.jpg",
  },
  {
    text: "Utha le re baba... Jaldi utha le (Husna ko nahi uski bhukar ko utha la)",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/0903537d-ecf2-4f3b-a07d-4c3392180dfc.jpg",
  },
  {
    text: "Bade bade shehron mein aisi chhoti chhoti baatein hoti rehti hain, Senorita. (aur chota logo ko bhukar bhi hoti hai😢)",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/59274a3e-5b61-45a8-8163-7083872ed47d.jpg",
  },
  {
    text: "Inshallah you will come out at the other end, all well❣️",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/87b19a80-a1f0-4f90-a0a6-9ecb29790bfb.jpg",
  },
];

export default function MessageScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTapHint, setShowTapHint] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTapHint(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleTap = () => {
    if (currentIndex < messages.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(currentIndex + 1);
      setShowTapHint(false);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const currentMessage = messages[currentIndex];
  const isLastMessage = currentIndex === messages.length - 1;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-accent to-secondary p-4 overflow-hidden relative"
      onClick={handleTap}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-secondary rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl w-full">
        <div className="text-center mb-4 animate-fade-in">
          <div className="inline-block bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
            <span className="text-sm font-medium text-muted-foreground">
              Message {currentIndex + 1} of {messages.length}
            </span>
          </div>
        </div>

        <div
          key={currentIndex}
          className="w-full animate-fade-in"
          style={{ animationDuration: "0.5s" }}
        >
          <Card className="overflow-hidden bg-card/90 backdrop-blur-sm border-2 border-primary/20 shadow-2xl">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={currentMessage.image}
                alt={`Message ${currentIndex + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            </div>
            <div className="p-6 xl:p-8">
              <p className="text-xl max-sm:text-lg font-semibold text-foreground leading-relaxed text-center">
                {currentMessage.text}
              </p>
            </div>
          </Card>
        </div>

        {showTapHint && !isLastMessage && (
          <div className="flex items-center gap-2 text-muted-foreground bg-card/60 backdrop-blur-sm px-4 py-2 rounded-full animate-fade-in">
            <span className="text-sm max-sm:text-xs">Tap anywhere to continue</span>
            <span className="text-lg animate-pulse">👆</span>
          </div>
        )}

        {isLastMessage && (
          <div className="text-center mt-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="bg-primary/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-primary/30">
              <p className="text-2xl max-sm:text-xl font-bold gradient-text mb-2">
                We love you, Husna! 💕
              </p>
              <p className="text-sm text-muted-foreground">
                Get well soon and come back stronger! ✨
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-2 mt-4">
          {messages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-primary w-8"
                  : index < currentIndex
                    ? "bg-primary/60"
                    : "bg-muted"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
