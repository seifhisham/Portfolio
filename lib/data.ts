import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import gestifyImg from "@/public/Gestify.png"
import Aqaryimg from "@/public/Aqary.jpg"
import Adoore from "@/public/Adoore.png"
import FaxSign from "@/public/FaxSign.png"
import Via from "@/public/Via.png"
import RideyImg from "@/public/Ridey.webp";
import MarketStandardImg from "@/public/MarketStandard.webp";
import NajihImg from "@/public/Najih.webp";
import HodourImg from "@/public/Hodour.webp";
import OctCRMImg from "@/public/OctCRM.png";
import LKanteenImg from "@/public/LKanteen.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "SOFTWARE DEVELOPER",
    location: "Develop Network (Cairo, Egypt)",
    description:
      "I build Flutter apps, backends and admin dashboards, deploy backends to a VPS and manage releases on both app stores. I integrated Paymob payments, live GPS tracking, push notifications and conversion tracking with Meta, TikTok and Snapchat.",
    icon: React.createElement(CgWorkAlt),
    date: "Apr 2026 - Present",
  },
  {
    title: "FREELANCE SOFTWARE DEVELOPER",
    location: "Project-based · Remote",
    description:
      "I work directly with clients from requirements gathering through deployment, building mobile apps, websites and CRM systems with Flutter, Next.js, NestJS and PostgreSQL.",
    icon: React.createElement(CgWorkAlt),
    date: "2024 - Present",
  },
  {
    title: "BACHELOR OF COMPUTER SCIENCE",
    location: "Misr International University",
    description:
      "For my graduation project, Gestify, I built software that lets users control a laptop with hand gestures and switch profiles with face recognition.",
    icon: React.createElement(LuGraduationCap),
    date: "Sep 2020 - Jun 2024",
  },
  {
    title: "TECHNICAL SUPPORT INTERN",
    location: "At Optima Professional services",
    description:
      "As an intern, I learned about the network and how it works and about the security and also learned how to start some appliances to secure and manage a specific network.",
    icon: React.createElement(CgWorkAlt),
    date: "9-July-2023 - 20-July-2023",
  },
  {
    title: "NETWORKS INTERN",
    location: "At Egas",
    description:
      "As an intern, I learned about how the company network works and how they secure it using their appliances and servers and made a presentation demonstrating what I learned from them.",
    icon: React.createElement(CgWorkAlt),
    date: "9-July-2023 - 20-July-2023",
  },
  {
    title: "ORACLE SQL DEVELOPER INTERN",
    location: "At Modern Gas",
    description:
      "As an Intern, I learned how to use Oracle SQL how to make an app using it, and how to manage the database.",
    icon: React.createElement(CgWorkAlt),
    date: "8-Aug-2022 - 22-Aug-2022",
  },
] as const;

