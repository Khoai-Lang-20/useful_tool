# 🧰 ToolNest · Bộ Công Cụ

Bộ công cụ nhỏ chạy ngay trên trình duyệt, không cần cài đặt, không cần máy chủ.
*A small browser-based toolbox. No install, no server.*

**Made in Vietnam 🇻🇳** · Tác giả: **QNovaSkyOfficial**

## ✨ Công cụ hiện có

| Công cụ | Mô tả | File |
|---|---|---|
| 💾 **GigaFlip** | Đổi dung lượng GB (SI) ⇄ GiB. Ổ 500 GB hiện khoảng 465,66 GiB trên máy. | `gigaflip.html` |
| 🔄 **SizeShift** | Đổi MB → GB, bit, byte và nhiều đơn vị khác, kèm bảng tất cả đơn vị. | `sizeshift.html` |
| 💱 **MoneyShift** | Đổi hơn 160 loại tiền tệ, tỷ giá lấy từ mạng (cập nhật khoảng 1 lần/ngày), có lưu offline. | `moneyshift.html` |
| 🔍 **TextLens** | Đếm ký tự, từ, câu, đoạn, dòng, thời gian đọc, có thanh giới hạn ký tự. | `textlens.html` |
| 📐 **UnitWise** | Đổi đơn vị chung: độ dài, khối lượng, nhiệt độ, tốc độ, diện tích, thể tích, thời gian. | `unitwise.html` |
| 🛣️ **RoadCost** | Tính lượng xăng/điện và chi phí chuyến đi, có sẵn giá niêm yết Việt Nam, quy đổi tiền tệ theo tỷ giá trực tuyến. | `roadcost.html` |
| ⏳ **LoadTime** | Ước tính thời gian tải file từ dung lượng (MB/GB) và tốc độ mạng (Mbps). | `loadtime.html` |
| 🎲 **LuckyPick** | Vòng quay, bốc thăm nhiều người, tung đồng xu, gieo xúc xắc, có hiệu ứng và âm thanh. | `luckypick.html` |
| 🎨 **ColorDrop** | Sinh bảng mã màu ngẫu nhiên theo nhiều kiểu phối, bấm là copy HEX/RGB, xuất CSS và gradient. | `colordrop.html` |
| 🔋 **ChargeUp** | Ước tính thời gian sạc pin từ dung lượng (mAh), % hiện tại và công suất củ sạc (W). | `chargeup.html` |
| 🎯 **NestEgg** | Tính thời gian tích lũy mục tiêu hoặc hoàn vốn từ số tiền để dành mỗi tuần/tháng, có lãi suất tùy chọn. | `nestegg.html` |
| 📊 **GoalBar** | Tính % hoàn thành, số còn lại, thanh tiến độ; lưu nhiều mục tiêu trong trình duyệt, có hạn chót và sao lưu/khôi phục. | `goalbar.html` |
| 👕 **FitSwap** | Đổi size quần áo, giày dép giữa cỡ chữ (XS–XL), US/UK/EU và chiều dài bàn chân (cm). | `fitswap.html` |
| 📶 **JoinQR** | Tạo mã QR chia sẻ Wi-Fi (tên mạng, mật khẩu, WPA/WEP), tải PNG hoặc in; chạy hoàn toàn trên máy, không gửi mật khẩu đi đâu. | `joinqr.html` |
| 🔳 **QuickQR** | Tạo mã QR từ link, văn bản, điện thoại, email hoặc thông tin chuyển khoản (chuẩn VietQR); tải PNG/SVG, in, chia sẻ. | `quickqr.html` |
| 🎞️ **HertzLab** | Đo tần số quét (Hz) thực tế, FPS, độ lệch khung và độ mượt của màn hình bằng requestAnimationFrame. | `hertzlab.html` |
| 🏃 **PaceGo** | Đo tốc độ, pace, quãng đường bằng GPS khi chạy bộ, đi bộ, đạp xe, lái xe; có đồng hồ bấm giờ, tách km, vòng, lịch sử và xuất GPX. | `pacego.html` |
| 💽 **DriveMask** | Chọn ổ cần ẩn để tính giá trị NoDrives (hex 8 ký tự, thập phân) theo bảng tính KLPC-QNOVA; có lệnh .reg, CMD, PowerShell và giải mã ngược. | `drivemask.html` |
| 🎓 **GradeUp** | Tính điểm trung bình có hệ số hoặc GPA (hệ 10, 100, 4), quy đổi sang điểm chữ, và tính điểm cần đạt ở các môn còn lại để lên mục tiêu. | `gradeup.html` |
| 🔧 **TestBench** | Thử bàn phím (kẹt, nhảy phím), chuột (trái/phải/giữa, cuộn, double-click lỗi), điểm chết màn hình và cảm ứng. | `testbench.html` |
| ⌨️ **KeyFinder** | Tra cứu nhanh phím tắt Windows, macOS, Linux, trình duyệt, Excel, Word, VS Code; yêu thích và thêm phím tắt riêng. | `keyfinder.html` |
| 🔢 **TapCount** | Bộ đếm có mục tiêu, % hoàn thành, hoàn tác, nhiều bộ đếm. | `tapcount.html` |

