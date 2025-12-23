<?php
/* =====================================================
   إعدادات قاعدة البيانات
   ===================================================== */

header('Content-Type: application/json; charset=utf-8');

// إعدادات قاعدة البيانات
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'libyan_league');

// محاولة الاتصال بقاعدة البيانات
try {
    $mysqli = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    // التحقق من الاتصال
    if ($mysqli->connect_error) {
        throw new Exception('خطأ في الاتصال بقاعدة البيانات: ' . $mysqli->connect_error);
    }
    
    // تعيين الترميز
    $mysqli->set_charset('utf8mb4');
    
} catch (Exception $e) {
    // في حالة الفشل، إرسال رسالة خطأ
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
    exit();
}

// =====================================================
// دوال مساعدة
// =====================================================

/**
 * دالة للتحقق من الطلب POST
 */
function isPost() {
    return $_SERVER['REQUEST_METHOD'] === 'POST';
}

/**
 * دالة للتحقق من الطلب GET
 */
function isGet() {
    return $_SERVER['REQUEST_METHOD'] === 'GET';
}

/**
 * دالة للحصول على البيانات من JSON
 */
function getJSONData() {
    $data = json_decode(file_get_contents('php://input'), true);
    return $data ?? [];
}

/**
 * دالة للاستجابة بنجاح
 */
function respond($data = true, $message = 'نجح') {
    echo json_encode([
        'success' => true,
        'message' => $message,
        'data' => $data
    ]);
    exit();
}

/**
 * دالة للاستجابة بخطأ
 */
function respondError($message = 'حدث خطأ', $statusCode = 400) {
    http_response_code($statusCode);
    echo json_encode([
        'success' => false,
        'error' => $message
    ]);
    exit();
}

/**
 * دالة للتحقق من صحة البيانات المطلوبة
 */
function validateRequired($data, $fields) {
    foreach ($fields as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            return false;
        }
    }
    return true;
}

?>
