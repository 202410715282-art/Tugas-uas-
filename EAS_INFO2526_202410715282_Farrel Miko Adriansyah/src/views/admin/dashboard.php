<?php
/**
 * VELORA STREETWEAR | Admin Dashboard View
 * UAS_FASHION_ECOMMERCE - Admin Panel
 */
require_once __DIR__ . '/../../helpers/session.php';
require_once __DIR__ . '/../../helpers/security.php';

check_role(['admin']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ADMIN DASHBOARD | VELORA STREETWEAR</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }
    </style>
</head>
<body class="text-white min-h-screen flex flex-col justify-between">
    <header class="border-b border-zinc-800 py-6 px-8 flex justify-between items-center bg-black">
        <div class="font-sans text-xl font-black tracking-[0.25em]">
            VELORA <span class="text-xs text-zinc-500 block font-light -mt-1 tracking-widest">STREETWEAR</span>
        </div>
        <div class="flex items-center space-x-4">
            <span class="text-xs text-zinc-400 font-mono">Administrator: <?php echo htmlspecialchars($_SESSION['user_name']); ?></span>
            <span class="text-[9px] bg-purple-900/40 text-purple-300 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">ADMIN</span>
            <a href="/login" class="text-xs text-zinc-400 hover:text-white underline transition">Logout</a>
        </div>
    </header>

    <main class="flex-grow max-w-7xl mx-auto w-full p-8">
        <div class="border-b border-zinc-800 pb-6 mb-8 flex justify-between items-center">
            <div>
                <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">SYSTEM CONTROL</span>
                <h1 class="text-3xl font-black uppercase tracking-wider text-white">DASHBOARD ADMIN</h1>
            </div>
            <span class="font-mono text-[10px] text-zinc-400 bg-zinc-950 px-3 py-1.5 border border-zinc-800 rounded-sm">DB ONLINE: 10 TABLES READY</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">TOTAL USERS</span>
                <p class="text-2xl font-mono font-bold text-white mt-1">15 Pengguna</p>
            </div>
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PENDING SELLER VERIFICATION</span>
                <p class="text-2xl font-mono font-bold text-purple-400 mt-1">1 Menunggu</p>
            </div>
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">SISTEM INTEGRITAS</span>
                <p class="text-2xl font-mono font-bold text-green-400 mt-1">100% SECURE</p>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- User Control -->
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <h3 class="text-xs font-black uppercase tracking-widest text-[#c19a6b] mb-4">VERIFIKASI PENDAFTARAN SELLER</h3>
                <div class="space-y-4">
                    <div class="p-4 border border-zinc-800 bg-[#121212] flex justify-between items-center rounded-sm">
                        <div>
                            <p class="text-xs font-bold text-white">Farrel Adrian</p>
                            <p class="text-[10px] text-zinc-500 font-mono">farrel.seller@gmail.com</p>
                        </div>
                        <div class="space-x-2">
                            <button class="px-2.5 py-1.5 bg-green-900/60 text-green-300 hover:bg-green-800 text-[9px] uppercase font-bold rounded-sm transition">Setujui</button>
                            <button class="px-2.5 py-1.5 bg-red-900/60 text-red-300 hover:bg-red-800 text-[9px] uppercase font-bold rounded-sm transition">Tolak</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Category Manager -->
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <h3 class="text-xs font-black uppercase tracking-widest text-[#c19a6b] mb-4">MANAJEMEN KATEGORI PRODUK</h3>
                <div class="space-y-3">
                    <div class="flex justify-between items-center py-2.5 border-b border-zinc-900 text-xs font-medium">
                        <span class="text-white font-bold uppercase">1. T-Shirts & Outerwear</span>
                        <button class="text-red-400 text-[10px] hover:text-red-300 uppercase font-mono">Hapus</button>
                    </div>
                    <div class="flex justify-between items-center py-2.5 border-b border-zinc-900 text-xs font-medium">
                        <span class="text-white font-bold uppercase">2. Pants & Denim</span>
                        <button class="text-red-400 text-[10px] hover:text-red-300 uppercase font-mono">Hapus</button>
                    </div>
                    <div class="flex justify-between items-center py-2.5 border-b border-zinc-900 text-xs font-medium">
                        <span class="text-white font-bold uppercase">3. Luxury Accessories</span>
                        <button class="text-red-400 text-[10px] hover:text-red-300 uppercase font-mono">Hapus</button>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black mt-20">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
