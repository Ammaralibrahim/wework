"use client";

import { Button } from "@/components/ui/button";

export function AuthButtons() {
  return (
    <>
      <Button
        variant="ghost"
        className="font-semibold text-white hover:text-gray-300 rounded-none"
      >
        Register
      </Button>
      <Button
        variant="default"
        className="rounded-none px-6 bg-white text-black hover:bg-gray-200"
      >
        Sign In
      </Button>
    </>
  );
}