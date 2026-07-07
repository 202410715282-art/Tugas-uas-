<?php
/**
 * VELORA STREETWEAR | Cart View
 * UAS_FASHION_ECOMMERCE - Public Shopping Cart Page
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KERANJANG | VELORA STREETWEAR</title>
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
            <a href="/shop" class="hover:text-white">Shop</a>
            <a href="/about" class="hover:text-white">About</a>
            <a href="/cart" class="text-white">Cart</a>
        </nav>
        <div><a href="/login" class="px-5 py-2 bg-[#c19a6b] text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#b0885a] transition">Login</a></div>
    </header>

    <main class="flex-grow max-w-4xl mx-auto w-full p-8 flex flex-col items-center justify-center text-center">
        <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase mb-4">SHOPPING BAG</span>
        <h1 class="text-3xl font-black uppercase tracking-wider text-white mb-4">KERANJANG BELANJA</h1>
        <p class="text-zinc-500 text-xs max-w-md mb-8">Keranjang belanja Anda saat ini kosong. Anda harus masuk ke akun Anda terlebih dahulu untuk menyimpan item keranjang secara permanen.</p>
        <div class="flex gap-4">
            <a href="/shop" class="px-6 py-3 bg-white text-black text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition">LIHAT KATALOG</a>
            <a href="/login" class="px-6 py-3 border border-zinc-800 hover:border-white text-xs font-black tracking-widest uppercase transition">LOG IN SEKARANG</a>
        </div>
    </main>

    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
