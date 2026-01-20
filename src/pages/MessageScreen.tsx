import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const messages = [
  {
    text: "Get well soon Husna💕",
    image: "https://miaoda-site-img.s3cdn.medo.dev/images/87b19a80-a1f0-4f90-a0a6-9ecb29790bfb.jpg",
  },
  {
    text: "All Izz Well Husna ji❤️‍🩹",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-923z3eivcfeo.png",
  },
  {
    text: "Haar kar jeetne waale ko baazigar kehte hai (jeeto uss bhukhar sa aap baazigar ho)💝",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-9240r18hwav4.png",
  },
  {
    text: "Babu moshai, zindagi badi honi chahiye, lambhi nahi💖 (chota tho aap ho but)",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-92419vz4n01s.png",
  },
  {
    text: "Tension lene ka nahi, sirf dene ka!(give that tension to your bhukhar)",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-9242e85vj18g.png",
  },
  {
    text: "Get well soon Sundi💔 (husna aap tiger ho)",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-9244p3glu680.png",
  },
  {
    text: "Utha le re baba... Jaldi utha le (Husna ko nahi uski bhukar ko utha la)",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-9249iq6io6bk.png",
  },
  {
    text: "Bade bade shehron mein aisi chhoti chhoti baatein hoti rehti hain, Senorita. (aur chota logo ko bhukar bhi hoti hai😢)",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-924a9wtuje2o.png",
  },
  {
    text: "Inshallah you will come out at the other end, all well❣️",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-924b78gn0kqo.png",
  },
  {
    text: "Fever please leave Husna alone (Bhaisahab Aap Convince Ho Gaye Ya Mai Aur Bolu?)😌",
    image: "https://miaoda-conversation-file.s3cdn.medo.dev/user-922zm5ufr9j4/conv-923ooyfptqf4/20260120/file-924delhe47b5.png",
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

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < messages.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(currentIndex + 1);
      setShowTapHint(false);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0 && !isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(currentIndex - 1);
      setShowTapHint(false);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handleScreenClick = (e: React.MouseEvent) => {
    const screenWidth = window.innerWidth;
    const clickX = e.clientX;
    
    // Left third of screen - previous
    if (clickX < screenWidth / 3) {
      handlePrevious(e);
    }
    // Right two-thirds of screen - next
    else {
      handleNext(e);
    }
  };

  const currentMessage = messages[currentIndex];
  const isLastMessage = currentIndex === messages.length - 1;
  const isFirstMessage = currentIndex === 0;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-accent to-secondary p-4 overflow-hidden relative"
      onClick={handleScreenClick}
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
            <span className="text-sm max-sm:text-xs">Tap left for previous, right for next</span>
            <span className="text-lg animate-pulse">👆</span>
          </div>
        )}

        {isLastMessage && (
          <div className="text-center mt-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="bg-primary/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-primary/30">
              <p className="text-2xl max-sm:text-xl font-bold gradient-text mb-2">
                Allah aapko shifaa aata kare 💕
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

      {/* Navigation Buttons */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-between px-8 z-20 max-w-2xl mx-auto">
        <Button
          onClick={handlePrevious}
          disabled={isFirstMessage}
          variant="secondary"
          size="icon"
          className={`rounded-full w-12 h-12 shadow-lg transition-opacity ${
            isFirstMessage ? "opacity-30" : "opacity-80 hover:opacity-100"
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button
          onClick={handleNext}
          disabled={isLastMessage}
          variant="secondary"
          size="icon"
          className={`rounded-full w-12 h-12 shadow-lg transition-opacity ${
            isLastMessage ? "opacity-30" : "opacity-80 hover:opacity-100"
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
