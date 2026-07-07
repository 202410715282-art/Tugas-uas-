<?php
/**
 * VELORA STREETWEAR | Shop Catalog View
 * UAS_FASHION_ECOMMERCE - Public Shop View
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SHOP KATALOG | VELORA STREETWEAR</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }</style>
</head>
<body class="text-white min-h-screen flex flex-col justify-between">
    <header class="border-b border-zinc-800 py-6 px-8 flex justify-between items-center bg-black">
        <div class="font-sans text-xl font-black tracking-[0.25em]">
            VELORA <span class="text-xs text-zinc-500 block font-light -mt-1 tracking-widest">STREETWEAR</span>
        </div>
        <nav class="space-x-8 text-xs font-semibold tracking-widest uppercase text-zinc-400">
            <a href="/home" class="hover:text-white">Home</a>
            <a href="/shop" class="text-white">Shop</a>
            <a href="/about" class="hover:text-white">About</a>
            <a href="/cart" class="hover:text-white">Cart</a>
        </nav>
        <div><a href="/login" class="px-5 py-2 bg-[#c19a6b] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#b0885a] transition">Login</a></div>
    </header>

    <main class="flex-grow max-w-7xl mx-auto w-full p-8">
        <div class="border-b border-zinc-800 pb-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">COLLECTIONS</span>
                <h1 class="text-3xl font-black uppercase tracking-wider text-white">KATALOG UTAMA</h1>
            </div>
            <div class="text-xs font-semibold tracking-wider text-zinc-500 uppercase">Menampilkan 6 Item Premium</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- Product Item -->
            <div class="bg-zinc-950 border border-zinc-800 p-4 rounded-sm flex flex-col justify-between group cursor-pointer hover:border-[#c19a6b]/50 transition-all">
                <div class="aspect-square bg-zinc-900 border border-zinc-800 flex items-center justify-center relative overflow-hidden mb-4">
                    <span class="text-[9px] bg-red-950 text-red-400 border border-red-800/40 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold absolute top-4 right-4">POPULAR</span>
                    <span class="text-zinc-600 font-mono text-xs">Essentials Tee Image</span>
                </div>
                <div>
                    <span class="text-[#c19a6b] text-[9px] font-bold tracking-widest uppercase font-mono">ESSENTIALS</span>
                    <h3 class="text-sm font-black uppercase tracking-widest text-white mt-1 group-hover:text-[#c19a6b] transition">Essentials Heavyweight Oversized Tee</h3>
                    <p class="text-zinc-400 font-mono text-xs mt-2">Rp 550.000</p>
                </div>
                <button onclick="location.href='/login'" class="w-full py-2.5 bg-zinc-900 text-white font-bold text-[10px] uppercase tracking-widest rounded-sm mt-6 border border-zinc-800 hover:bg-white hover:text-black transition">Tambah Ke Keranjang</button>
            </div>
        </div>
    </main>

    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black mt-20">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
