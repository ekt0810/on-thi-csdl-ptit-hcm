# Ôn Cơ sở dữ liệu - PTIT HCM

Trang ôn tập tĩnh bằng tiếng Việt, chạy trên GitHub Pages và không cần khóa AI.

**Mở trang:** https://ekt0810.github.io/on-thi-csdl-ptit-hcm/

- 8 chủ đề, ví dụ và lỗi thường gặp.
- 2 đề trắc nghiệm, tổng cộng 40 câu; chấm điểm và giải thích sau khi nộp.
- Đánh dấu câu hỏi, quay lại câu cần ôn, lưu tiến độ trên cùng trình duyệt.
- PDF 35 trang, thêm 6 bài tự luận và lời giải.

Đây là tài liệu tự biên soạn, đối chiếu danh mục bài giảng INT1313 được cung cấp và nguồn tham khảo công khai. Không phải đề thi chính thức hoặc ngân hàng hiện hành được PTIT xác nhận. Nguồn chi tiết nằm trong PDF và mục Tài liệu trên trang.

## Chạy trên máy

```sh
python -m http.server 8000
```

Mở http://localhost:8000. Không có bước build, thư viện bên ngoài hoặc máy chủ ứng dụng. Dữ liệu tiến độ được lưu bằng `localStorage`; xóa dữ liệu trình duyệt sẽ xóa tiến độ. Không có đồng bộ giữa các thiết bị.

## Cấu trúc

- `index.html`, `styles.css`, `app.js`: giao diện và chức năng.
- `data.js`: nội dung học, câu hỏi, đáp án và giải thích.
- `materials/On_thi_CSDL_PTIT_HCM.pdf`: bản đọc và tải về.

Đây là trang ôn thi độc lập, không phải bản cài của OpenMAIC. Muốn dùng giáo viên AI OpenMAIC cần triển khai ứng dụng đó cùng máy chủ và dịch vụ AI riêng.
