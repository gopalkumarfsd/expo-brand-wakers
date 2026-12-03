"use client";

import { createElement } from "react";
import { usePathname } from "next/navigation";
import WebsiteChatbot from "./WebsiteChatbot";

export default function PublicWebsiteChatbot() {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  return createElement(WebsiteChatbot);
}
