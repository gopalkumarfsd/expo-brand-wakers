"use client";

import React, { useState } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Search,
  PenTool,
  Layers,
  Box,
  Globe,
  Monitor,
  Wrench,
  Truck,
  Briefcase,
  Sparkles,
  Calendar,
  Settings,
  CheckCircle2,
  Award,
  Globe2,
  ShieldCheck,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

// Local image imports
import CarLogo from "../assets/CarLogo.png";
import AboutBgImage from "../assets/ABOUT THIS SERVICES Image.png";

/* =========================================================
   VIDEO
========================================================= */

const SERVICE_VIDEO = "/videos/Compressed.mp4";

/* =========================================================
   ASSETS & DATA
========================================================= */

const images = {
  hero: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2400&q=95",

  services: [
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=95",
  ],

  whyChoose:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=95",

  cta: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2400&q=95",
};

const row1Images = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=95",
];

const row2Images = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=95",
];

const row3Images = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=95",
];

const brandLogos = [
  { name: "Brand 1", image: CarLogo },
  { name: "Brand 2", image: CarLogo },
  { name: "Brand 3", image: CarLogo },
  { name: "Brand 4", image: CarLogo },
  { name: "Brand 5", image: CarLogo },
  { name: "Brand 6", image: CarLogo },
];

const services = [
  {
    title: "Custom Stand Design",
    description: "Unique designs tailored to your brand and objectives.",
    icon: Layers,
    image: images.services[0],
  },
  {
    title: "Double Decker Stand Design",
    description: "Maximize your space with multi-level stand designs.",
    icon: Box,
    image: images.services[1],
  },
  {
    title: "Country Pavilion Stand Design",
    description: "Large-scale pavilions for governments and trade bodies.",
    icon: Globe,
    image: images.services[2],
  },
  {
    title: "Modular Stand Design",
    description: "Flexible, reusable and cost-effective solutions.",
    icon: Settings,
    image: images.services[3],
  },
  {
    title: "3D Design & Visualisation",
    description: "Realistic 3D visuals to bring your ideas to life.",
    icon: Monitor,
    image: images.services[4],
  },
  {
    title: "Stand Fabrication & Construction",
    description: "High-quality fabrication with precise execution.",
    icon: Wrench,
    image: images.services[5],
  },
  {
    title: "Lighting & Furniture Solutions",
    description: "Premium lighting and furniture to enhance your stand.",
    icon: Sparkles,
    image: images.services[6],
  },
  {
    title: "AV & Digital Display Integration",
    description: "Engaging digital solutions to create immersive experiences.",
    icon: Monitor,
    image: images.services[7],
  },
  {
    title: "Stall Installation & Dismantling",
    description: "On-time, hassle-free installation and dismantling.",
    icon: Calendar,
    image: images.services[8],
  },
  {
    title: "Logistics & On-Site Coordination",
    description: "Smooth logistics and on-ground support worldwide.",
    icon: Truck,
    image: images.services[9],
  },
  {
    title: "Project Management",
    description: "End-to-end project handling with dedicated support.",
    icon: Briefcase,
    image: images.services[10],
  },
];

