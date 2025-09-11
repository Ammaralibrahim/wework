"use client";

import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src="/nav-logo.png"
        alt="Logo"
        width={50}
        height={50}
        className="object-contain rounded-full"
        priority
      />
    </Link>
  );
}