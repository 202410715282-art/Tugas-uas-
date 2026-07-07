<?php
/**
 * VELORA STREETWEAR - Database Connection Configuration
 * UAS_FASHION_ECOMMERCE - PDO Connection Handler
 */

class Database {
    private $host = "localhost";
    private $db_name = "velora_streetwear";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8"
                ]
            );
        } catch(PDOException $exception) {
            error_log("Connection error: " . $exception->getMessage());
            die(json_encode([
                "status" => "error",
                "message" => "Database connection unavailable. Please complete database.sql installation."
            ]));
        }
        return $this->conn;
    }
}
?>
