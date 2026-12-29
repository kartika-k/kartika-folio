import {
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiTypescript,
  SiNextdotjs,
  SiPython,
  SiDocker,
  SiGit,
  SiVercel,
  SiMongodb,
  SiTailwindcss,
  SiFastapi,
  SiPrisma,
  SiJavascript,
  SiGo,
  SiRedis,
  SiExpress,
  SiFlask,
  SiScikitlearn,
  SiCloudinary,
  SiRazorpay,
  SiJsonwebtokens,
  SiMysql,
  SiBackblaze,
  SiExpo,
  SiReactquery,
  SiAxios,
  SiReacthookform,
  SiZod,
} from "react-icons/si";
import { Bell, Database, Layers, Navigation, Network, Printer, Wind } from "lucide-react";
import type { IconType } from "react-icons";

import type { LucideIcon } from "lucide-react";

export const brands: Record<string, [IconType, string]> = {
  react: [SiReact, "61DAFB"],
  reactnative: [SiReact, "61DAFB"],
  typescript: [SiTypescript, "3178C6"],
  javascript: [SiJavascript, "F7DF1E"],
  tailwindcss: [SiTailwindcss, "06B6D4"],
  nodedotjs: [SiNodedotjs, "5FA04E"],
  python: [SiPython, "3776AB"],
  go: [SiGo, "00ADD8"],
  postgresql: [SiPostgresql, "4169E1"],
  mongodb: [SiMongodb, "47A248"],
  mysql: [SiMysql, "4479A1"],
  redis: [SiRedis, "DC382D"],
  docker: [SiDocker, "2496ED"],
  git: [SiGit, "F05032"],
  fastapi: [SiFastapi, "009688"],
  cloudinary: [SiCloudinary, "3448C5"],
  scikitlearn: [SiScikitlearn, "F7931E"],
  backblazeb2: [SiBackblaze, "E21E29"],
  razorpay: [SiRazorpay, "0C2451"],
  jwt: [SiJsonwebtokens, "D63AFF"],
  expo: [SiExpo, ""],
  exporouter: [SiExpo, ""],
  tanstackquery: [SiReactquery, "FF4154"],
  reactquery: [SiReactquery, "FF4154"],
  axios: [SiAxios, "5A29E4"],
  reacthookform: [SiReacthookform, "EC5990"],
  zod: [SiZod, "3E67B1"],
  nextjs: [SiNextdotjs, ""],
  vercel: [SiVercel, ""],
  express: [SiExpress, ""],
  flask: [SiFlask, ""],
  prisma: [SiPrisma, ""],
};

export const fallbacks: Record<string, [LucideIcon, string, string]> = {
  nativewind: [Wind, "#38BDF8", "#0369A1"],
  asyncstorage: [Database, "#A99AB0", "#65576C"],
  reactnavigation: [Navigation, "#A99AB0", "#65576C"],
  exponotifications: [Bell, "#A99AB0", "#65576C"],
  grpc: [Network, "#8AB5C0", "#244C5A"],
  zustand: [Layers, "#E2673A", "#E2673A"],
  escpos: [Printer, "#93A1BF", "#55617A"],
};

export function techKey(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z]/g, "")
    .replace(/^node$/, "nodedotjs")
    .replace(/^nodejs$/, "nodedotjs")
    .replace(/^nextdotjs$/, "nextjs")
    .replace(/^postgres$/, "postgresql")
    .replace(/^backblazeb$/, "backblazeb2");
}

export function techColor(name: string) {
  const key = techKey(name);
  const hex = brands[key]?.[1];
  return hex ? "#" + hex : fallbacks[key]?.[1] || "currentColor";
}