## 🌟 Tính năng chung

- Menu khởi động (`index.html`) để chọn công cụ
- 4 ngôn ngữ: Tiếng Việt, English, 日本語, Español
- Giao diện sáng / tối / tự động
- Âm thanh bật/tắt, chỉnh âm lượng
- Chỉnh số chữ số thập phân
- Dùng được trên điện thoại và máy tính
- Khóa thu phóng (zoom) cho trải nghiệm ổn định
- Cài đặt được nhớ trong trình duyệt và dùng chung giữa các công cụ

## 📁 Cấu trúc

```
├── index.html       Menu ToolNest (chia nhóm, có Cài đặt và Giới thiệu)
├── gigaflip.html    Công cụ GigaFlip
├── sizeshift.html   Công cụ SizeShift
├── moneyshift.html  Công cụ MoneyShift (cần mạng để lấy tỷ giá)
├── textlens.html    Công cụ TextLens
├── unitwise.html    Công cụ UnitWise
├── roadcost.html    Công cụ RoadCost
├── loadtime.html    Công cụ LoadTime
├── luckypick.html   Công cụ LuckyPick
├── colordrop.html   Công cụ ColorDrop
├── chargeup.html    Công cụ ChargeUp
├── nestegg.html     Công cụ NestEgg
├── goalbar.html     Công cụ GoalBar
├── fitswap.html     Công cụ FitSwap
├── joinqr.html      Công cụ JoinQR
├── quickqr.html     Công cụ QuickQR
├── hertzlab.html    Công cụ HertzLab
├── pacego.html      Công cụ PaceGo (cần HTTPS để dùng GPS)
├── drivemask.html   Công cụ DriveMask
├── gradeup.html     Công cụ GradeUp
├── testbench.html   Công cụ TestBench
├── keyfinder.html   Công cụ KeyFinder
├── tapcount.html    Công cụ TapCount
├── prices.js        Bảng giá xăng, điện Việt Nam (sửa khi giá đổi)
├── info.js          Thông tin chủ sở hữu (hiện ở tab Giới thiệu)
├── README.md
└── LICENSE
```

## 🚀 Chạy thử

Mở `index.html` bằng trình duyệt là dùng được. Giữ các file trong cùng một thư mục.

## 💱 Nguồn tỷ giá

MoneyShift dùng [ExchangeRate-API](https://www.exchangerate-api.com) (bản Open Access, không cần khóa). Dữ liệu cập nhật khoảng một lần mỗi ngày và là tỷ giá tham khảo.

## 📄 Giấy phép

[MIT](LICENSE)
