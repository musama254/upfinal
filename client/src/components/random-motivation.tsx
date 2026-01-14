import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Cat, Dog, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";

const MOTIVATIONS = [
  { message: "You are capable of amazing things.", icon: Dog },
  { message: "Your potential is endless.", icon: Cat },
  { message: "Every small step counts.", icon: Flame },
  { message: "You are stronger than you think.", icon: Dog },
  { message: "Focus on the good.", icon: Cat },
  { message: "You've got this!", icon: Flame },
  { message: "Believe in yourself.", icon: Dog },
  { message: "Make today wonderful.", icon: Cat },
  { message: "Your progress matters.", icon: Flame },
  { message: "Stay positive, stay fighting.", icon: Dog },
];

export function RandomMotivation() {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [AnimalIcon, setAnimalIcon] = useState<any>(Dog);
  const { t } = useLanguage();

  useEffect(() => {
    const showRandomly = () => {
      // Show every 30-60 seconds randomly
      const delay = Math.random() * 30000 + 30000;
      const timeout = setTimeout(() => {
        const randomItem = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];
        setMessage(randomItem.message);
        setAnimalIcon(() => randomItem.icon);
        setIsVisible(true);
        
        // Auto hide after 8 seconds
        setTimeout(() => setIsVisible(false), 8000);
        
        // Schedule next one
        showRandomly();
      }, delay);
      
      return () => clearTimeout(timeout);
    };

    const cleanup = showRandomly();
    return () => cleanup && cleanup();
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed right-4 bottom-24 z-[110] max-w-[280px]"
        >
          <div className="bg-primary text-primary-foreground p-4 rounded-2xl shadow-2xl border border-primary-foreground/20 flex flex-col gap-2 relative group overflow-hidden">
            {/* Animated background decoration */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -right-4 -top-4 opacity-10"
            >
              <AnimalIcon size={80} />
            </motion.div>

            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <AnimalIcon className="h-6 w-6 text-yellow-300 animate-bounce" />
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                  {AnimalIcon === Dog ? "Puppy Power!" : AnimalIcon === Cat ? "Kitty Comfort!" : "Dragon Drive!"}
                </span>
              </div>
              <button 
                onClick={() => setIsVisible(false)}
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <p className="font-medium text-lg leading-tight pr-4">
              {message}
            </p>
            
            <div className="h-1 bg-primary-foreground/20 w-full rounded-full mt-2 overflow-hidden">
              <motion.div 
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 8, ease: "linear" }}
                className="h-full bg-primary-foreground/60"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
