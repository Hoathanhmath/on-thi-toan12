/* ==========================================================
   CẤU HÌNH FIREBASE CHO APP ÔN THI TOÁN 12
   Thầy chỉ cần sửa file này (2 chỗ), không cần sửa file khác.
   ========================================================== */

/* 1) Dán đoạn firebaseConfig lấy ở Firebase Console
      (Project settings > Your apps > Web app > SDK setup and configuration > Config)
      thay cho đoạn mẫu bên dưới. */
window.FIREBASE_CONFIG = {
   apiKey: "AIzaSyDuGb_BAp6jUOgwi4UA4d7LCdHAXTserE0",
  authDomain: "on-thi-toan12.firebaseapp.com",
  projectId: "on-thi-toan12",
  storageBucket: "on-thi-toan12.firebasestorage.app",
  messagingSenderId: "1044399139684",
  appId: "1:1044399139684:web:0b5d4073fe013b51f42871",
  measurementId: "G-HTTR3MGP9N"
};

/* 2) Gmail của thầy cô làm Quản trị (viết thường, trong dấu ngoặc kép,
      cách nhau bằng dấu phẩy). Nhớ ghi đúng các email này trong Quy tắc
      bảo mật Firestore (file firestore.rules). */
window.ADMIN_EMAILS = [
  "nukanthanh995@gmail.com"
];