const serviceGalleryImages = {
  "Custom Stand Design": [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
  ],
  "Double Decker Stand Design": [
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
  ],
  "Country Pavilion Stand Design": [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
  ],
  "Modular Stand Design": [
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
  ],
  "3D Design & Visualisation": [
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  ],
  "Stand Fabrication & Construction": [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
  ],
  "Lighting & Furniture Solutions": [
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
  ],
  "AV & Digital Display Integration": [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
  ],
  "Stall Installation & Dismantling": [
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
  ],
  "Logistics & On-Site Coordination": [
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
  ],
  "Project Management": [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
  ],
};

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals and requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description: "Create concept and 3D visualisations.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Plan",
    description: "Finalise materials, timeline and logistics.",
    icon: Calendar,
  },
  {
    number: "04",
    title: "Fabricate",
    description: "Build with precision and quality.",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Install",
    description: "On-time installation at the venue.",
    icon: Settings,
  },
  {
    number: "06",
    title: "Support",
    description: "On-site assistance and dismantling.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "How early should we start the exhibition stand project?",
    answer:
      "We recommend starting 2 to 3 months before the event to ensure sufficient time for custom 3D design, approval, fabrication, and seamless logistics.",
  },
  {
    question: "Can you build stands for multiple shows?",
    answer:
      "Absolutely. We offer reusable modular and custom stand solutions designed for cost-effective re-assembly across multiple trade exhibitions.",
  },
  {
    question: "Do you handle installation and dismantling?",
    answer:
      "Yes, we handle complete end-to-end installation and dismantling on-site at the venue with our dedicated technical team.",
  },
  {
    question: "What is included in your service?",
    answer:
      "Our services cover concept development, 3D visualization, structural fabrication, graphic printing, AV display, furniture, lighting, logistics, and on-site management.",
  },
  {
    question: "Do you work internationally?",
    answer:
      "Yes, Expo Brand Wakers manages exhibition stand projects globally across major trade shows in Europe, Middle East, USA, and Asia.",
  },
  {
    question: "How do I get a quotation?",
    answer:
      "You can click on 'Get a Free Consultation' or reach out via our contact form with your floor plan, stall dimension, and show details for a custom proposal.",
  },
  {
    question: "Can you work within my budget?",
    answer:
      "Yes, we customize our stand designs and material choices to match your target budget without compromising on visual impact and quality.",
  },
  {
    question: "Do you provide 3D designs before fabrication?",
    answer:
      "Yes, we provide detailed, photorealistic 3D visualisations for your approval before we proceed with actual fabrication.",
  },
];

