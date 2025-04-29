"use client";

import HTMLFlipBook from "react-pageflip";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <HTMLFlipBook
        width={300}
        height={500}
        className="shadow-2xl"
        startPage={0}
        showCover={true}
        drawShadow={true}
        useMouseEvents={true}
      >
        {/* Front Cover Page */}
        <div className="w-full h-full relative" data-density="hard">
          <img
            src="/1.png"
            alt="Back Cover"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Inner Pages */}
        {[1, 2, 3, 4, 5].map((page) => (
          <div
            key={page}
            className="bg-white border border-gray-300 text-xl w-full h-full text-black p-6"
          >
            <div className="flex flex-col justify-center h-full">
              <p className="text-justify">
                <strong>Page {page}:</strong> Im a paragraph. Click here to add
                your own text and edit me. It’s easy. Just click “Edit Text” or
                double click me to add your own content and make changes to the
                font. This is a great space to write a long text about your
                company and your services. You can use this space to go into a
                little more detail about your company. Talk about your team and
                what services you provide.
              </p>
            </div>
          </div>
        ))}
        {/* Blank page before back cover */}
        <div className="bg-white border border-gray-300 w-full h-full" />
        {/* Back Cover Page */}
        <div className="w-full h-full relative" data-density="hard">
          <img
            src="/2.png"
            alt="Back Cover"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </HTMLFlipBook>
    </div>
  );
}
