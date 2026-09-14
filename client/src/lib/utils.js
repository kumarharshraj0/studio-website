import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function optimizeImageUrl(url, width = 300) {
  if (!url) return "";

  // Handle Cloudinary
  if (url.includes("cloudinary.com")) {
    const parts = url.split("/upload/");
    if (parts.length === 2) {
      return `${parts[0]}/upload/f_auto,q_auto,w_${width},c_limit/${parts[1]}`;
    }
  }

  // Handle Unsplash
  if (url.includes("unsplash.com")) {
    // Remove existing width/quality params and add optimized ones
    const baseUrl = url.split("?")[0];
    return `${baseUrl}?auto=format&fit=crop&q=60&w=${width}`;
  }

  return url;
}

export function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
}


