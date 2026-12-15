import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type ChatMessage = {
  id: string;
  name: string;
  content: string;
  created_at: string;
};

const NAME_KEY = "atrip_chat_name";
const MAX_LEN = 500;

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const CommunityChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [nameDraft, setNameDraft] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !supabase) return;

    let cancelled = false;

    const load = async () => {
      const { data, error: fetchError } = await supabase
        .from("community_chat")
        .select("id, name, content, created_at")
        .order("created_at", { ascending: true })
        .limit(100);
      if (!cancelled && !fetchError && data) setMessages(data);
    };

    const channel = supabase
      .channel("community-chat")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "community_chat" },
        (payload) => {
          const msg = payload.new as ChatMessage;
          setMessages((prev) =>
            prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]
          );
        }
      )
      .subscribe();

    load();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  const send = async () => {
    if (!supabase || sending) return;
    const trimmed = draft.trim().slice(0, MAX_LEN);
    const sender = name.trim().slice(0, 40);
    if (!trimmed || !sender) return;

    setSending(true);
    setError(null);
    const { error: insertError } = await supabase
      .from("community_chat")
      .insert({ name: sender, content: trimmed });
    setSending(false);

    if (insertError) {
      setError("No se pudo enviar. Inténtalo de nuevo.");
      return;
    }
    setDraft("");
  };

  const confirmName = () => {
    const clean = nameDraft.trim().slice(0, 40);
    if (!clean) return;
    setName(clean);
    localStorage.setItem(NAME_KEY, clean);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-[calc(100vw-2.5rem)] sm:w-96 h-[28rem] rounded-2xl border border-gold/25 bg-background/95 backdrop-blur-xl shadow-2xl shadow-background/60 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-card/60">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gold" />
                <div>
                  <p className="text-sm font-medium text-foreground leading-none">Comunidad A Trip</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Chat en vivo de la DAO</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {!isSupabaseConfigured ? (
              <div className="flex-1 flex items-center justify-center px-6 text-center">
                <p className="text-xs text-muted-foreground">Chat no disponible ahora mismo. Inténtalo más tarde.</p>
              </div>
            ) : !name ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6">
                <p className="text-xs text-muted-foreground text-center">Elige un nombre para entrar al chat de la comunidad.</p>
                <div className="flex w-full gap-2">
                  <input
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && confirmName()}
                    maxLength={40}
                    placeholder="Tu nombre"
                    className="flex-1 h-10 rounded-full bg-secondary/50 border border-border/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    onClick={confirmName}
                    className="h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold neon-glow hover:opacity-90 transition-opacity"
                  >
                    Entrar
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
                  {messages.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center pt-8">
                      Aún no hay mensajes. ¡Estrena el chat!
                    </p>
                  )}
                  {messages.map((m) => (
                    <div key={m.id} className="max-w-[85%]">
                      <p className="text-[10px] font-mono-tech text-gold mb-0.5">
                        {m.name} · {formatTime(m.created_at)}
                      </p>
                      <p className="rounded-xl rounded-tl-sm bg-secondary/60 border border-border/40 px-3 py-2 text-xs text-foreground break-words">
                        {m.content}
                      </p>
                    </div>
                  ))}
                </div>
                {error && <p className="px-4 pb-1 text-[10px] text-rose-400">{error}</p>}
                <div className="p-3 border-t border-border/50 flex gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    maxLength={MAX_LEN}
                    placeholder="Escribe un mensaje…"
                    className="flex-1 h-10 rounded-full bg-secondary/50 border border-border/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    onClick={send}
                    disabled={sending || !draft.trim()}
                    aria-label="Enviar mensaje"
                    className="w-10 h-10 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center neon-glow hover:opacity-90 transition-opacity disabled:opacity-40"
                  >
                    <Send size={15} />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold neon-glow hover:opacity-90 transition-opacity shadow-lg"
      >
        <MessageCircle size={17} />
        Chat comunidad
      </button>
    </div>
  );
};

export default CommunityChat;
