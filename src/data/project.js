// Single source of official project/team information. No personal contact data.
export const project = Object.freeze({
  title: 'Xây dựng mô hình tính toán và mô phỏng quá trình chuẩn độ axit–bazơ',
  copyright: '© 2026 Acid–Base Titration Simulator · Nhóm thực hiện đề tài',
  adviser: 'TS. Nguyễn Trọng Quang', department: 'KTHH', faculty: 'Khoa Hóa và Khoa học sự sống',
  members: Object.freeze([
    { name: 'Nguyễn Bắc Hà', className: '67ANM2', major: 'Công nghệ thông tin' },
    { name: 'Đồng Nhật Anh', className: '65KTH2', major: 'Hóa và Khoa học sự sống' },
    { name: 'Nguyễn Đình Tuấn', className: '65KTH2', major: 'Hóa và Khoa học sự sống' },
    { name: 'Nguyễn Bùi Bảo Ngọc', className: '67KTH2', major: 'Hóa và Khoa học sự sống' },
  ].map(Object.freeze)),
});
