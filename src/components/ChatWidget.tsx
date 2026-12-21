import { Suspense, useEffect, useState } from "react";
import { lazyWithReload } from "@/lib/chunkReload";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import ResponsiveImage from "./ResponsiveImage";
import { chatUi, initialChatLocale } from "@/data/chatUi";
import { useLocale } from "@/i18n/LocaleProvider";

const loadChat = () => import("./IbrahimChatbot");
const Chat = lazyWithReload(loadChat);

/** Load the conversation UI only when wanted; preserve its state after closing. */
const ChatWidget = () => {
  const [opened, setOpened] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const { locale: pageLocale } = useLocale();
  const [locale, setLocale] = useState(() => initialChatLocale(pageLocale));
  // Until a conversation starts, the launcher follows the page language.
  useEffect(() => { if (!opened) setLocale(initialChatLocale(pageLocale)); }, [pageLocale, opened]);
  const ui = chatUi[locale];
  // A failed preload is retried (with the reload fallback) when the chat actually renders.
  const preload = () => { loadChat().then(() => setReady(true), () => setReady(true)); };
  const open = () => { setOpened(true); setIsOpen(true); preload(); };
  return <>
    {(!isOpen || !ready) && <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-50 pb-safe">
      <motion.button type="button" onClick={open} onPointerEnter={preload} onFocus={preload}
        aria-label={ui.launcher} aria-controls="portfolio-chat" aria-expanded={isOpen} aria-busy={isOpen && !ready}
        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 px-4 py-3 min-h-[52px] rounded-full bg-primary text-primary-foreground shadow-xl border border-primary/30">
        <ResponsiveImage src="/assets/profile-main.jpg" alt="" sizes="28px" className="w-7 h-7 rounded-full object-cover border border-primary-foreground/20" />
        <span dir={locale === "ar" ? "rtl" : "ltr"} className="font-semibold text-sm hidden sm:inline">{isOpen && !ready ? ui.opening : ui.launcher}</span>
        <Sparkles className="w-4 h-4" aria-hidden="true" />
      </motion.button>
    </div>}
    {opened && <Suspense fallback={null}><Chat isOpen={isOpen} onClose={() => setIsOpen(false)} onLocaleChange={setLocale} /></Suspense>}
  </>;
};
export default ChatWidget;
