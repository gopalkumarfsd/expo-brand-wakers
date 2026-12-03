"use client";
import Link from "next/link";


export default function NextLink({ to, href, children, ...props }) {
  return <Link href={href ?? to ?? "/"} {...props}>{children}</Link>;
}
