<?php
/**
 * VELORA STREETWEAR | Checkout Page View
 * UAS_FASHION_ECOMMERCE - Public Checkout Gate
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CHECKOUT | VELORA STREETWEAR</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }</style>
</head>
<body class="text-white min-h-screen flex flex-col justify-between">
    <header class="border-b border-zinc-800 py-6 px-8 flex justify-between items-center bg-black">
        <div class="font-sans text-xl font-black tracking-[0.25em]">
            VELORA <span class="text-xs text-zinc-500 block font-light -mt-1 tracking-widest">STREETWEAR</span>
        </div>
        <div class="text-xs text-zinc-400 font-mono">Secure SSL Checkout</div>
    </header>

    <main class="flex-grow max-w-md mx-auto w-full p-8 flex flex-col items-center justify-center text-center">
        <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase mb-4">ACCESS SECURITY</span>
        <h1 class="text-2xl font-black uppercase tracking-wider text-white mb-2">GERBANG CHECKOUT TERKUNCI</h1>
        <p class="text-zinc-500 text-xs leading-relaxed mb-6">Untuk melanjutkan ke halaman checkout, Anda wajib melakukan otentikasi login menggunakan akun Pembeli Anda.</p>
        <a href="/login" class="px-8 py-3.5 bg-white text-black text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition">LOGIN PEMBELI</a>
    </main>

    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
