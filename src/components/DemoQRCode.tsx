import React, { useState, useEffect } from 'react';
import { QrCode, X, Copy, Check, ExternalLink, Smartphone } from 'lucide-react';

export default function DemoQRCode() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    // Dynamically detect current URL and auto-convert private Dev URL to public Shared Preview URL
    if (typeof window !== 'undefined') {
      let url = window.location.href;
      if (url.includes('ais-dev-')) {
        url = url.replace('ais-dev-', 'ais-pre-');
      }
      setCurrentUrl(url);
    }
  }, [isOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&color=0-0-0&bgcolor=255-255-255`;

  return (
    <>
      {/* Floating Demo Trigger Button (Bottom-Left to avoid overlap with system toast) */}
      <button
        id="demo-qr-trigger"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-3 bg-[#111111] border border-[#c19a6b]/60 text-[#c19a6b] rounded-full shadow-2xl hover:bg-[#c19a6b] hover:text-black hover:border-transparent transition-all duration-300 transform hover:scale-105 font-sans font-bold text-xs tracking-wider uppercase cursor-pointer"
        title="Demo Mobile QR Code"
      >
        <QrCode className="w-4 h-4 animate-pulse" />
        <span>Scan QR Demo</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
          id="demo-qr-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Container */}
          <div 
            id="demo-qr-modal"
            className="relative w-full max-w-md bg-[#0D0D0D] border border-zinc-800 rounded-lg p-6 sm:p-8 shadow-2xl text-center transform transition-all duration-300 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon Header */}
            <div className="mx-auto w-12 h-12 rounded-full bg-[#c19a6b]/10 border border-[#c19a6b]/30 flex items-center justify-center text-[#c19a6b] mb-4">
              <Smartphone className="w-6 h-6" />
            </div>

            {/* Titles */}
            <h3 className="font-sans text-xl font-black tracking-[0.2em] text-white uppercase">
              VELORA MOBILE DEMO
            </h3>
            <p className="text-[#c19a6b] font-mono text-[9px] tracking-widest uppercase mt-1 mb-4 font-bold">
              Scan / Share with Lecturers & Students
            </p>

            {/* Description */}
            <p className="text-zinc-400 text-xs leading-relaxed font-sans max-w-sm mx-auto mb-4">
              Pindai kode QR di bawah menggunakan kamera HP rekan mahasiswa atau dosen Anda. Tautan ini telah dikonfigurasi menggunakan <strong>Shared Public URL</strong> agar bisa dibuka secara instan di perangkat eksternal apa pun tanpa memerlukan login akun pengembang.
            </p>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 font-mono text-[9px] font-bold uppercase tracking-wider mb-6 mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Public Link Optimized (No Login Wall)
            </div>

            {/* QR Code Container */}
            <div className="relative mx-auto w-52 h-52 bg-white p-3 rounded-md shadow-inner flex items-center justify-center mb-6 border-4 border-zinc-900 group">
              <img 
                src={qrImageUrl} 
                alt="Demo App QR Code" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none rounded-md" />
            </div>

            {/* URL Display and Action Buttons */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-2 bg-[#141414] rounded border border-white/5 font-mono text-[10px] text-zinc-400">
                <span className="truncate flex-1 text-left select-all">{currentUrl}</span>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded hover:bg-white/5 text-zinc-400 hover:text-[#c19a6b] transition-colors cursor-pointer flex items-center justify-center"
                  title="Salin Tautan"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Action buttons inside modal */}
              <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold tracking-wider font-mono">
                <button
                  onClick={() => setIsOpen(false)}
                  className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded transition-colors"
                >
                  Tutup Panel
                </button>
                <a
                  href={currentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-[#c19a6b]/15 text-[#c19a6b] hover:bg-[#c19a6b]/30 rounded transition-colors border border-[#c19a6b]/30 flex items-center justify-center gap-1"
                >
                  <span>Buka Tab Baru</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Small Hint Footer */}
            <div className="mt-6 pt-4 border-t border-white/5 text-[9px] text-zinc-500 font-mono">
              Tips: Gunakan "UAS DEMO PANEL" di bar navigasi atas untuk berpindah peran (Guest, Buyer, Seller, Admin) saat mempresentasikan fitur web.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
