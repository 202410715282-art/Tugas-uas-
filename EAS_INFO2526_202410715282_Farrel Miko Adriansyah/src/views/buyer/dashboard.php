<?php
/**
 * VELORA STREETWEAR | Buyer Dashboard View
 * UAS_FASHION_ECOMMERCE - Buyer Panel
 */
require_once __DIR__ . '/../../helpers/session.php';
require_once __DIR__ . '/../../helpers/security.php';

check_role(['buyer']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BUYER DASHBOARD | VELORA STREETWEAR</title>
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
            <span class="text-xs text-zinc-400 font-mono">Halo, <?php echo htmlspecialchars($_SESSION['user_name']); ?></span>
            <span class="text-[9px] bg-blue-900/40 text-blue-300 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">BUYER</span>
            <a href="/login" class="text-xs text-zinc-400 hover:text-white underline transition">Logout</a>
        </div>
    </header>

    <main class="flex-grow max-w-7xl mx-auto w-full p-8">
        <div class="border-b border-zinc-800 pb-6 mb-8 flex justify-between items-center">
            <div>
                <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">MEMBER PANEL</span>
                <h1 class="text-3xl font-black uppercase tracking-wider text-white">DASHBOARD PEMBELI</h1>
            </div>
            <a href="/shop" class="px-5 py-2.5 bg-white text-black text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-zinc-200 transition">LANJUTKAN BELANJA</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Order History -->
            <div class="md:col-span-2 bg-zinc-950 border border-zinc-800 p-6 rounded-sm">
                <h3 class="text-xs font-black uppercase tracking-widest text-[#c19a6b] mb-4">RIWAYAT TRANSAKSI ANDA</h3>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs font-medium text-zinc-400">
                        <thead>
                            <tr class="border-b border-zinc-900 text-[10px] text-zinc-500 uppercase tracking-wider font-bold">
                                <th class="py-3">No. Invoice</th>
                                <th class="py-3">Tanggal</th>
                                <th class="py-3">Total</th>
                                <th class="py-3">Status</th>
                                <th class="py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="border-b border-zinc-900">
                                <td class="py-4 font-mono font-bold text-white">#INV-2026-001</td>
                                <td class="py-4">07 Jul 2026</td>
                                <td class="py-4 font-mono">Rp 1.450.000</td>
                                <td class="py-4">
                                    <span class="text-[9px] bg-amber-950/40 text-amber-500 px-2 py-0.5 rounded uppercase font-bold tracking-wider">Unpaid</span>
                                </td>
                                <td class="py-4 text-right">
                                    <button class="px-3 py-1 bg-[#c19a6b] text-black font-bold text-[9px] uppercase rounded-sm hover:bg-amber-600 transition">Upload Bukti</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Profile Info -->
            <div class="bg-zinc-950 border border-zinc-800 p-6 rounded-sm space-y-6">
                <div>
                    <h3 class="text-xs font-black uppercase tracking-widest text-[#c19a6b] mb-3">INFORMASI AKUN</h3>
                    <div class="space-y-2 text-xs font-medium">
                        <p class="text-zinc-500">Nama Lengkap:</p>
                        <p class="text-white font-bold"><?php echo htmlspecialchars($_SESSION['user_name']); ?></p>
                        <p class="text-zinc-500 mt-4">Alamat Pengiriman:</p>
                        <p class="text-white italic leading-relaxed">Sudirman Central Business District (SCBD), Jakarta Selatan</p>
                    </div>
                </div>
                <div class="pt-6 border-t border-zinc-900">
                    <h3 class="text-xs font-black uppercase tracking-widest text-zinc-500 mb-2">VOUCHER SAYA</h3>
                    <div class="bg-[#c19a6b]/10 border border-[#c19a6b]/30 p-3 rounded-sm text-center">
                        <span class="font-mono text-xs font-bold text-[#c19a6b] tracking-widest uppercase">VELORA_FEST_20</span>
                        <p class="text-[9px] text-zinc-400 mt-1 font-semibold">Potongan langsung 20% untuk semua item</p>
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
