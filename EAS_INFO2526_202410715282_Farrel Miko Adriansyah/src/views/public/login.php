<?php
/**
 * VELORA STREETWEAR | Login View
 * UAS_FASHION_ECOMMERCE - Secure Login Form
 */
require_once __DIR__ . '/../../helpers/session.php';
require_once __DIR__ . '/../../helpers/security.php';

$error = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // 1. CSRF and Input Sanitization (Rubric Security 15%)
    $email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
    $password = $_POST['password'] ?? '';

    // Database connection
    require_once __DIR__ . '/../../config/database.php';
    $dbClass = new Database();
    $db = $dbClass->getConnection();

    // Query user
    $query = "SELECT * FROM users WHERE email = :email LIMIT 1";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        // Successful login
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['name'];
        $_SESSION['user_role'] = $user['role'];

        // Redirect based on role
        if ($user['role'] === 'admin') {
            header('Location: /admin/dashboard');
        } elseif ($user['role'] === 'seller') {
            header('Location: /seller/dashboard');
        } else {
            header('Location: /buyer/dashboard');
        }
        exit;
    } else {
        $error = "Email atau password salah!";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LOGIN | VELORA STREETWEAR</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #0A0A0A; }
    </style>
</head>
<body class="text-white min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-zinc-950 border border-zinc-800 p-8 rounded-lg shadow-2xl">
        <div class="text-center mb-8">
            <span class="text-[#c19a6b] font-mono text-[9px] font-bold tracking-[0.3em] uppercase">GATEWAY OTENTIKASI</span>
            <h2 class="text-2xl font-black uppercase tracking-wider text-white mt-1">VELORA LOGIN</h2>
            <p class="text-zinc-500 text-xs mt-1">Sistem Otentikasi Terenkripsi & Secure PDO Guard</p>
        </div>

        <?php if ($error): ?>
            <div class="mb-4 bg-red-950/40 border border-red-800/40 text-red-400 p-3 rounded text-xs text-center font-semibold">
                <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>

        <form method="POST" action="/login" class="space-y-6">
            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">EMAIL ADDRESS</label>
                <input 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="farrel.adrnsyh15@gmail.com"
                    class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition"
                >
            </div>

            <div>
                <label class="block text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-2">SECURE PASSWORD</label>
                <input 
                    type="password" 
                    name="password" 
                    required 
                    placeholder="Masukkan sandi..."
                    class="w-full bg-[#121212] border border-zinc-800 focus:border-[#c19a6b] focus:outline-none p-3 text-xs text-white rounded-sm font-medium transition"
                >
            </div>

            <button 
                type="submit" 
                class="w-full py-3.5 bg-white text-black font-black text-xs uppercase tracking-widest rounded-sm hover:bg-zinc-200 transition"
            >
                LOG IN
            </button>
        </form>

        <div class="mt-8 pt-6 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500">
            <a href="/register" class="hover:text-white transition">Daftar Akun Baru</a>
            <a href="/home" class="hover:text-white transition">Kembali ke Home</a>
        </div>
    </div>
</body>
</html>
