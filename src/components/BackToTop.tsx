import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

/** Floating back-to-top button (bottom-left so it never collides with the chatbot). */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotionPreference();
  const { m } = useLocale();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
          aria-label={m.layout.backToTop}
          className="fixed bottom-4 start-4 sm:bottom-6 sm:start-6 z-40 p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full glass-card text-primary shadow-xl hover:border-primary/40 transition-colors pb-safe"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
