import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatPhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function validateEgyptianPhone(phone: string): boolean {
  const clean = phone.replace(/\D/g, "");
  return /^01[0125]\d{8}$/.test(clean);
}

export function validateArabicName(name: string): boolean {
  return /^[\u0600-\u06FF\s]{3,}$/.test(name.trim());
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .substring(0, 50);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
}
