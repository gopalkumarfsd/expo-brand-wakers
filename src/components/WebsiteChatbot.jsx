"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronLeft,
  MoreVertical,
  Send,
  X,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"
).replace(/\/$/, "");
const CONTACT_PHONE = "917011130408";

const SERVICES = [
  "Exhibition Stand Design & Fabrication",
  "Graphic Design & Brand Identity",
  "Web, Social Media & Digital Branding",
];

const SERVICE_GUIDES = [
  {
    id: "exhibition",
    label: SERVICES[0],
    description:
      "Creative exhibition spaces from concept and 3D design to fabrication, branding and installation.",
    question: "How does exhibition stand fabrication work?",
    followUp: "What are you planning for your next event?",
    detailNextQuestion: "Do you know the booth dimensions or event dates yet?",
    topics: [
      {
        label: "Custom Stand Design",
        keywords: ["custom", "booth", "exhibition design", "कस्टम", "बूथ"],
        answer: "Unique designs tailored to your brand and objectives.",
      },
      {
        label: "Modular Stand Design",
        keywords: ["modular", "reusable", "मॉड्यूलर"],
        answer: "Flexible, reusable and cost-effective solutions.",
      },
      {
        label: "Stand Fabrication & Construction",    
        keywords: ["fabrication", "construction", "build", "बनाना", "निर्माण"],
        answer: "High-quality fabrication with precise execution.",
      },
    ],
    detailResponse:
      "For an exhibition stand, useful details include the event name and city, booth dimensions, event date, and any design ideas. Share whatever you know—our team can help with the rest.",
    answer:
      "We provide end-to-end exhibition services including 3D stand design, custom fabrication, modular exhibition stands, graphics production, AV integration, and complete show management.",
  },
  {
    id: "branding",
    label: SERVICES[1],
    description:
      "We build strong visual identities through logo design, brand systems, brochures, catalogues, presentations, packaging and complete creative communication.",
    question: "What is included in brand identity design?",
    followUp: "What would you like to create or improve?",
    detailNextQuestion: "Do you already have brand materials or a style in mind?",  
    topics: [
      {
        label: "Logo Design",
        keywords: ["logo", "लोगो"],
        answer: "We can create a distinctive logo that fits your brand and works across your materials.",
      },
      {
        label: "Marketing Collateral",
        keywords: ["brochure", "catalogue", "catalog", "presentation", "marketing material", "ब्रॉशर", "कैटलॉग"],
        answer: "We design brochures, catalogues and other marketing materials to present your brand clearly and consistently.",
      },
      {
        label: "Packaging Design",
        keywords: ["packaging", "package", "पैकेजिंग"],
        answer: "We can develop packaging visuals that make your product and brand stand out.",
      },
    ],
    detailResponse:
      "For branding or design work, tell us which items you need—such as a logo, brochure, or packaging—and share any existing brand materials or style preferences.",
    answer:
      "We build strong visual identities through logo design, brand systems, brochures, catalogues, presentations, packaging and complete creative communication.",
  },
  {
    id: "digital",
    label: SERVICES[2],
    description:
      "Digital experiences, websites and social media creatives that keep your brand consistent and connected.",
    question: "Can you help with website and social media?",
    followUp: "What would you like help with online?",
    detailNextQuestion: "Do you have a current website or social profile to share?",
    topics: [
      { label: "Website Design & Development", keywords: ["website", "web site", "web development", "वेबसाइट"], answer: "Modern, responsive and SEO-friendly websites tailored to your business." },
      { label: "Social Media Strategy & Management", keywords: ["social media", "instagram", "facebook", "सोशल मीडिया"], answer: "Engaging content, consistent branding and growth-focused strategies." },
      { label: "Content Creation (Static & Video)", keywords: ["content", "reel", "video", "वीडियो"], answer: "High-quality creatives, reels, motion graphics and branded content." },
    ],
    detailResponse:
      "For digital support, tell us whether you need a website, social media help, or content creation. If you have a current site or social profile, you can share it too.",
    answer:
      "Digital experiences, websites and social media creatives that keep your brand consistent and connected.",
  },
];

const STARTER_REPLIES = [
  ...SERVICE_GUIDES.map((service) => ({
    id: `service:${service.id}`,
    label: service.label,
  })),
  { id: "quote", label: "How can I get a project quotation?" },
];



const QUOTATION_ANSWER =
  "To prepare a useful quotation, tell us about your goals, required deliverables, timeline, and budget if you have one.";

const EXIT_PROMPT_KEY = "expoBrandWakersExitPromptShownV2";

/* =========================================================
   LOCAL TIME GREETING
========================================================= */

function getLocalGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return "Good morning! ☀️";
  if (hour >= 12 && hour < 17) return "Good afternoon! 🌤️";
  if (hour >= 17 && hour < 22) return "Good evening! 🌙";

  return "Hello! 🌙";
}

/* =========================================================
   SESSION STORAGE HELPERS
========================================================= */

function hasExitPromptBeenShown() {
  try {
    return sessionStorage.getItem(EXIT_PROMPT_KEY) === "true";
  } catch {
    return false;
  }
}

function markExitPromptAsShown() {
  try {
    sessionStorage.setItem(EXIT_PROMPT_KEY, "true");
  } catch {
    // Chatbot should continue working if session storage is unavailable.
  }
}

/* =========================================================
   SOUND GENERATOR — WEB AUDIO API
========================================================= */

const playSound = (type = "pop") => {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();     

    osc.connect(gain); 
    gain.connect(audioCtx.destination);
    
    if (type === "pop") {
      osc.type = "sine";

      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        1200,
        audioCtx.currentTime + 0.08,
      );

      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.01,
        audioCtx.currentTime + 0.08,
      );

      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } else if (type === "receive") {
      osc.type = "triangle";

      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.setValueAtTime(
        880,
        audioCtx.currentTime + 0.06,
      );

      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.01,
        audioCtx.currentTime + 0.15,
      );

      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    }

    osc.onended = () => {
      void audioCtx.close().catch(() => {});
    };
  } catch (error) {
    console.warn("Audio play error:", error);
  }
};

/* =========================================================
   FORMATTED MESSAGE TEXT
========================================================= */

function FormattedText({ text }) {
  if (!text) return null;

  const parts = text.split(/(\*\*.*?\*\*)/g);

  return (
    <span>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong
              key={index}
              className="font-bold text-[#3d3d3d]"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }

        return part;
      })}
    </span>
  );
}

/* =========================================================
   CHAT MESSAGE
========================================================= */

