"use client";
import React from "react";

interface WebBrowserMockupProps {
  children?: React.ReactNode;
}

export const WebBrowserMockup = ({ children }: WebBrowserMockupProps) => {
  return (
    <div className="relative mx-auto w-[340px] h-[240px] md:w-[900px] md:h-[520px]">
      {/* Browser window frame */}
      <div className="absolute inset-0 rounded-xl border border-black/10 bg-white shadow-xl overflow-hidden">
        {/* Top toolbar */}
        <div className="h-12 flex items-center justify-between px-4 border-b border-black/10 bg-gradient-to-b from-white to-neutral-50">
          {/* window controls */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm" />
          </div>
          {/* address bar */}
          <div className="flex items-center gap-2 flex-1 max-w-[600px] mx-4">
            <div className="px-2 py-1 rounded-md border border-black/10 bg-white/80 backdrop-blur-sm text-xs text-gray-600 flex-1 truncate">
              https://example-shop.com/products
            </div>
            <div className="px-2 py-1 rounded-md bg-neutral-100 text-xs text-gray-700 border border-black/10">Go</div>
          </div>
          {/* profile / status */}
          <div className="text-xs text-gray-600">Live Crawler</div>
        </div>

        {/* Content area */}
        <div className="absolute top-12 left-0 right-0 bottom-0 bg-white">
          {children}
        </div>
      </div>
    </div>
  );
};