<?php
/**
 * VELORA STREETWEAR | Register View
 * UAS_FASHION_ECOMMERCE - Secure Registration
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REGISTER | VELORA STREETWEAR</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }</style>
</head>
<body class="text-white min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-zinc-950 border border-zinc-800 p-8 rounded-lg shadow-2xl">
        <div class="text-center mb-8">
            <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">REGISTRASI AKUN</span>
            <h2 class="text-2xl font-black uppercase tracking-wider text-white mt-1">DAFTAR VELORA</h2>
            <p class="text-zinc-500 text-xs mt-1">Buat akun pembeli atau ajukan permohonan penjual secara terenkripsi</p>
        </div>

        <form method="POST" action="/login" class="space-y-4">
            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">FULL NAME</label>
                <input type="text" name="name" required placeholder="Ahmad Farrel" class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition">
            </div>
            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">EMAIL ADDRESS</label>
                <input type="email" name="email" required placeholder="farrel.buyer@gmail.com" class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition">
            </div>
            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">SECURE PASSWORD</label>
                <input type="password" name="password" required placeholder="Buat sandi rumit..." class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition">
            </div>
            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">DAFTAR SEBAGAI</label>
                <select name="role" class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition">
                    <option value="buyer">Pembeli (Buyer) - Akses Langsung</option>
                    <option value="seller">Penjual (Seller) - Butuh Verifikasi Admin</option>
                </select>
            </div>

            <button type="submit" class="w-full py-3.5 bg-[#c19a6b] text-black font-black text-xs uppercase tracking-widest rounded-sm hover:bg-[#b0885a] transition mt-4">DAFTAR SEKARANG</button>
        </form>

        <div class="mt-8 pt-6 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500">
            <a href="/login" class="hover:text-white transition">Sudah Punya Akun? Login</a>
            <a href="/home" class="hover:text-white transition">Kembali ke Home</a>
        </div>
    </div>
</body>
</html>
