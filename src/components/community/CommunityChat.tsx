import { useEffect, useRef, useState, useCallback } from "react";
import { Bot, Send, X, Users, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, isSupabaseConfigured, ensureSession } from "@/lib/supabase";
import { streamAitorChat, getLocalAitorReply, type AitorMessage } from "@/lib/aitor";

type Tab = "aitor" | "community";

type AitorMsg = { role: "user" | "assistant"; content: string };

type ChatMessage = {
  id: string;
  name: string;
  content: string;
  avatar: string;
  created_at: string;
};

const NAME_KEY = "atrip_chat_name";
const AVATAR_KEY = "atrip_chat_avatar";
const MAX_LEN = 500;

const AVATARS = ["🛸", "🚀", "🌍", "✈️", "🏝️", "🧳", "🌋", "🐧", "🦉", "🐙", "🦋", "⭐"];
const MAX_AVATAR_LEN = 8;

const AITOR_WELCOME: AitorMsg = {
  role: "assistant",
  content:
    "Hola, soy Aitor, la IA de AlienFlowSpace. Pregúntame sobre viajes, destinos, presupuestos o la DAO.",
};

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const CommunityChat = () => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("aitor");

  // Shared identity (name + avatar) for the community room
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [nameDraft, setNameDraft] = useState(() => localStorage.getItem(NAME_KEY) || "");
  const [avatar, setAvatar] = useState(() => localStorage.getItem(AVATAR_KEY) || "🛸");

  // Aitor state
  const [aitorMessages, setAitorMessages] = useState<AitorMsg[]>([]);
  const [aitorLoaded, setAitorLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const sessionIdRef = useRef<string | null>(null);

  // Community state
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Aitor history (persisted per session)
  useEffect(() => {
    if (!open || aitorLoaded || tab !== "aitor") return;
    let cancelled = false;
    (async () => {
      try {
        if (!isSupabaseConfigured || !supabase) {
          setAitorMessages([AITOR_WELCOME]);
          setAitorLoaded(true);
          return;
        }
        sessionIdRef.current = await ensureSession();
        const { data, error: fetchError } = await supabase
          .from("aitor_messages")
          .select("role, content")
          .eq("session_id", sessionIdRef.current)
          .order("created_at", { ascending: true })
          .limit(50);
        if (cancelled) return;
        if (fetchError) throw fetchError;
        setAitorMessages(data && data.length > 0 ? (data as AitorMsg[]) : [AITOR_WELCOME]);
      } catch {
        if (!cancelled) setAitorMessages([AITOR_WELCOME]);
      } finally {
        if (!cancelled) setAitorLoaded(true);
      }
    })();
    return () => { cancelled = true; };
  }, [open, aitorLoaded, tab]);

  // Community realtime
  useEffect(() => {
    if (!open || !supabase || tab !== "community") return;
    let cancelled = false;

    (async () => {
      const { data, error: fetchError } = await supabase!
        .from("community_chat")
        .select("id, name, content, avatar, created_at")
        .order("created_at", { ascending: true })
        .limit(100);
      if (!cancelled && !fetchError && data) setMessages(data);
    })();

    const channel = supabase!
      .channel("community-chat")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "community_chat" },
        (payload) => {
          const msg = payload.new as ChatMessage;
          setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase!.removeChannel(channel);
    };
  }, [open, tab]);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
      const id = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(id);
    }
  }, [messages, aitorMessages, open, tab]);

  const sendAitor = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setLoading(true);

    const history: AitorMessage[] = [
      ...aitorMessages.filter((m) => m.role === "user" || m.content),
      { role: "user", content: text },
    ];
    setAitorMessages([...history, { role: "assistant", content: "" }]);

    try {
      await streamAitorChat(history, (chunk) => {
        setAitorMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last?.role === "assistant") {
            copy[copy.length - 1] = { ...last, content: last.content + chunk };
          }
          return copy;
        });
      });
    } catch {
      const reply = getLocalAitorReply(text);
      for (const word of reply.split(" ")) {
        setAitorMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last?.role === "assistant") {
            copy[copy.length - 1] = { ...last, content: (last.content ? last.content + " " : "") + word };
          }
          return copy;
        });
        await new Promise((r) => setTimeout(r, 18));
      }
    } finally {
      setLoading(false);
    }
  }, [input, loading, aitorMessages]);

  const sendCommunity = async () => {
    if (!supabase || sending) return;
    const trimmed = input.trim().slice(0, MAX_LEN);
    const sender = name.trim().slice(0, 40);
    if (!trimmed || !sender) return;

    setSending(true);
    setError(null);
    const { error: insertError } = await supabase
      .from("community_chat")
      .insert({ name: sender, content: trimmed, avatar: avatar.slice(0, MAX_AVATAR_LEN) });
    setSending(false);

    if (insertError) {
      setError("No se pudo enviar. Inténtalo de nuevo.");
      return;
    }
    setInput("");
  };

  const confirmName = () => {
    const clean = nameDraft.trim().slice(0, 40);
    if (!clean) return;
    setName(clean);
    localStorage.setItem(NAME_KEY, clean);
    localStorage.setItem(AVATAR_KEY, avatar);
  };

  const changeAvatar = (a: string) => {
    setAvatar(a);
    localStorage.setItem(AVATAR_KEY, a);
  };

  const send = tab === "aitor" ? sendAitor : sendCommunity;
  const canSend = tab === "aitor" ? !loading && input.trim() : !sending && input.trim() && name.trim();

  return (
    <>
      {/* Bubble */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full neon-glow bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform duration-200"
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] sm:w-[400px] h-[560px] max-h-[calc(100vh-8rem)] rounded-3xl overflow-hidden glass border-gold/20 shadow-2xl shadow-gold/10 flex flex-col"
          >
            {/* Header with tabs */}
            <div className="px-3 pt-3 border-b border-border/50 bg-background/60 backdrop-blur-xl">
              <div className="flex items-center justify-between px-1 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    {tab === "aitor" ? <Bot size={16} className="text-primary" /> : <Users size={16} className="text-gold" />}
                  </div>
                  <div>
                    <p className="font-editorial text-sm text-foreground leading-none">
                      {tab === "aitor" ? "Aitor" : "Comunidad A Trip"}
                    </p>
                    <p className="font-mono-tech text-[9px] tracking-wider uppercase text-gold mt-0.5">
                      {tab === "aitor" ? "IA de AlienFlowSpace · en línea" : "Chat en vivo de la DAO"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="Cerrar chat"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="flex gap-1">
                {([
                  { id: "aitor" as Tab, label: "Aitor IA", icon: Bot },
                  { id: "community" as Tab, label: "Comunidad", icon: Users },
                ]).map((tb) => (
                  <button
                    key={tb.id}
                    onClick={() => { setTab(tb.id); setError(null); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 pb-2.5 pt-1 text-[11px] font-mono-tech uppercase tracking-[0.15em] border-b-2 transition-colors ${
                      tab === tb.id
                        ? "border-gold text-gold"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <tb.icon size={12} /> {tb.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Aitor tab */}
            {tab === "aitor" && (
              <div className="flex-1 flex flex-col min-h-0">
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                  {aitorMessages.map((m, i) => (
                    <div
                      key={i}
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "ml-auto bg-primary text-primary-foreground rounded-br-sm"
                          : "mr-auto bg-secondary/70 text-foreground rounded-bl-sm font-editorial"
                      }`}
                    >
                      {m.content || (loading && i === aitorMessages.length - 1 ? "…" : m.content)}
                    </div>
                  ))}
                  {loading && aitorMessages[aitorMessages.length - 1]?.content === "" && (
                    <div className="mr-auto bg-secondary/70 px-3.5 py-2.5 rounded-2xl rounded-bl-sm w-fit">
                      <Bot size={16} className="animate-pulse text-primary" />
                    </div>
                  )}
                </div>
                <div className="p-3 border-t border-border/50 bg-background/60 backdrop-blur-xl">
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendAitor()}
                      placeholder="Escribe a Aitor..."
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-secondary/50 border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground"
                    />
                    <button
                      onClick={sendAitor}
                      disabled={loading || !input.trim()}
                      className="px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40 hover:bg-primary/90 transition-colors"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Community tab */}
            {tab === "community" && (
              <div className="flex-1 flex flex-col min-h-0">
                {!isSupabaseConfigured ? (
                  <div className="flex-1 flex items-center justify-center px-6 text-center">
                    <p className="text-xs text-muted-foreground">Chat no disponible ahora mismo. Inténtalo más tarde.</p>
                  </div>
                ) : !name ? (
                  <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
                    <p className="text-xs text-muted-foreground text-center">Elige tu nombre y avatar para entrar al chat de la comunidad.</p>
                    <div className="flex items-center gap-2 w-full justify-center">
                      <span className="w-11 h-11 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-xl">{avatar}</span>
                      <input
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && confirmName()}
                        maxLength={40}
                        placeholder="Tu nombre"
                        className="flex-1 h-10 rounded-full bg-secondary/50 border border-border/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div className="grid grid-cols-6 gap-1.5">
                      {AVATARS.map((a) => (
                        <button
                          key={a}
                          onClick={() => changeAvatar(a)}
                          className={`w-9 h-9 rounded-full text-lg flex items-center justify-center transition-colors ${
                            avatar === a ? "bg-primary/20 border border-primary/50" : "bg-secondary/40 border border-transparent hover:bg-secondary/70"
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={confirmName}
                      className="h-10 px-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold neon-glow hover:opacity-90 transition-opacity"
                    >
                      Entrar
                    </button>
                  </div>
                ) : (
                  <>
                    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
                      {messages.length === 0 && (
                        <p className="text-xs text-muted-foreground text-center pt-8">Aún no hay mensajes. ¡Estrena el chat!</p>
                      )}
                      {messages.map((m) => (
                        <div key={m.id} className="flex gap-2 max-w-[90%]">
                          <span className="w-7 h-7 shrink-0 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-sm mt-0.5">
                            {m.avatar || "🛸"}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-mono-tech text-gold mb-0.5">
                              {m.name} · {formatTime(m.created_at)}
                            </p>
                            <p className="rounded-xl rounded-tl-sm bg-secondary/60 border border-border/40 px-3 py-2 text-xs text-foreground break-words">
                              {m.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Identity switcher */}
                    <div className="px-4 pt-2 flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground">Eres</span>
                      <span className="w-6 h-6 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-xs">{avatar}</span>
                      <span className="text-[10px] font-medium text-foreground">{name}</span>
                      <button
                        onClick={() => { setName(""); setNameDraft(name); }}
                        className="ml-auto text-[10px] text-gold hover:underline"
                      >
                        Cambiar
                      </button>
                    </div>
                    {error && <p className="px-4 pt-1 text-[10px] text-rose-400">{error}</p>}
                    <div className="p-3 border-t border-border/50 flex gap-2">
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendCommunity()}
                        maxLength={MAX_LEN}
                        placeholder="Escribe un mensaje…"
                        className="flex-1 h-10 rounded-full bg-secondary/50 border border-border/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button
                        onClick={sendCommunity}
                        disabled={!canSend}
                        aria-label="Enviar mensaje"
                        className="w-10 h-10 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center neon-glow hover:opacity-90 transition-opacity disabled:opacity-40"
                      >
                        <Send size={15} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommunityChat;
