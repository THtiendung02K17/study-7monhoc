/* Nội dung môn Tin học – Gắn vào StudyHub 7 Môn */
window.SUBJECT_CONTENT = window.SUBJECT_CONTENT || {};
window.SUBJECT_CONTENT.tin = {
  exams: window.EXAMS || [],
  flashcards: [
    { id: 'fc-01', topic: 'HĐH & PM', term: 'Hệ điều hành (OS)', hint: 'Phần mềm nền tảng của mọi máy tính', def: 'Cầu nối trung gian giữa phần cứng và người dùng/phần mềm ứng dụng, quản lí tài nguyên máy tính.', example: 'Windows, Linux, macOS, Android, iOS.' },
    { id: 'fc-02', topic: 'HĐH & PM', term: 'Phần mềm nguồn mở', hint: 'Khác với Freeware', def: 'Công khai mã nguồn, cho phép sử dụng, nghiên cứu, sửa đổi và chia sẻ theo giấy phép mở (VD: GNU GPL).', example: 'Linux, LibreOffice, Python, MySQL.' },
    { id: 'fc-03', topic: 'Phần cứng', term: 'CPU (CU + ALU)', hint: 'Bộ não máy tính', def: 'CU (điều khiển) + ALU (số học & logic) + thanh ghi + Cache. Xung nhịp đo bằng GHz.', example: 'Intel Core, AMD Ryzen, Apple M3.' },
    { id: 'fc-04', topic: 'Phần cứng', term: 'RAM vs ROM', hint: 'Bộ nhớ trong', def: 'RAM: đọc/ghi, mất dữ liệu khi tắt máy. ROM: chỉ đọc, giữ dữ liệu, lưu BIOS/UEFI.', example: 'RAM 8–32 GB.' },
    { id: 'fc-05', topic: 'Phần cứng', term: 'Cổng logic AND, OR, NOT, XOR', hint: 'Mạch số', def: 'AND: cả 2 = 1 → 1. OR: ≥1 = 1 → 1. NOT: đảo bit. XOR: khác nhau → 1.', example: 'Half Adder: S = A XOR B, C = A AND B.' },
    { id: 'fc-06', topic: 'Internet & AT', term: 'Toán tử tìm kiếm & Phishing', hint: 'An toàn Internet', def: '<code>"..."</code> nguyên cụm • <code>-từ</code> loại trừ • <code>site:</code> • <code>filetype:pdf</code>. Phishing là lừa đảo giả mạo.', example: 'Luôn bật 2FA, dùng HTTPS, không lộ OTP.' },
    { id: 'fc-07', topic: 'CSDL QH', term: 'Khóa chính (PK) & Khóa ngoại (FK)', hint: 'CSDL quan hệ', def: 'PK: duy nhất & NOT NULL. FK: tham chiếu PK bảng cha đảm bảo toàn vẹn tham chiếu.', example: 'Quan hệ N–N tách thành bảng trung gian.' },
    { id: 'fc-08', topic: 'SQL', term: 'Cấu trúc lệnh SELECT chuẩn', hint: 'S-F-W-G-H-O', def: '<code>SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ASC|DESC;</code>', example: 'WHERE lọc dòng trước; HAVING lọc nhóm sau.' }
  ],
  summaries: [
    { id: 'mm-1', title: 'Chủ đề 1 • Máy tính & Xã hội tri thức', subtitle: 'Hệ điều hành, Phần mềm, Phần cứng', sections: [{ heading: 'HĐH & Nguồn mở', items: ['Đa nhiệm, Plug and Play, BIOS/UEFI.', 'Nguồn mở (GNU GPL – copyleft) ≠ Freeware.'] }, { heading: 'Phần cứng & Logic', items: ['CPU = CU + ALU + Cache. RAM mất khi tắt máy, SSD nhanh hơn HDD.', '1 Byte = 8 bit (256 trạng thái). HDMI truyền hình + tiếng số.'] }] },
    { id: 'mm-2', title: 'Chủ đề 2–3 • Internet & Đạo đức số', subtitle: 'Đám mây, Tìm kiếm, Bảo mật', sections: [{ heading: 'Cộng tác & Bảo mật', items: ['Quyền Drive: Viewer, Commenter, Editor. Email: To, Cc, Bcc.', 'Cảnh giác phishing, tệp <code>.exe</code> lạ; bật 2FA; ưu tiên <code>https://</code>.'] }] },
    { id: 'mm-3', title: 'Chủ đề 4 • CSDL quan hệ & SQL', subtitle: 'PK/FK, DDL, DML, SELECT', sections: [{ heading: 'Mô hình & Câu lệnh', items: ['Hệ CSDL = CSDL + HQTCSDL + Phần mềm ứng dụng.', 'DDL: <code>CREATE/DROP TABLE</code>. DML: <code>INSERT/UPDATE/DELETE</code>.'] }] }
  ],
  customTabs: []
};
