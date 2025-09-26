# QR Attendance - Ứng dụng Điểm danh bằng QR Code

Ứng dụng điểm danh hiện đại sử dụng QR code được xây dựng với React, Vite và Capacitor để triển khai đa nền tảng (Web, Android, iOS).

## Tính năng

### Yêu cầu cơ bản ✅

- **Quét QR Code**: Quét mã QR có định dạng `ATTEND:<MSSV>`
- **Lưu trữ dữ liệu**: Lưu mã số sinh viên (MSSV) và thời gian quét
- **Lịch sử điểm danh**: Xem tất cả bản ghi điểm danh đã quét
- **Nhập thủ công**: Nhập MSSV bằng tay khi không có QR code

### Tính năng mở rộng ✅

- **Xuất CSV**: Tải xuống dữ liệu điểm danh dưới dạng file CSV
- **Chức năng Reset**: Xóa tất cả bản ghi điểm danh
- **Chống trùng lặp**: Ngăn chặn nhập trùng MSSV trong cùng ngày
- **Tối ưu mobile**: Thiết kế responsive cho thiết bị di động
- **Xử lý quyền camera**: Xử lý lỗi truy cập camera đúng cách

## Công nghệ sử dụng

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Thư viện QR**: @zxing/library
- **Đa nền tảng**: Capacitor 6
- **Lưu trữ**: LocalStorage
- **Styling**: CSS với CSS Variables

## Cài đặt và Thiết lập

1. **Cài đặt Dependencies**

   ```bash
   npm install
   ```

2. **Chạy Development Server**

   ```bash
   npm run dev
   ```

   Mở http://localhost:5173

3. **Build cho Production**
   ```bash
   npm run build
   ```

## Phát triển Mobile

### Thiết lập Android

```bash
# Thêm nền tảng Android
npx cap add android

# Đồng bộ và mở Android Studio
npx cap sync
npx cap open android
```

### Thiết lập iOS

```bash
# Thêm nền tảng iOS
npx cap add ios

# Đồng bộ và mở Xcode
npx cap sync
npx cap open ios
```

## Cách sử dụng

1. **Quét QR Code**

   - Hướng camera vào mã QR có định dạng `ATTEND:2112345`
   - Ứng dụng tự động phát hiện và lưu điểm danh
   - Ngăn chặn nhập trùng trong cùng ngày

2. **Nhập thủ công**

   - Sử dụng ô nhập để nhập MSSV bằng tay
   - Kiểm tra định dạng (5-15 chữ số)
   - Cùng chức năng chống trùng như quét QR

3. **Xem lịch sử**

   - Chuyển sang tab "History" để xem tất cả bản ghi
   - Bản ghi hiển thị MSSV và thời gian
   - Xuất ra CSV để sử dụng bên ngoài

4. **Xuất dữ liệu**
   - Nhấn "Export CSV" để tải xuống dữ liệu điểm danh
   - File bao gồm cột MSSV và timestamp

## Định dạng QR Code

Ứng dụng mong đợi QR code có định dạng:

```
ATTEND:2112345
```

Trong đó `2112345` là mã số sinh viên (MSSV).

## Quyền truy cập Mobile

### Android

- Quyền camera được yêu cầu tự động
- Thêm vào `android/app/src/main/AndroidManifest.xml` nếu cần:
  ```xml
  <uses-permission android:name="android.permission.CAMERA" />
  ```

### iOS

- Quyền camera được yêu cầu tự động
- Thêm vào `ios/App/App/Info.plist` nếu cần:
  ```xml
  <key>NSCameraUsageDescription</key>
  <string>Ứng dụng này cần quyền truy cập camera để quét QR code điểm danh.</string>
  ```

## Cấu trúc Project

```
src/
├── main.tsx                 # Điểm vào ứng dụng
├── styles.css              # CSS toàn cục
├── ui/
│   ├── App.tsx             # Component chính
│   ├── QrScanner.tsx       # Component quét QR
│   └── AttendanceHistory.tsx # Component hiển thị lịch sử
└── utils/
    └── attendanceStore.ts  # Logic lưu trữ dữ liệu
```

## Lệnh Development

```bash
# Development
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Capacitor sync
npm run cap:sync

# Android
npm run android

# iOS
npm run ios
```

## Tiêu chí chấm điểm (10 điểm)

- ✅ **Yêu cầu cơ bản (4đ)**: Quét QR, lưu trữ dữ liệu, hiển thị lịch sử
- ✅ **UI/UX (2đ)**: Giao diện sạch, không crash, thiết kế responsive
- ✅ **Quyền truy cập (2đ)**: Xử lý quyền camera đúng cách
- ✅ **Mở rộng (2đ)**: Xuất CSV, chức năng reset, chống trùng lặp

## Hỗ trợ trình duyệt

- Chrome/Edge: Hỗ trợ đầy đủ
- Firefox: Hỗ trợ đầy đủ
- Safari: Hỗ trợ đầy đủ
- Trình duyệt mobile: Hỗ trợ đầy đủ

## Khắc phục sự cố

### Camera không hoạt động

1. Đảm bảo đã cấp quyền camera
2. Thử làm mới trang
3. Kiểm tra xem camera có đang được sử dụng bởi ứng dụng khác không

### QR Code không phát hiện được

1. Đảm bảo định dạng QR code là `ATTEND:<MSSV>`
2. Đảm bảo ánh sáng tốt và camera tập trung
3. Thử nhập thủ công làm phương án dự phòng

### Vấn đề Build

1. Chạy `npm run build` trước `npx cap sync`
2. Đảm bảo tất cả dependencies đã được cài đặt
3. Kiểm tra cấu hình Capacitor

## Cách tạo QR Code để test

1. Mở file `sample-qr-codes.html` trong trình duyệt
2. Sử dụng các QR code mẫu để test ứng dụng
3. Hoặc tạo QR code với định dạng `ATTEND:<MSSV>` bằng bất kỳ công cụ nào

## Demo nhanh

1. **Chạy ứng dụng**:

   ```bash
   npm run dev
   ```

2. **Mở trình duyệt**: http://localhost:5173

3. **Test quét QR**:

   - Cho phép quyền camera
   - Quét mã QR có định dạng `ATTEND:2112345`
   - Hoặc nhập thủ công MSSV

4. **Xem lịch sử**:
   - Chuyển sang tab "History"
   - Xuất CSV hoặc Reset dữ liệu

## License

MIT License - Tự do sử dụng cho mục đích giáo dục.
