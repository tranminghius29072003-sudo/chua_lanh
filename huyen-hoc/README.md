# Cổng Tra Cứu & Phân Tích Tử Vi – Huyền Học Đông Tây

Ứng dụng web tĩnh (Single-Page App) hỗ trợ tra cứu, quy đổi lịch pháp và phân tích đối chiếu chéo giữa Mệnh lý Phương Đông và Huyền học Phương Tây, triển khai trực tiếp trên **GitHub Pages**.

## 4 Phân Khu Tính Năng Chính

1. **Công Cụ Quy Đổi Can Chi, Ngũ Hành Cục & Thần Số Học**
   - Quy đổi Âm – Dương lịch và Tiết Khí (UTC+7, giai đoạn 1920–2050).
   - Tính Tứ Trụ Bát Tự, Cung Mệnh – Cung Thân, Ngũ Hành Cục, vị trí 14 Chính Tinh, Tứ Hóa và Cung Phi Bát Trạch.
   - Tính bộ chỉ số Thần Số Học Pythagoras (Đường Đời, Ngày Sinh, Thái Độ, Sứ Mệnh, Linh Hồn, Nhân Cách) và Cung Hoàng Đạo.
   - Lưu hồ sơ nhanh bằng `localStorage` và xuất tệp **CSV (UTF-8 BOM)**.

2. **Hồ Sơ Mẫu Tương Tác (Tử Vi 12 Cung · Bát Tự · Thần Số)**
   - Thiên Bàn Tử Vi 12 cung cổ điển dạng lưới 4×4 — nhấp từng cung để xem chính tinh, phụ tinh, Tứ Hóa và tương quan tam hợp / xung chiếu.
   - Biểu đồ phân bố Ngũ Hành trực quan bằng **Chart.js v4.5.1**.
   - Biểu đồ ngày sinh Pythagoras và phân tích chu kỳ thời vận 2026–2027.

3. **Bách Khoa Toàn Thư Huyền Học Đa Môn (24 Mục / 10 Chuyên Mục)**
   - Tìm kiếm và lọc real-time theo chuyên mục: *Tử Vi Đẩu Số, Bát Tự, Thần Số Học, Ngũ Thuật & Kinh Dịch, Tam Thức, Đạo Giáo & Mật Tông, Chiêm Tinh Học, Tarot & Clow/Lenormand, Hermetic – Qabalah – Runes, Dược Thảo & Y Học*.

4. **4 Bảng Tra Cứu Chuẩn Hóa Đông – Tây**
   - Mô hình đối chiếu 3 tầng: Tiên Thiên – Hậu Thiên – Thời Vận.
   - Bảng Lập Thành Về Hạn theo tuổi mụ (Nam & Nữ, 10–97 tuổi).
   - Bảng An Tứ Hóa 10 Thiên Can & Khẩu quyết Ngũ Thử Độn.
   - Danh mục kinh điển gốc & giáo trình Đông – Tây.

## Cấu Trúc Thư Mục

```text
huyen-hoc/
├── index.html   # Cấu trúc HTML, Google Fonts & CDN (Chart.js 4.5.1, Lucide 1.43.0)
├── style.css    # Giao diện Nocturne responsive (Desktop & Mobile)
├── app.js       # Thuật toán Lịch pháp, Tử Vi, Bát Tự, Thần Số Học & Bách khoa
└── README.md    # Tài liệu dự án
```

## Triển Khai Trên GitHub Pages

1. Đẩy mã nguồn lên nhánh `main` của repository GitHub.
2. Vào **Settings → Pages → Build and deployment**:
   - Chọn **GitHub Actions** (đã cấu hình sẵn trong `.github/workflows/deploy-pages.yml`), hoặc **Deploy from a branch** (`main` / `/ (root)`).
3. Truy cập trực tiếp tại: `https://tranminghius29072003-sudo.github.io/chua_lanh/huyen-hoc/`
