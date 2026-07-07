<?php
/**
 * VELORA STREETWEAR - Session Helper Library
 * Handles multi-role check (admin, seller, buyer) and notifications
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function flash_message($type = null, $message = null) {
    if ($type !== null && $message !== null) {
        $_SESSION['flash'] = [
            'type' => $type, // success, error, info, warning
            'message' => $message
        ];
    } elseif (isset($_SESSION['flash'])) {
        $flash = $_SESSION['flash'];
        unset($_SESSION['flash']);
        return $flash;
    }
    return null;
}

function is_logged_in() {
    return isset($_SESSION['user_id']);
}

function get_current_user_role() {
    return isset($_SESSION['user_role']) ? $_SESSION['user_role'] : null;
}

function check_role($allowed_roles = []) {
    if (!is_logged_in()) {
        flash_message('error', 'Please register or log in to access this page');
        header("Location: /views/public/login.php");
        exit();
    }
    
    $user_role = get_current_user_role();
    if (!in_array($user_role, $allowed_roles)) {
        flash_message('error', 'Unauthorized access level for ' . ucfirst($user_role));
        header("Location: /views/public/home.php");
        exit();
    }
}
?>
