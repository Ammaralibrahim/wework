"use client";

import { Button } from "@/components/ui/button";

export function AuthButtons() {
  return (
    <div className="flex items-center space-x-3">
      <Button
        variant="ghost"
        className="font-semibold text-white hover:text-gray-200 hover:bg-white/10 rounded-full px-6 py-2 transition-all duration-300"
      >
        Register
      </Button>
      <Button
        variant="default"
        className="rounded-full px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
      >
        Sign In
      </Button>
    </div>
  );
}