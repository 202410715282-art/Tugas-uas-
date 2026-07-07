<?php
/**
 * VELORA STREETWEAR - AuthController
 * UAS_FASHION_ECOMMERCE - Login and Registration secure handler
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/security.php';
require_once __DIR__ . '/../helpers/session.php';

class AuthController {
    private $db;
    private $conn;

    public function __construct() {
        $this->db = new Database();
        $this->conn = $this->db->getConnection();
    }

    // Handles user secure BCrypt login
    public function login($email, $password, $remember = false) {
        $email = filter_var(trim($email), FILTER_SANITIZE_EMAIL);
        
        $query = "SELECT * FROM users WHERE email = :email LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $user = $stmt->fetch();
            
            // Validate password hash (BCrypt)
            if (verify_password($password, $user['password'])) {
                if ($user['status'] === 'inactive') {
                    flash_message('error', 'Your account has been suspended by administration.');
                    return false;
                }
                
                // Set Session keys
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['user_name'] = $user['name'];
                $_SESSION['user_email'] = $user['email'];
                $_SESSION['user_role'] = $user['role'];
                
                // Set Remember me Token
                if ($remember) {
                    $token = bin2hex(random_bytes(32));
                    $update_query = "UPDATE users SET remember_token = :token WHERE id = :id";
                    $update_stmt = $this->conn->prepare($update_query);
                    $update_stmt->bindParam(':token', $token);
                    $update_stmt->bindParam(':id', $user['id']);
                    $update_stmt->execute();
                    
                    setcookie('remember_token', $token, time() + (86400 * 30), "/"); // 30 Days
                }
                
                flash_message('success', 'Authorization successful. Welcome to Velora!');
                return $user['role'];
            }
        }
        
        flash_message('error', 'Invalid email address or passcode combination.');
        return false;
    }

    // Handles user registration
    public function register($name, $email, $password, $role = 'buyer') {
        $name = sanitize_input($name);
        $email = filter_var(trim($email), FILTER_SANITIZE_EMAIL);
        
        // Check if exists
        $check_query = "SELECT id FROM users WHERE email = :email LIMIT 1";
        $check_stmt = $this->conn->prepare($check_query);
        $check_stmt->bindParam(':email', $email);
        $check_stmt->execute();
        
        if ($check_stmt->rowCount() > 0) {
            flash_message('error', 'A user with this email credentials already exists.');
            return false;
        }
        
        // Hashing via secure BCrypt
        $hashed_password = hash_password($password);
        $status = ($role === 'seller') ? 'pending_approval' : 'active';
        
        $insert_query = "INSERT INTO users (name, email, password, role, status) VALUES (:name, :email, :password, :role, :status)";
        $insert_stmt = $this->conn->prepare($insert_query);
        $insert_stmt->bindParam(':name', $name);
        $insert_stmt->bindParam(':email', $email);
        $insert_stmt->bindParam(':password', $hashed_password);
        $insert_stmt->bindParam(':role', $role);
        $insert_stmt->bindParam(':status', $status);
        
        if ($insert_stmt->execute()) {
            flash_message('success', 'Registration complete. Please sign in to verify.');
            return TRUE;
        }
        
        flash_message('error', 'An internal fault halted registration.');
        return false;
    }

    // Sign out
    public function logout() {
        if (isset($_COOKIE['remember_token'])) {
            unset($_COOKIE['remember_token']);
            setcookie('remember_token', '', time() - 3600, '/');
        }
        
        session_unset();
        session_destroy();
        
        session_start();
        flash_message('info', 'Secure session logged out successfully.');
    }
}
?>
