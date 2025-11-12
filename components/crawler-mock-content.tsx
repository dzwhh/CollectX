"use client";
import React from "react";

export const CrawlerMockContent = () => {
  return (
    <div className="h-full w-full grid grid-cols-12">
      {/* Sidebar: Agent & crawl configuration */}
      <div className="col-span-12 md:col-span-4 border-r border-black/10 p-4 space-y-4 bg-white">
        <div>
          <div className="text-xs text-gray-500">Target</div>
          <div className="mt-1 px-2 py-1 rounded-md border border-black/10 text-xs text-gray-700 bg-white">https://example-shop.com/products</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-gray-500">Depth</div>
            <div className="mt-1 px-2 py-1 rounded-md border border-black/10 text-xs text-gray-700 bg-white">2</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">Concurrency</div>
            <div className="mt-1 px-2 py-1 rounded-md border border-black/10 text-xs text-gray-700 bg-white">8</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">AI Selectors</div>
          <div className="h-5 w-9 rounded-full bg-neutral-200 relative">
            <span className="absolute left-0 top-0 h-5 w-5 rounded-full bg-white shadow border border-black/10 translate-x-4 transition-transform" />
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Agent Profile</div>
          <div className="mt-1 px-2 py-1 rounded-md border border-black/10 text-xs text-gray-700 bg-white">product-monitor</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-2 py-1 rounded-md bg-neutral-100 text-xs text-gray-700 border border-black/10">Start</div>
          <div className="px-2 py-1 rounded-md bg-white text-xs text-gray-700 border border-black/10">Pause</div>
        </div>
      </div>

      {/* Main: Status, data and logs */}
      <div className="col-span-12 md:col-span-8 p-4 space-y-4">
        {/* Status bar */}
        <div className="flex items-center justify-between rounded-md border border-black/10 bg-neutral-50 px-3 py-2">
          <div className="text-xs text-gray-700">Crawl Status: <span className="text-green-600">Running</span></div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>fps 24</span>
            <span>qps 18</span>
            <span>updated 2s ago</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-2 py-1 rounded-md bg-black text-white">Data</div>
          <div className="px-2 py-1 rounded-md bg-neutral-100 text-gray-700">Overview</div>
          <div className="px-2 py-1 rounded-md bg-neutral-100 text-gray-700">Logs</div>
        </div>

        {/* Data table */}
        <div className="rounded-md border border-black/10 overflow-hidden">
          <div className="grid grid-cols-12 bg-neutral-100 text-xs text-gray-700">
            <div className="col-span-5 px-3 py-2">Title</div>
            <div className="col-span-2 px-3 py-2">Price</div>
            <div className="col-span-4 px-3 py-2">URL</div>
            <div className="col-span-1 px-3 py-2">Updated</div>
          </div>
          <div className="grid grid-cols-12 text-xs border-t border-black/5">
            <div className="col-span-5 px-3 py-2 truncate">Wireless Headphones Pro</div>
            <div className="col-span-2 px-3 py-2">$199.00</div>
            <div className="col-span-4 px-3 py-2 truncate text-blue-600">example-shop.com/products/whp</div>
            <div className="col-span-1 px-3 py-2"><span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" /></div>
          </div>
          <div className="grid grid-cols-12 text-xs border-t border-black/5">
            <div className="col-span-5 px-3 py-2 truncate">Smart Watch Series 5</div>
            <div className="col-span-2 px-3 py-2">$349.00</div>
            <div className="col-span-4 px-3 py-2 truncate text-blue-600">example-shop.com/products/sws5</div>
            <div className="col-span-1 px-3 py-2">2s</div>
          </div>
        </div>

        {/* Web content cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Product card 1 */}
          <div className="rounded-lg border border-black/10 bg-white shadow-sm overflow-hidden">
            <div className="aspect-[16/9] bg-neutral-100 flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                <path d="M3 5.5C3 4.67157 3.67157 4 4.5 4H19.5C20.3284 4 21 4.67157 21 5.5V15.5C21 16.3284 20.3284 17 19.5 17H4.5C3.67157 17 3 16.3284 3 15.5V5.5Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M3 19H21" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </div>
            <div className="p-3 space-y-2">
              <div className="text-sm font-medium text-gray-800">Wireless Headphones Pro</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">$199.00</span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-green-100 text-green-700 border border-green-200">In Stock</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-yellow-600">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span>4.6</span>
                <span className="text-gray-400">•</span>
                <a className="text-blue-600 truncate" href="#">example-shop.com/products/whp</a>
              </div>
            </div>
          </div>

          {/* Product card 2 */}
          <div className="rounded-lg border border-black/10 bg-white shadow-sm overflow-hidden">
            <div className="aspect-[16/9] bg-neutral-100 flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                <path d="M3 5.5C3 4.67157 3.67157 4 4.5 4H19.5C20.3284 4 21 4.67157 21 5.5V15.5C21 16.3284 20.3284 17 19.5 17H4.5C3.67157 17 3 16.3284 3 15.5V5.5Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M3 19H21" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </div>
            <div className="p-3 space-y-2">
              <div className="text-sm font-medium text-gray-800">Smart Watch Series 5</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">$349.00</span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-orange-100 text-orange-700 border border-orange-200">Low Stock</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-yellow-600">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span>4.3</span>
                <span className="text-gray-400">•</span>
                <a className="text-blue-600 truncate" href="#">example-shop.com/products/sws5</a>
              </div>
            </div>
          </div>

          {/* Product card 3 */}
          <div className="rounded-lg border border-black/10 bg-white shadow-sm overflow-hidden">
            <div className="aspect-[16/9] bg-neutral-100 flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                <path d="M3 5.5C3 4.67157 3.67157 4 4.5 4H19.5C20.3284 4 21 4.67157 21 5.5V15.5C21 16.3284 20.3284 17 19.5 17H4.5C3.67157 17 3 16.3284 3 15.5V5.5Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M3 19H21" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </div>
            <div className="p-3 space-y-2">
              <div className="text-sm font-medium text-gray-800">Bluetooth Speaker Mini</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">$59.00</span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-gray-100 text-gray-700 border border-gray-200">Out of Stock</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-yellow-600">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span>4.1</span>
                <span className="text-gray-400">•</span>
                <a className="text-blue-600 truncate" href="#">example-shop.com/products/bsm</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};