<?php
/**
 * VELORA STREETWEAR | Premium Streetwear Portal
 * UAS_FASHION_ECOMMERCE - Main Application Entrypoint Router
 */

require_once __DIR__ . '/src/helpers/session.php';
require_once __DIR__ . '/src/helpers/security.php';

// Parse Uniform Resource Identifier
$request = $_SERVER['REQUEST_URI'];
$base_path = parse_url($request, PHP_URL_PATH);

// Clean path router selectors
switch ($base_path) {
    case '/':
    case '/index.php':
    case '/home':
        require __DIR__ . '/src/views/public/home.php';
        break;
        
    case '/shop':
        require __DIR__ . '/src/views/public/shop.php';
        break;
        
    case '/about':
        require __DIR__ . '/src/views/public/about.php';
        break;
        
    case '/cart':
        require __DIR__ . '/src/views/public/cart.php';
        break;

    case '/checkout':
        check_role(['buyer']);
        require __DIR__ . '/src/views/public/checkout.php';
        break;

    case '/login':
        require __DIR__ . '/src/views/public/login.php';
        break;

    case '/register':
        require __DIR__ . '/src/views/public/register.php';
        break;

    case '/buyer/dashboard':
        check_role(['buyer']);
        require __DIR__ . '/src/views/buyer/dashboard.php';
        break;

    case '/seller/dashboard':
        check_role(['seller']);
        require __DIR__ . '/src/views/seller/dashboard.php';
        break;

    case '/admin/dashboard':
        check_role(['admin']);
        require __DIR__ . '/src/views/admin/dashboard.php';
        break;

    default:
        http_response_code(404);
        require __DIR__ . '/src/views/public/404.php';
        break;
}
?>
