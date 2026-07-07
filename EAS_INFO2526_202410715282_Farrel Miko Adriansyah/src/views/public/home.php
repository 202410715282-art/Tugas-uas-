<?php
/**
 * VELORA STREETWEAR | Public Home View
 * UAS_FASHION_ECOMMERCE - Public Landing Page
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VELORA STREETWEAR | Premium Streetwear Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }
    </style>
</head>
<body class="text-white min-h-screen flex flex-col justify-between">
    <!-- Header/Nav -->
    <header class="border-b border-zinc-800 py-6 px-8 flex justify-between items-center bg-black">
        <div class="font-sans text-xl font-black tracking-[0.25em]">
            VELORA <span class="text-xs text-zinc-500 block font-light -mt-1 tracking-widest">STREETWEAR</span>
        </div>
        <nav class="space-x-8 text-xs font-semibold tracking-widest uppercase text-zinc-400">
            <a href="/home" class="text-white">Home</a>
            <a href="/shop" class="hover:text-white">Shop</a>
            <a href="/about" class="hover:text-white">About</a>
            <a href="/cart" class="hover:text-white">Cart</a>
        </nav>
        <div>
            <a href="/login" class="px-5 py-2 bg-[#c19a6b] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#b0885a] transition">Login</a>
        </div>
    </header>

    <!-- Main Hero -->
    <main class="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 max-w-4xl mx-auto">
        <span class="text-[#c19a6b] font-mono text-xs font-black tracking-[0.3em] uppercase mb-4">LIMITED COUTURE RELEASE</span>
        <h1 class="text-5xl sm:text-7xl font-black uppercase tracking-tight mb-6">
            ELEVATING THE CURBSIDE NARRATIVE.
        </h1>
        <p class="text-zinc-400 text-sm max-w-xl mx-auto mb-10 leading-relaxed">
            Eksplorasi koleksi streetwear premium yang dirancang khusus untuk memadukan estetika modern, kenyamanan maksimal, dan material eksklusif kualitas tinggi.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
            <a href="/shop" class="px-8 py-4 bg-white text-black text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition">Mulai Belanja</a>
            <a href="/login" class="px-8 py-4 border border-zinc-700 hover:border-white text-xs font-black tracking-widest uppercase transition">Uji Coba 4 Role</a>
        </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