export const projectsData = [
  {
    title: "Ridey - Car Rental Marketplace",
    description:
      "I launched a Flutter app where renters find nearby cars and request bookings. Owners set prices and availability. GPS tracking and push notifications keep both sides updated during trips.",
    tags: ["Flutter", "Google Maps API", "Firebase Cloud Messaging"],
    scene: "ridey",
    summary: "A car rental marketplace for drivers and owners.",
    imageUrl: RideyImg,
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.developnetwork.ridey" },
      { label: "App Store", href: "https://apps.apple.com/us/app/ridey/id6766027707" },
      { label: "GitHub", href: "https://github.com/Easyschools/ridey-flutter" },
    ],
  },
  {
    title: "Market Standard - Real Estate Sales",
    description:
      "I improved how brokers browse units and prices, manage leads and track reservations. I added installment plans specific to each compound and improved broker registration in Arabic and English.",
    tags: ["Flutter", "REST APIs", "Pagination"],
    scene: "market",
    summary: "Property listings, prices and reservations for brokers.",
    imageUrl: MarketStandardImg,
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.developnetwork.market_standard" },
      { label: "App Store", href: "https://apps.apple.com/us/app/market-standard/id6758703458" },
    ],
  },
  {
    title: "Najih - Bilingual Learning Platform",
    description:
      "I built Arabic and English workflows for students to browse courses, enroll, reserve payments and view scheduled lessons. Students can also download homework and submit answers to question banks.",
    tags: ["Flutter", "Bloc/Cubit", "Dio", "Firebase"],
    scene: "najih",
    summary: "A bilingual classroom for Arabic and English learners.",
    imageUrl: NajihImg,
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.developnetwork.najih" },
      { label: "App Store", href: "https://apps.apple.com/us/app/id6754694259" },
    ],
  },
  {
    title: "Crown CRM - Real Estate",
    description:
      "I built the mobile app, REST API and admin dashboard. Agents can track assigned leads, record call outcomes, schedule follow-ups and manage property viewings and resale inventory.",
    tags: ["Flutter", "REST APIs"],
    scene: "crown",
    summary: "From the first call to the property viewing.",
    imageUrl: OctCRMImg,
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wallstreetwsc.oct" },
      { label: "App Store", href: "https://apps.apple.com/us/app/oct-crm/id6837701466" },
    ],
  },
  {
    title: "Hodour - Employee Attendance",
    description:
      "I built the app, API and dashboard for photo and location verification at clock-in and clock-out, attendance history and HR requests. I verified missed checkout rules across time zones and overnight shifts with 168 end-to-end tests.",
    tags: ["Flutter", "NestJS", "REST APIs"],
    scene: "hodour",
    summary: "Attendance and HR requests across shifts and time zones.",
    imageUrl: HodourImg,
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wsc.hodour" },
      { label: "App Store", href: "https://apps.apple.com/us/app/hodour/id6829324762" },
    ],
  },
  {
    title: "L-Kanteen - Mobile Ordering (In Progress)",
    description:
      "I’m building the app, backend and admin dashboard as the sole developer. Customers can shop as guests, keep their cart when they sign in and save delivery addresses. I wrote 35 regression tests for cart quantities and saved addresses.",
    tags: ["Flutter", "NestJS", "PostgreSQL"],
    scene: "kanteen",
    summary: "Mobile snack ordering, currently in development.",
    imageUrl: LKanteenImg,
    links: [],
  },
  {
    title: "GESTIFY - Laptop Control",
    description:
      "I worked as a full-stack developer on this graduation project for 1 year. Users can control their laptops using hand gestures and face recognition to switch between accounts to change the saved settings.",
    tags: ["Python", "YOLO V5", "MYSQL"],
    imageUrl: gestifyImg,
    links: [
      { label: "Demo", href: "https://youtu.be/ySvdqMFAkds?si=lrfdqssig-1CQJFJ" },
      { label: "GitHub", href: "https://github.com/seifhisham/TouchPoint-Detection-Advancements-in-Projector-Camera-HCI" },
    ],
  },
  {
    title: "ADOORE - Clothing E-Commerce App With Admin Dashboard",
    description:
      "This is a clothing e-commerce website that I built using Next.js, Supabase, and Resend. It includes a full admin dashboard for managing products, orders, and customers.",
    tags: ["Next.js", "Supabase", "Resend"],
    imageUrl: Adoore,
    links: [
      { label: "Demo", href: "https://adoore.com.co" },
      { label: "GitHub", href: "https://github.com/seifhisham/e-store" },
    ],
  },
  
] as const;

export const skillsData = [
  "Dart",
  "Flutter",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "React",
  "Python",
  "SQL",
  "C++",
  "NestJS",
  "REST APIs",
  "Authentication & Authorization",
  "PostgreSQL",
  "Supabase",
  "Real-time Databases",
  "Firebase",
  "Tailwind CSS",
  "Bloc/Cubit",
  "Dio",
  "Figma",
  "GitHub Actions (CI/CD)",
  "Jira",
  "Meta Conversions API",
  "TikTok SDK",
  "Snapchat SDK",
  "Paymob",
  "Stripe",
  "Firebase Cloud Messaging (FCM)",
  "Google Maps API",
] as const;
