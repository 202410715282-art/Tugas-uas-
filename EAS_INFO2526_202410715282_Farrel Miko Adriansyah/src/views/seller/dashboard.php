<?php
/**
 * VELORA STREETWEAR | Seller Dashboard View
 * UAS_FASHION_ECOMMERCE - Seller Panel
 */
require_once __DIR__ . '/../../helpers/session.php';
require_once __DIR__ . '/../../helpers/security.php';

check_role(['seller']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SELLER DASHBOARD | VELORA STREETWEAR</title>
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
            <span class="text-xs text-zinc-400 font-mono">Seller: <?php echo htmlspecialchars($_SESSION['user_name']); ?></span>
            <span class="text-[9px] bg-amber-900/40 text-amber-300 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">SELLER</span>
            <a href="/login" class="text-xs text-zinc-400 hover:text-white underline transition">Logout</a>
        </div>
    </header>

    <main class="flex-grow max-w-7xl mx-auto w-full p-8">
        <div class="border-b border-zinc-800 pb-6 mb-8 flex justify-between items-center">
            <div>
                <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">PARTNER CONSOLE</span>
                <h1 class="text-3xl font-black uppercase tracking-wider text-white">DASHBOARD PENJUAL</h1>
            </div>
            <button class="px-5 py-2.5 bg-[#c19a6b] text-black text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-[#b0885a] transition">TAMBAH PRODUK BARU</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">TOTAL PENJUALAN</span>
                <p class="text-2xl font-mono font-bold text-white mt-1">Rp 12.450.000</p>
            </div>
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PESANAN BARU</span>
                <p class="text-2xl font-mono font-bold text-green-400 mt-1">2 Order</p>
            </div>
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">TOTAL PRODUK AKTIF</span>
                <p class="text-2xl font-mono font-bold text-white mt-1">6 Item</p>
            </div>
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PRODUK HABIS</span>
                <p class="text-2xl font-mono font-bold text-red-400 mt-1">0 Item</p>
            </div>
        </div>

        <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
            <h3 class="text-xs font-black uppercase tracking-widest text-[#c19a6b] mb-4">DAFTAR KATALOG ANDA</h3>
            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs font-medium text-zinc-400">
                    <thead>
                        <tr class="border-b border-zinc-900 text-[10px] text-zinc-500 uppercase tracking-wider font-bold">
                            <th class="py-3">Produk</th>
                            <th class="py-3">Kategori</th>
                            <th class="py-3">Harga</th>
                            <th class="py-3">Stok</th>
                            <th class="py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-zinc-900">
                            <td class="py-4">
                                <div class="flex items-center space-x-3">
                                    <span class="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-sm inline-block"></span>
                                    <div>
                                        <p class="font-bold text-white uppercase">Essentials Heavyweight Oversized Tee</p>
                                        <p class="text-[9px] text-zinc-500">Slug: essentials-heavyweight-oversized-tee</p>
                                    </div>
                                </div>
                            </td>
                            <td class="py-4">T-Shirts</td>
                            <td class="py-4 font-mono">Rp 550.000</td>
                            <td class="py-4 font-mono text-green-400">45 Unit</td>
                            <td class="py-4 text-right space-x-2">
                                <button class="px-2.5 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white text-[9px] uppercase font-bold rounded-sm hover:bg-zinc-900 transition">Edit Stok</button>
                                <button class="px-2.5 py-1.5 border border-red-900/40 text-red-400 hover:text-red-300 text-[9px] uppercase font-bold rounded-sm hover:bg-red-950/20 transition">Hapus</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </main>

    <footer class="border-t border-zinc-900 py-6 px-8 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-wider bg-black mt-20">
        &copy; 2026 VELORA STREETWEAR. UAS INFO2425 INDIVIDUAL PROJECT.
    </footer>
</body>
</html>