function ChatMessage({
  message,
  isLatestUserMessage,
  userMessageRef,   
  onAction,
  t,
}) {
  const isUser = message.role === "user";

  return ( 
    <div
      ref={isLatestUserMessage ? userMessageRef : null}
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >                     
      <div
        className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[13px] font-medium leading-relaxed shadow-xs sm:text-[14px] ${
          isUser
            ? "rounded-br-xs bg-[#ef4f25] text-white"
            : "rounded-bl-xs border border-[#e5e5e7] bg-white text-[#3d3d3d]"
        }`}
      >
        <FormattedText text={message.text} />
        {message.actions?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.actions.map((action) =>
              action.type === "enquiry" ? (
                <button
                  key={action.type}
                  type="button"
                  onClick={() => onAction(action.type)}
                  className="rounded-full border border-[#ef4f25]/35 bg-[#ef4f25]/[0.06] px-3 py-2 text-[11px] font-bold text-[#ef4f25] transition hover:bg-[#ef4f25]/15"
                >
                  {t(action.label)}
                </button>
              ) : (
                <a
                  key={action.type}
                  href={
                    action.type === "whatsapp"
                      ? `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(t("Hello Expo Brand Wakers, I would like to discuss a project with you."))}`
                      : `tel:+${CONTACT_PHONE}`
                  }
                  target={action.type === "whatsapp" ? "_blank" : undefined}
                  rel={action.type === "whatsapp" ? "noopener noreferrer" : undefined}
                  className="rounded-full border border-[#ef4f25]/35 bg-[#ef4f25]/[0.06] px-3 py-2 text-[11px] font-bold text-[#ef4f25] transition hover:bg-[#ef4f25]/15"
                >
                  {t(action.label)}
                </a>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   REUSABLE FORM INPUT
========================================================= */

function FormInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-semibold tracking-wider text-[#3d3d3d]/80 uppercase">
        {label}
        {required && (
          <span className="text-[#ef4f25]"> *</span>
        )}
      </span>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-[#e2e2e5] bg-white px-3.5 py-2.5 text-xs font-medium text-[#3d3d3d] outline-none transition placeholder:text-[#3d3d3d]/40 focus:border-[#ef4f25] focus:ring-1 focus:ring-[#ef4f25]"
      />
    </label>
  );
}

/* =========================================================
   MAIN WEBSITE CHATBOT
========================================================= */

export default function WebsiteChatbot() {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [welcomeVisible, setWelcomeVisible] = useState(true);

  const [greeting, setGreeting] = useState(getLocalGreeting);

  const initialWelcomeMessage =
    `${t(getLocalGreeting())} ${t("Welcome to Expo Brand Wakers. How can we help with your next project?")}`;

  const [welcomePromptText, setWelcomePromptText] =
    useState(initialWelcomeMessage);

  const [typedWelcomeText, setTypedWelcomeText] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      text: initialWelcomeMessage,
    },
  ]);

  useEffect(() => {
    const welcomeMessage = `${t(getLocalGreeting())} ${t("Welcome to Expo Brand Wakers. How can we help with your next project?")}`;
    setWelcomePromptText(welcomeMessage);
    setMessages((current) =>
      current.length === 1 && current[0].id === 1
        ? [{ ...current[0], text: welcomeMessage }]
        : current,
    );
  }, [language, t]);

  const [draft, setDraft] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadStep, setLeadStep] = useState(0);

  const [leadSending, setLeadSending] = useState(false);
  const [leadSent, setLeadSent] = useState(false);

  const [leadError, setLeadError] = useState("");
  const [suggestedReplies, setSuggestedReplies] = useState(STARTER_REPLIES);
  const [selectedService, setSelectedService] = useState(null);
  const [awaitingProjectDetails, setAwaitingProjectDetails] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: SERVICES[0],
    message: "",
  });

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const userMessageRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const exitPromptShownRef = useRef(false);

  useEffect(
    () => () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    },
    [],
  );

  /* =========================================================
     REFRESH GREETING WHEN VISITOR RETURNS TO THE TAB
  ========================================================= */

  useEffect(() => {
    const refreshGreeting = () => {
      if (document.visibilityState === "visible") {
        setGreeting(getLocalGreeting());
      }
    };

    document.addEventListener("visibilitychange", refreshGreeting);

    return () => {
      document.removeEventListener(
        "visibilitychange",
        refreshGreeting,
      );
    };
  }, []);

  /* =========================================================
     EXIT-INTENT POPUP — ONCE PER TAB SESSION
  ========================================================= */

  useEffect(() => {
    if (!exitPromptShownRef.current) {
      exitPromptShownRef.current = hasExitPromptBeenShown();
    }

    const handleMouseOut = (event) => {
      const actuallyLeavingViewport =
        event.relatedTarget === null &&
        event.clientY <= 0;

      if (!actuallyLeavingViewport) return;
      if (exitPromptShownRef.current) return;

      exitPromptShownRef.current = true;
      markExitPromptAsShown();

      setMessages((current) => [
        ...current,
        {
          id: Date.now(),
          role: "bot",
          text: t(
            "Before you go! 🚀 Have a project in mind? We can help you find the right design solution.",
          ),
        },
      ]);
      setWelcomeVisible(false);
      setOpen(true);
      playSound("pop");
    };

    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [t]);

  /* =========================================================
     TYPEWRITER WELCOME MESSAGE
  ========================================================= */

  useEffect(() => {
    if (!welcomeVisible || open) return;

    let index = 0;
    let typingInterval;

    setTypedWelcomeText("");

    typingInterval = window.setInterval(() => {
      index += 1;

      setTypedWelcomeText(
        welcomePromptText.substring(0, index),
      );

      if (index >= welcomePromptText.length) {
        window.clearInterval(typingInterval);
      }
    }, 28);

    return () => {
      window.clearInterval(typingInterval);
    };
  }, [welcomeVisible, welcomePromptText, open]);

  /* =========================================================
     OPEN / CLOSE CHAT
  ========================================================= */

  const handleToggleChat = () => {
    playSound("pop");

    setWelcomeVisible(false);
    setOpen((current) => !current);
  };

  /* =========================================================
     SMART AUTO-SCROLL
  ========================================================= */

  const lastUserMsgIndex = messages
    .map((message) => message.role)
    .lastIndexOf("user");

  useEffect(() => {
    if (!open) return;

    const animationFrame = window.requestAnimationFrame(() => {
      if (userMessageRef.current) {
        userMessageRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else if (scrollRef.current) {
        scrollRef.current.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [messages, open, showLeadForm, leadStep]);

  /* =========================================================
     LEAD FORM HELPERS
  ========================================================= */

  const updateLead = (event) => {
    const { name, value } = event.target;

    setLead((current) => ({
      ...current,
      [name]: value,
    }));

    setLeadError("");
  };

  const openEnquiryForm = () => {
    setShowLeadForm(true);
    setLeadStep(0);
    setLeadError("");
  };

  const addBotReply = (text, options = {}) => {
    if (typingTimeoutRef.current) {
      window.clearTimeout(typingTimeoutRef.current);
    }

    setIsTyping(true);
    const delay = Math.min(1050, 420 + text.length * 4);
    typingTimeoutRef.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "bot",
          text,
          actions: options.actions,
        },
      ]);
      setIsTyping(false);
      typingTimeoutRef.current = null;
      options.onComplete?.();
      playSound("receive");
    }, delay);
  };

  const handoffActions = [
    { type: "whatsapp", label: "Continue on WhatsApp" },
    { type: "call", label: "Call us" },
    { type: "enquiry", label: "Send an enquiry" },
  ];

  const handleChatAction = (action) => {
    if (action === "enquiry") openEnquiryForm();
  };

  /* =========================================================
     GUIDED CHAT — VERIFIED SERVICE INFORMATION, NO AI SERVICE
  ========================================================= */

  const getServiceReplies = (service) => [
    { id: `question:${service.id}`, label: service.question },
    { id: "quote", label: "How can I get a project quotation?" },
    { id: "services", label: "Our services" },
  ];

  const getTopicReplies = (service) => [
    ...service.topics.map((topic, index) => ({
      id: `topic:${service.id}:${index}`,
      label: topic.label,
    })),
    { id: `question:${service.id}`, label: service.question },
    { id: "quote", label: "How can I get a project quotation?" },
  ];

  const handleGuidedChoice = (reply) => {
    if (isTyping) return;
    const userText = t(reply.label);
    const clean = userText.trim();
    if (!clean) return;

    playSound("pop");
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", text: clean },
    ]);

    if (reply.id === "services") {
      setSelectedService(null);
      setAwaitingProjectDetails(false);
      setSuggestedReplies(STARTER_REPLIES);
      addBotReply(
        SERVICE_GUIDES.map(
          (service) =>
            `${t(service.label)}\n${t(service.description)}`,
        ).join("\n\n"),
      );
      return;
    }

    if (reply.id.startsWith("service:")) {
      const service = SERVICE_GUIDES.find(
        (item) => `service:${item.id}` === reply.id,
      );
      if (!service) return;

      setSelectedService(service.id);
      setAwaitingProjectDetails(true);
      setLead((current) => ({ ...current, service: service.label }));
      setSuggestedReplies(getTopicReplies(service));
      addBotReply(`${t(service.description)}\n\n${t(service.followUp)}`);
      return;
    }

    if (reply.id === "quote") {
      const service = SERVICE_GUIDES.find(
        (item) => item.id === selectedService,
      );
      setAwaitingProjectDetails(false);
      setSuggestedReplies(
        service
          ? []
          : SERVICE_GUIDES.map((item) => ({
              id: `service:${item.id}`,
              label: item.label,
            })),
      );
      addBotReply(
        service
          ? `${t(QUOTATION_ANSWER)}\n\n${t("Let's discuss your project")}`
          : `${t(QUOTATION_ANSWER)}\n\n${t("Choose the service you need a quotation for, and I’ll open a short enquiry form.")}`,
        { onComplete: service ? openEnquiryForm : undefined },
      );
      if (service) {
        setLead((current) => ({ ...current, service: service.label }));
      }
      return;
    }

    if (reply.id.startsWith("topic:")) {
      const [, serviceId, topicIndex] = reply.id.split(":");
      const service = SERVICE_GUIDES.find((item) => item.id === serviceId);
      const topic = service?.topics[Number(topicIndex)];
      if (!service || !topic) return;

      setAwaitingProjectDetails(false);
      setSuggestedReplies(getServiceReplies(service));
      addBotReply(
        `${t("That’s a great place to start. We can help with:")} ${t(topic.label)}.\n\n${t(topic.answer || service.answer)}\n\n${t("Would you like to know how the process works, or talk about a quote?")}`,
      );
      return;
    }

    if (reply.id.startsWith("question:")) {
      const service = SERVICE_GUIDES.find(
        (item) => `question:${item.id}` === reply.id,
      );
      if (!service) return;

      setAwaitingProjectDetails(true);
      setSuggestedReplies(getServiceReplies(service));
      addBotReply(`${t(service.answer)}\n\n${t(service.followUp)}`);
    }
  };

  const sendMessage = (text = draft) => {
    const clean = text.trim();
    if (!clean || isTyping) return;

    playSound("pop");
    setDraft("");
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", text: clean },
    ]);

    const normalized = clean.toLowerCase();
    const quoteIntent =
      /\b(quote|quotation|pricing|price|cost|budget|estimate|enquiry|inquiry|contact|team)\b|कोटेशन|कीमत|लागत|बजट|संपर्क/i.test(
        clean,
      );
    const greetingIntent =
      /^(hi|hello|hey|hiya|good morning|good afternoon|good evening|namaste|नमस्ते|हाय|हेलो)[!. ,]*$/i.test(
        clean,
      );
    const thanksIntent =
      /\b(thanks|thank you|thx|धन्यवाद|शुक्रिया)\b/i.test(clean);
    const handoffIntent =
      /\b(human|real person|person|agent|representative|whatsapp|call|speak to|talk to|contact|team)\b|इंसान|व्यक्ति|बात करें|कॉल|व्हाट्सएप/i.test(
        normalized,
      );
    const detectedService =
      SERVICE_GUIDES.find((service) => {
        if (service.id === "exhibition") {
          return /\b(exhibition|exhibit|stall|stand|booth|fabricat|expo)\b|प्रदर्शनी|स्टैंड/i.test(
            normalized,
          );
        }
        if (service.id === "branding") {
          return /\b(graphic|brand identity|branding|logo|brochure|catalogue|catalog|packaging)\b|ब्रांड|लोगो|ग्राफ़िक/i.test(
            normalized,
          );
        }
        return /\b(website|web site|web development|social media|digital|seo)\b|वेबसाइट|सोशल मीडिया|डिजिटल/i.test(
          normalized,
        );
      }) || SERVICE_GUIDES.find((service) => service.id === selectedService);

    let responseText;
    let responseActions;
    let responseAfterReply;

    if (handoffIntent) {
      responseText = t(
        "Of course. You can message or call our team, or leave an enquiry here and we’ll get back to you.",
      );
      responseActions = handoffActions;
      setSuggestedReplies([]);
    } else if (greetingIntent) {
      responseText = t(
        "Hi! I’d be happy to help. What are you working on at the moment?",
      );
      setSuggestedReplies(STARTER_REPLIES);
    } else if (thanksIntent) {
      responseText = t(
        "You’re welcome! Is there anything else you’d like to explore?",
      );
      setSuggestedReplies(
        detectedService ? getServiceReplies(detectedService) : STARTER_REPLIES,
      );
    } else if (/\b(our services|all services|services|what can you do)\b|हमारी सेवाएँ|सेवाएँ/i.test(normalized)) {
      setSelectedService(null);
      setAwaitingProjectDetails(false);
      setSuggestedReplies(STARTER_REPLIES);
      responseText = SERVICE_GUIDES.map(
        (service) => `${t(service.label)}\n${t(service.description)}`,
      ).join("\n\n");
    } else if (quoteIntent) {
      setAwaitingProjectDetails(false);
      if (detectedService) {
        setSelectedService(detectedService.id);
        setLead((current) => ({
          ...current,
          service: detectedService.label,
          message: clean && !current.message.includes(clean)
            ? [current.message, clean].filter(Boolean).join("\n")
            : current.message,
        }));
        setSuggestedReplies([]);
        responseText = `${t(QUOTATION_ANSWER)}\n\n${t("Let's discuss your project")}`;
        responseAfterReply = openEnquiryForm;
      } else {
        setSuggestedReplies(
          SERVICE_GUIDES.map((service) => ({
            id: `service:${service.id}`,
            label: service.label,
          })),
        );
        responseText = `${t(QUOTATION_ANSWER)}\n\n${t("Choose the service you need a quotation for, and I’ll open a short enquiry form.")}`;
      }
    } else if (detectedService) {
      const requestedTopics = detectedService.topics.filter((topic) =>
        topic.keywords?.some((keyword) =>
          normalized.includes(keyword.toLowerCase()),
        ),
      );
      const questionKeywords =
        /\b(how|what|include|included|process|work|fabricat|design|help|offer|service|services)\b|कैसे|क्या|शामिल|मदद|सेवा/i.test(
          normalized,
        );
      const projectDetailIntent =
        /\b(timeline|deadline|when|date|event|location|city|size|budget|goal|need|looking for|want to|planning|next week|next month|tomorrow|in \d+ (days|weeks|months))\b|समय|तारीख|इवेंट|कार्यक्रम|जगह|शहर|बजट|चाहिए|योजना|अगले हफ्ते|अगले महीने|कल/i.test(
          normalized,
        );
      const isFollowUpAnswer =
        awaitingProjectDetails &&
        requestedTopics.length === 0 &&
        !questionKeywords;
      responseText = requestedTopics.length
        ? `${t("That’s a great place to start. We can help with:")} ${requestedTopics.map((topic) => t(topic.label)).join(", ")}.\n\n${requestedTopics.map((topic) => t(topic.answer || detectedService.answer)).join("\n\n")}\n\n${t("Would you like to know how the process works, or talk about a quote?")}`
        : isFollowUpAnswer
          ? `${t("Thanks, that helps.")} ${t(detectedService.detailNextQuestion)}`
        : projectDetailIntent
          ? t(detectedService.detailResponse)
          : `${t(
              questionKeywords
                ? detectedService.answer
                : detectedService.description,
            )}\n\n${t(detectedService.followUp)}`;
      setSelectedService(detectedService.id);
      setAwaitingProjectDetails(requestedTopics.length === 0);
      setLead((current) => ({
        ...current,
        service: detectedService.label,
        message: (projectDetailIntent || requestedTopics.length > 0) &&
          !current.message.includes(clean)
            ? [current.message, clean].filter(Boolean).join("\n")
            : current.message,
      }));
      setSuggestedReplies(
        requestedTopics.length
          ? getServiceReplies(detectedService)
          : getTopicReplies(detectedService),
      );
    } else {
      responseText = t(
        "I’d be happy to help. Are you planning an exhibition, building your brand, or looking for digital support?",
      );
      setSuggestedReplies(STARTER_REPLIES);
    }

    addBotReply(responseText, {
      actions: responseActions,
      onComplete: responseAfterReply,
    });
    if (!responseAfterReply) inputRef.current?.focus();
  };

  /* =========================================================
     LEAD FORM NAVIGATION
  ========================================================= */

  const goToNextStep = () => {
    setLeadError("");

    if (leadStep === 0) {
      setLeadStep(1);
      return;
    }

    if (leadStep === 1) {
      if (!lead.name.trim()) {
        setLeadError("Please enter your name.");
        return;
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())
      ) {
        setLeadError("Please enter a valid email address.");
        return;
      }

      setLeadStep(2);
    }
  };

  const goToPreviousStep = () => {
    setLeadError("");

    if (leadStep > 0) {
      setLeadStep((current) => current - 1);
    } else {
      setShowLeadForm(false);
    }
  };

  /* =========================================================
     SUBMIT ENQUIRY TO EXISTING CRM BACKEND
  ========================================================= */

  const submitLead = async (event) => {
    event.preventDefault();

    if (leadSending || leadSent) return;

    if (!lead.name.trim() || !lead.email.trim()) {
      setLeadError(
        "Please enter your name and a valid email address.",
      );

      setLeadStep(1);
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())
    ) {
      setLeadError("Please enter a valid email address.");
      setLeadStep(1);
      return;
    }

    setLeadSending(true);
    setLeadError("");

    try {
      const response = await fetch(`${API_BASE}/api/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: lead.name.trim(),
          email: lead.email.trim(),
          phone: lead.phone.trim(),
          service: lead.service,
          message: [
            "Website chatbot enquiry",
            lead.company.trim()
              ? `Company: ${lead.company.trim()}`
              : "",
            lead.message.trim()
              ? `Project requirements: ${lead.message.trim()}`
              : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(
          result.error ||
            t("Unable to submit your enquiry. Please try again."),
        );
      }

      setLeadSent(true);
      playSound("receive");

      setMessages((current) => [                            
        ...current,
        {
          id: Date.now() + 3,
          role: "bot",
          text: t("Thank you! Your enquiry has been submitted successfully. Our team will follow up with you."),
        },
      ]);
    } catch (error) {
      console.error("Lead submission failed:", error);

      setLeadError(
        error.message ||
          t("Unable to submit your enquiry. Please try again."),
      );
    } finally {
      setLeadSending(false);
    }
  };

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="fixed bottom-5 right-5 z-[99990] flex flex-col items-end font-sans sm:bottom-6 sm:right-6">
      <style>{`
        @keyframes welcomeSlideIn {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .welcome-slide-in {
          animation: welcomeSlideIn 800ms cubic-bezier(.16,1,.3,1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .welcome-slide-in {
            animation: none;
          }
        }
      `}</style>

      {/* =====================================================
          WELCOME / EXIT-INTENT POPUP
      ===================================================== */}

      {!open && welcomeVisible && (
        <div className="welcome-slide-in relative mb-3 mr-1 w-[min(300px,calc(100vw-40px))] rounded-2xl border border-[#e5e5e8] bg-[#f5f5f6] p-4 pr-9 text-[#3d3d3d] shadow-[0_12px_36px_rgba(61,61,61,0.12)] sm:w-[310px]">
          <button
            type="button"
            aria-label={t("Close welcome message")}
            onClick={() => setWelcomeVisible(false)}
            className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#3d3d3d]/50 transition hover:bg-black/5 hover:text-[#3d3d3d]"
          >
            <X size={15} />
          </button>

          <div className="min-w-0 pt-0.5">
            <p className="text-[14px] font-bold tracking-tight text-[#3d3d3d]">
              {t("Hi there! 👋")}
            </p>

            <p className="mt-1 min-h-[38px] text-[12px] font-medium leading-[1.6] text-[#3d3d3d]/80">
              {typedWelcomeText}
              {typedWelcomeText.length < welcomePromptText.length && (
                <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse align-middle bg-[#ef4f25]" />
              )}
            </p>

            <button
              type="button"
              onClick={handleToggleChat} 
              className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#ef4f25] transition-all hover:gap-1.5"
            >
              {t("Let's talk")} <ArrowUpRight size={14} />
            </button>
          </div>

          <span className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-[#e5e5e8] bg-[#f5f5f6]" />
        </div>
      )}

      {/* =====================================================
          MAIN CHATBOT WINDOW   
      ===================================================== */}

      {open && (
        <section
          aria-label={t("Expo Brand Wakers chatbot")}
          className="mb-3 flex h-[min(600px,calc(100dvh-110px))] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-[24px] border border-[#e5e5e8] bg-[#f5f5f6] text-[#3d3d3d] shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
        >        
          {/* HEADER */} 
           
          <header className="flex shrink-0 items-center justify-between border-b border-[#e8e8eb] bg-white px-4 py-3">
            <button
              type="button"
              onClick={handleToggleChat}
              className="flex items-center gap-1 text-sm font-bold text-[#3d3d3d] transition hover:text-[#ef4f25]"
            >
              <ChevronLeft size={20} className="text-[#3d3d3d]" />
              <span>{t("Hi there 👋")}</span>
            </button>

            <button
              type="button"
              aria-label={t("Options")}
              className="rounded-full p-1 text-[#3d3d3d]/40 transition hover:bg-[#f5f5f6] hover:text-[#3d3d3d]"
            >
              <MoreVertical size={18} />
            </button>
          </header>

          {/* MESSAGES */}

          <div
            ref={scrollRef}
            className="flex min-h-0 flex-1 flex-col space-y-3.5 overflow-y-auto scroll-smooth px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isLatestUserMessage={index === lastUserMsgIndex}
                userMessageRef={userMessageRef}
                onAction={handleChatAction}
                t={t}
              />
            ))}

            {isTyping && (
              <div
                role="status"
                aria-label={t("Typing...")}
                className="flex justify-start"
              >
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-xs border border-[#e5e5e7] bg-white px-4 py-3 text-[#ef4f25]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                  <span className="sr-only">{t("Typing...")}</span>
                </div>
              </div>
            )}

            {/* GUIDED SERVICE QUESTIONS */}

            {!showLeadForm && !leadSent && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestedReplies.map((reply) => (
                  <button
                    key={reply.id}
                    type="button"
                    onClick={() => handleGuidedChoice(reply)}
                    disabled={isTyping}
                    className="rounded-full border border-[#ef4f25]/30 bg-[#ef4f25]/[0.06] px-3.5 py-2 text-left text-[11px] font-semibold text-[#ef4f25] transition hover:border-[#ef4f25]/50 hover:bg-[#ef4f25]/15 disabled:cursor-wait disabled:opacity-50 sm:text-xs"
                  >
                    {t(reply.label)}
                  </button>
                ))}
              </div>
            )}

            {/* =================================================
                THREE-STEP ENQUIRY FORM
            ================================================= */}

            {showLeadForm && !leadSent && (
              <form
                onSubmit={submitLead}
                className="space-y-3.5 rounded-2xl border border-[#e2e2e5] bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#3d3d3d]">
                      {t("Let’s discuss your project")}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#3d3d3d]/55">
                      {t("Step {current} of 3").replace("{current}", String(leadStep + 1))}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#ef4f25]/10 px-2.5 py-1 text-[10px] font-bold text-[#ef4f25]">
                    {Math.round(((leadStep + 1) / 3) * 100)}%
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[#f5f5f6]">
                  <div
                    className="h-full rounded-full bg-[#ef4f25] transition-all duration-300"
                    style={{
                      width: `${((leadStep + 1) / 3) * 100}%`,
                    }}
                  />
                </div>

                {/* STEP 1 */}

                {leadStep === 0 && (
                  <div className="space-y-3">
                    <label className="block space-y-1.5">
                      <span className="text-[11px] font-semibold tracking-wider text-[#3d3d3d]/80 uppercase">
                        {t("Which service are you interested in?")}
                      </span>

                      <select
                        name="service"
                        value={lead.service}
                        onChange={updateLead}
                        className="w-full rounded-xl border border-[#e2e2e5] bg-[#f5f5f6] px-3.5 py-2.5 text-xs font-medium text-[#3d3d3d] outline-none focus:border-[#ef4f25]"
                      >
                        {SERVICES.map((service) => (
                          <option key={service} value={service}>
                            {t(service)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[11px] font-semibold tracking-wider text-[#3d3d3d]/80 uppercase">
                        {t("Tell us about your project")}
                      </span>

                      <textarea
                        name="message"
                        value={lead.message}
                        onChange={updateLead}
                        rows={4}
                        placeholder={t("Your requirements, event, design ideas or questions...")}
                        className="w-full resize-none rounded-xl border border-[#e2e2e5] bg-[#f5f5f6] px-3.5 py-2.5 text-xs font-medium text-[#3d3d3d] outline-none placeholder:text-[#3d3d3d]/40 focus:border-[#ef4f25]"
                      />
                    </label>
                  </div>
                )}

                {/* STEP 2 */}

                {leadStep === 1 && (
                  <div className="space-y-3">
                    <FormInput
                      label={t("Your name")}
                      name="name"
                      value={lead.name}
                      onChange={updateLead}
                      placeholder={t("Enter your full name")}
                      required
                      autoComplete="name"
                    />

                    <FormInput
                      label={t("Email address")}
                      name="email"
                      value={lead.email}
                      onChange={updateLead}
                      placeholder="you@example.com"
                      type="email"
                      required
                      autoComplete="email"
                    />

                    <FormInput
                      label={t("Phone number")}
                      name="phone"
                      value={lead.phone}
                      onChange={updateLead}
                      placeholder={t("Enter your phone number")}
                      type="tel"
                      autoComplete="tel"
                    />

                    <FormInput
                      label={t("Company (optional)")}
                      name="company"
                      value={lead.company}
                      onChange={updateLead}
                      placeholder={t("Your company name")}
                      autoComplete="organization"
                    />
                  </div>
                )}

                {/* STEP 3 */}

                {leadStep === 2 && (
                  <div className="space-y-2.5 rounded-xl border border-[#e2e2e5] bg-[#f5f5f6] p-3.5">
                    <p className="text-xs font-bold text-[#3d3d3d]">
                      {t("Review your enquiry")}
                    </p>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#3d3d3d]/50">
                        {t("Service")}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#3d3d3d]">
                        {lead.service}
                      </p>
                    </div>

                    {lead.message.trim() && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#3d3d3d]/50">
                          {t("Project details")}
                        </p>
                        <p className="mt-0.5 whitespace-pre-wrap text-xs font-medium text-[#3d3d3d]/80">
                          {lead.message}
                        </p>
                      </div>
                    )}

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#3d3d3d]/50">
                        {t("Contact")}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#3d3d3d]">
                        {lead.name}
                      </p>
                      <p className="text-xs text-[#3d3d3d]/70">
                        {lead.email}
                      </p>
                      {lead.phone && (
                        <p className="text-xs text-[#3d3d3d]/70">
                          {lead.phone}
                        </p>
                      )}
                      {lead.company && (
                        <p className="text-xs text-[#3d3d3d]/70">
                          {lead.company}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {leadError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {leadError}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={goToPreviousStep}
                    disabled={leadSending}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e2e2e5] bg-white px-3 py-2.5 text-xs font-bold text-[#3d3d3d]/80 transition hover:bg-[#f5f5f6] disabled:opacity-50"
                  >
                    <ArrowLeft size={14} />
                    {leadStep === 0 ? t("Back to chat") : t("Back")}
                  </button>

                  {leadStep < 2 ? (
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ef4f25] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#d8431f]"
                    >
                      {t("Next")} <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={leadSending}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ef4f25] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#d8431f] disabled:opacity-50"
                    >
                      {leadSending ? t("Sending...") : t("Submit enquiry")}
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* ENQUIRY SUCCESS */}

            {leadSent && (
              <div className="flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                {t("Your enquiry has been submitted successfully.")}
              </div>
            )}
          </div>

          {/* INPUT FOOTER */}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex shrink-0 items-center gap-2 border-t border-[#e5e5e8] bg-white p-3.5"
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t("Ask us anything...")}
              aria-label={t("Type your message")}
              maxLength={2000}
              disabled={isTyping}
              className="min-w-0 flex-1 rounded-full border border-[#e2e2e5] bg-[#f5f5f6] px-4 py-2.5 text-xs font-medium text-[#3d3d3d] outline-none transition-all placeholder:text-[#3d3d3d]/40 focus:border-[#ef4f25] focus:bg-white sm:text-sm"
            />

            <button
              type="submit"
              disabled={!draft.trim() || isTyping}
              aria-label={t("Send message")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/25 transition hover:bg-[#d8431f] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>

          <div className="shrink-0 bg-white pb-2.5 text-center text-[10px] font-medium text-[#3d3d3d]/40">
            {t("Expo Brand Wakers · Here to help with your next project")}
          </div>
        </section>
      )}

      {/* =====================================================
          FLOATING CHATBOT BUTTON
      ===================================================== */}

      <button
        type="button"
        onClick={handleToggleChat}
        aria-label={t(open ? "Close chatbot" : "Open chatbot")}
        aria-expanded={open}
        className="group relative ml-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 border-white bg-[#ef4f25] text-white shadow-[0_8px_24px_rgba(239,79,37,0.35)] transition-all duration-300 hover:scale-105 hover:bg-[#d8431f] focus-visible:outline-none"
      >
        {open ? (
          <X size={24} strokeWidth={2.3} />
        ) : (
          <Bot size={28} strokeWidth={1.8} />
        )}

        {!open && (
          <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
        )}
      </button>
    </div>
  );
}