export default function ExhibitionStandPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white">
      <style>{`
        @keyframes logoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .logo-carousel {
          display: flex;
          width: max-content;
          animation: logoScroll 28s linear infinite;
        }

        .logo-carousel:hover {
          animation-play-state: paused;
        }

        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes scrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-left {
          display: flex;
          width: max-content;
          animation: scrollLeft 30s linear infinite;
        }

        .animate-scroll-right {
          display: flex;
          width: max-content;
          animation: scrollRight 30s linear infinite;
        }

        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Navbar />

      {/* =========================================================
          1. HERO SECTION
      ========================================================= */}
      <section className="relative isolate flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <img
          src={images.hero}
          alt={t("Exhibition Stand Design & Fabrication")}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-5 flex items-center justify-center gap-2.5 text-[14px] font-medium leading-5 text-white/85 sm:text-[16px]">
            <Link to="/" className="transition-colors hover:text-[#ef4f25]">
              {t("Home")}
            </Link>

            <span className="text-white/35">|</span>

            <span className="font-semibold text-[#ef4f25]">{t("Services")}</span>
          </div>

          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Exhibition Stand Design &")}<br />
            <span className="text-[#ef4f25]">{t("Fabrication")}</span>
          </h1>
        </div>
      </section>
       
      {/* =========================================================
          STATS COUNTER SECTION
      ========================================================= */}
      <section className="border-b border-white/10 bg-black py-12 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid grid-cols-2 gap-y-6 text-center md:grid-cols-5 md:divide-x md:divide-white/20">
            {[
              { value: "10+", label: "Year of Experience" },
              { value: "500+", label: "Project Delivered" },
              { value: "400+", label: "Happy Clients" },
              { value: "50+", label: "Awards & Excellence" },
              { value: "03", label: "Creative Service Divisions" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-3 py-2 ${
                  index === 4 ? "col-span-2 md:col-span-1" : ""
                }`}
              > 
                <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                  {stat.value}
                </span>

                <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/80">
                  {t(stat.label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          2. TRUSTED BRANDS
      ========================================================= */}
      <section className="border-b border-gray-200 bg-white py-14 text-black sm:py-16">
        <div className="mx-auto mb-10 max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Trusted by Brands Across Industries.")}
          </h2>

          <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
            {t("Creative partnerships across industries")}
          </p>
        </div>

        <div className="relative w-full overflow-hidden py-2">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="logo-carousel items-center gap-6 sm:gap-8">
            {[...brandLogos, ...brandLogos, ...brandLogos].map(
              (logo, index) => (
                <div
                  key={index}
                  className="flex h-20 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:border-[#ef4f25] hover:shadow-md sm:h-24 sm:w-56"
                >
                  <img
                    src={logo.image.src}
                    alt={logo.name}
                    cl assName="block h-full w-full object-contain p-0 opacity-100"
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. ABOUT THIS SERVICE
      ========================================================= */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <img
          src={AboutBgImage.src}
          alt={t("Exhibition Stands Banner")}
          className="absolute inset-0 h-full w-full object-cover object-right opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("ABOUT THIS SERVICES")}
              </span>
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Exhibition Stands That Bring")}{" "}
              <span className="text-[#ef4f25]">{t("Your Brand to Life.")}</span>
            </h2>

            <div className="mt-6 space-y-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
              <p>
                {t("We design and build custom exhibition stands that create impact, engage audiences, and deliver meaningful brand experiences. From concept development and 3D visualization to fabrication, installation, and on-site support, we provide end-to-end exhibition solutions tailored to your brand objectives, space, and budget.")}
              </p>

              <p>
                {t("Our approach combines creative design, strategic planning, and quality craftsmanship to transform ordinary exhibition spaces into engaging brand environments. Every project is thoughtfully executed to enhance brand visibility, encourage meaningful interactions, and create lasting impressions.")}
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-3.5 pl-7 pr-3 text-[16px] font-bold uppercase leading-5 tracking-[0.06em] text-white shadow-[0_12px_35px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)] active:translate-y-0 sm:text-[17px]"
              >
                <span>{t("Get a Free Consultation")}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#ef4f25] transition-all duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-45deg]">
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. OUR SERVICES
          Compressed.mp4 is used for all 11 service cards.
      ========================================================= */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("OUR SERVICES")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Complete Exhibition")}{" "}
              <span className="text-[#ef4f25]">{t("Stand Solutions.")}</span>
            </h2>

            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]/65">
              {t("From concept to completion, we provide end-to-end exhibition stand solutions tailored to your brand and objectives.")}
            </p>
          </div>

          {/* First 8 service cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  role="button"
                  tabIndex={0}
                  aria-label={`${t("View images for")} ${t(service.title)}`}
                  onClick={() => {
                    window.location.href = `/services/exhibition-stand-design/gallery/${service.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")}`;
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      window.location.href = `/services/exhibition-stand-design/gallery/${service.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`;
                    }
                  }}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-black/5 bg-black p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25]"
                >
                  <div className="relative h-44 overflow-hidden rounded-xl bg-[#151515]">
                    <video
                      src={SERVICE_VIDEO}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={`${t(service.title)} video`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-bold leading-snug text-white transition-colors group-hover:text-[#ef4f25]">
                        {t(service.title)}
                      </h3>

                      <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60">
                        {t(service.description)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Last 3 service cards: 9, 10 and 11 */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(8, 11).map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  role="button"
                  tabIndex={0}
                  aria-label={`${t("View images for")} ${t(service.title)}`}
                  onClick={() => {
                    window.location.href = `/services/exhibition-stand-design/gallery/${service.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")}`;
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      window.location.href = `/services/exhibition-stand-design/gallery/${service.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`;
                    }
                  }}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-black/5 bg-black p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25]"
                >
                  <div className="relative h-44 overflow-hidden rounded-xl bg-[#151515]">
                    <video
                      src={SERVICE_VIDEO}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={`${t(service.title)} video`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-bold leading-snug text-white transition-colors group-hover:text-[#ef4f25]">
                        {t(service.title)}
                      </h3>

                      <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60">
                        {t(service.description)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SERVICE IMAGE GALLERY MODAL
      ========================================================= */}
      {activeService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-gallery-title"
          onClick={() => {
            setActiveService(null);
            setPreviewImage(null);
          }}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111] shadow-2xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-4 sm:p-6">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ef4f25] sm:text-xs">
                  {t("SERVICE IMAGE GALLERY")}
                </p>
                <h2
                  id="service-gallery-title"
                  className="mt-2 text-xl font-bold leading-tight text-white sm:text-3xl"
                >
                  {activeService.title}
                </h2>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
                  {t(activeService.description)} {t("Select any image to preview it.")}
                </p>
              </div>
              <button
                type="button"
                aria-label={t("Close image gallery")}
                onClick={() => {
                  setActiveService(null);
                  setPreviewImage(null);
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-2xl leading-none text-white transition hover:border-[#ef4f25] hover:bg-[#ef4f25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25]"
              >
                ×
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              {previewImage && (
                <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-black sm:mb-6">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 sm:px-4">
                    <p className="text-xs font-semibold text-white/80 sm:text-sm">
                      {t("Image preview")}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreviewImage(null)}
                      className="text-xs font-semibold text-[#ef4f25] hover:text-white"
                    >
                      {t("Close preview")}
                    </button>
                  </div>
                  <img
                    src={previewImage}
                    alt={`${activeService.title} selected preview`}
                    className="mx-auto max-h-[45vh] w-full object-contain"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
                {(serviceGalleryImages[activeService.title] || []).map(
                  (imageUrl, index) => (
                    <button
                      type="button"
                      key={`${activeService.title}-${index}`}
                      onClick={() => setPreviewImage(imageUrl)}
                      aria-label={`Preview image ${index + 1} for ${activeService.title}`}
                      className={`group overflow-hidden rounded-xl border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25] ${
                        previewImage === imageUrl
                          ? "border-[#ef4f25] ring-1 ring-[#ef4f25]"
                          : "border-white/10 hover:border-[#ef4f25]/70"
                      }`}
                    >
                      <img
                        src={imageUrl}
                        alt={`${activeService.title} example ${index + 1}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full bg-[#1b1b1b] object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="block bg-[#171717] px-2 py-2 text-[11px] font-medium text-white/70 sm:px-3 sm:text-xs">
                        {t("View image")} {index + 1}
                      </span>
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          5. OUR PROCESS
      ========================================================= */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("OUR PROCESS")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("A Simple Process For")}{" "}
              <span className="text-[#ef4f25]">{t("Exceptional Results.")}</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {process.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:bg-white/[0.06]"
                >
                  <span className="text-[28px] font-bold leading-none tracking-[-0.03em] text-[#ef4f25]">
                    {item.number}
                  </span>

                  <div className="mt-4 flex justify-center text-white transition-colors group-hover:text-[#ef4f25]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-white">
                    {t(item.title)}
                  </h3>

                  <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60">
                    {t(item.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. OUR WORK
      ========================================================= */}
      <section className="overflow-hidden border-y border-white/10 bg-[#f5f5f6] py-16 text-white sm:py-20">
        <div className="mx-auto mb-12 max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("OUR WORK")}
            </p>
            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Explore Our")} <span className="text-[#ef4f25]">{t("Recent Projects.")}</span>
          </h2>

          <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#3d3d3d]/60 sm:text-[17px]">
            {t("Creative work that brings brands to life.")}
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-left gap-4">
              {[...row1Images, ...row1Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Exhibition Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-right gap-4">
              {[...row2Images, ...row2Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-64 w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-72 sm:w-[340px] lg:h-80 lg:w-[370px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Exhibition Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-left gap-4">
              {[...row3Images, ...row3Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Exhibition Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. WHY CHOOSE EXPO BRAND WAKERS
      ========================================================= */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            <div className="lg:col-span-6">
              <div className="group relative h-full min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-2xl sm:min-h-[580px] lg:min-h-[640px]">
                <img
                  src={images.whyChoose}
                  alt={t("Why Choose Expo Brand Wakers")}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />

                <div className="absolute left-6 top-6 sm:left-8 sm:top-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs">
                      Expo Brand Wakers
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
                  <div className="max-w-[560px]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs">
                      {t("TURNKEY EXHIBITION PARTNER")}
                    </p>

                    <h3 className="mt-2 text-[32px] font-bold leading-tight tracking-[-0.035em] text-white sm:text-[40px] lg:text-[48px]">
                      {t("From Vision to")}{" "}
                      <span className="text-[#ef4f25]">{t("Execution.")}</span>
                    </h3>

                    <p className="mt-3 max-w-[500px] text-[15px] font-medium leading-relaxed text-white/70 sm:text-[16px]">
                      {t("Creative thinking, precise fabrication and dedicated on-ground support — all working together under one roof.")}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-black/65 p-4 backdrop-blur-xl sm:p-5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-lg shadow-[#ef4f25]/20">
                        <Zap size={22} />
                      </div>

                      <div>
                        <p className="text-[15px] font-bold leading-snug text-white sm:text-[16px]">
                          {t("Worldwide On-Ground Support")}
                        </p>

                        <p className="mt-1 text-[12px] font-medium leading-relaxed text-white/55 sm:text-[13px]">
                          {t("One partner. Complete exhibition execution.")}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-[26px] font-bold tracking-[-0.04em] text-[#ef4f25] sm:text-[32px]">
                      100%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="max-w-[650px]">
                <div className="mb-4 inline-flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                    {t("WHY CHOOSE EXPO BRAND WAKERS")}
                  </span>
                </div>

                <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
                  {t("More Than a")} <span className="text-white">{t("Stand Builder.")}</span>
                  <br />
                  <span className="text-[#ef4f25]">{t("Your Creative Partner.")}</span>
                </h2>

                <p className="mt-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
                  {t("We combine architectural innovation, high-grade fabrication, and dedicated project management to turn exhibition stands into high-impact marketing hubs.")}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Award,
                      title: "Creative Designs",  
                      description:      
                        "Unique concepts tailored to your brand and exhibit objectives.",    
                    },   
                    {
                      icon: Layers,
                      title: "End-to-End Solutions",
                      description:     
                        "All services from 3D design to fabrication under one roof.",
                    },
                    {
                      icon: Globe2,
                      title: "Global Experience",
                      description:
                        "Successfully delivering projects across many international markets.",
                    },
                    {
                      icon: CheckCircle2,
                      title: "Reliable Execution",
                      description:
                        "On-time delivery with full professional on-site support.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;     

                    return (
                      <div
                        key={item.title}
                        className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/60 hover:bg-white/[0.07]"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25] transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:text-white">
                          <Icon size={20} />
                        </div>

                        <h3 className="text-[19px] font-bold leading-snug text-white sm:text-[20px]">
                          {t(item.title)}
                        </h3>

                        <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60 sm:text-[15px]">
                          {t(item.description)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/75">
                    <CheckCircle2 size={18} className="text-[#ef4f25]" />
                    {t("Creative-first approach")}
                  </div>

                  <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/75">
                    <CheckCircle2 size={18} className="text-[#ef4f25]" />
                    {t("Global execution")}
                  </div> 
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. FAQ
      ========================================================= */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("FAQs")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Your Questions.")}{" "}
              <span className="text-[#ef4f25]">{t("Our Answers.")}</span>
            </h2>

            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]/65">
              {t("Find answers to the most common questions about our exhibition services, process and global support.")}
            </p>
          </div>
            
          <div className="grid gap-4 lg:grid-cols-2">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-black transition-all hover:border-white/20"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-[17px] font-semibold leading-snug text-white transition-colors hover:text-[#ef4f25] sm:text-[18px]"
                  >
                    <span>{t(faq.question)}</span>

                    <Plus
                      size={20}
                      className={`shrink-0 text-[#ef4f25] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                 
                  {isOpen && (
                    <div className="border-t border-white/10 bg-white/5 p-6 text-[15px] font-medium leading-relaxed text-white/70 sm:text-[16px]">
                      {t(faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          9. CTA
      ========================================================= */}
      <section className="relative overflow-hidden py-20 text-center sm:py-24 lg:py-28">
        <img
          src={images.cta}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("READY TO CREATE YOUR NEXT EXHIBITION EXPERIENCE?")}
          </p>

          <h2 className="mx-auto mt-4 max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Let's Build Something")}{" "}
            <span className="text-[#ef4f25]">{t("Extraordinary Together.")}</span>
          </h2>

          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-3.5 pl-7 pr-3 text-[16px] font-bold uppercase leading-5 tracking-[0.06em] text-white shadow-[0_12px_35px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)] active:translate-y-0 sm:text-[17px]"
            >
              <span>{t("Speak With Our Team")}</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#ef4f25] transition-all duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-45deg]">
                <ArrowRight size={18} strokeWidth={2.5} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
