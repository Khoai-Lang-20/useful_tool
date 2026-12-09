# 🧰 Bộ Công Cụ · Toolbox

Bộ công cụ nhỏ chạy ngay trên trình duyệt, không cần cài đặt, không cần máy chủ.
*A small browser-based toolbox. No install, no server.*

**Made in Vietnam 🇻🇳**

## ✨ Công cụ hiện có

| Công cụ | Mô tả | File |
|---|---|---|
| 💾 **GigaFlip** | Đổi dung lượng GB (SI) ⇄ GiB. Ổ 500 GB hiện khoảng 465,66 GiB trên máy. | `gigaflip.html` |
| 🔄 **SizeShift** | Đổi MB → GB, bit, byte và nhiều đơn vị khác, kèm bảng tất cả đơn vị. | `sizeshift.html` |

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
├── index.html       Menu khởi động
├── gigaflip.html    Công cụ GigaFlip
├── sizeshift.html   Công cụ SizeShift
├── info.js          Thông tin chủ sở hữu (hiện ở tab Giới thiệu)
├── README.md
└── LICENSE
```

## 🚀 Chạy thử

Mở `index.html` bằng trình duyệt là dùng được. Giữ các file trong cùng một thư mục.

## 🌐 Đưa lên GitHub Pages

1. Vào **Settings → Pages**
2. Ở **Source**, chọn nhánh `main` và thư mục `/ (root)`
3. Lưu lại, vài phút sau trang sẽ chạy tại `https://<tên-đăng-nhập>.github.io/<tên-repo>/`

## ➕ Thêm công cụ mới

1. Tạo file HTML mới, ví dụ `tool.html`
2. Mở `index.html`, thêm một dòng vào mảng `TOOLS`:

```js
{icon:"🔧",name:"Tên công cụ",href:"tool.html",desc:{vi:"Mô tả",en:"Description"}},
```

## 👤 Thông tin chủ sở hữu

Sửa file `info.js` để đổi tên, vai trò, email, GitHub và website. Thông tin này chỉ hiện ở tab **Giới thiệu** của từng công cụ.

> Repo công khai ai cũng xem được. Đừng ghi số điện thoại, địa chỉ nhà hay thông tin nhạy cảm.

## 📄 Giấy phép

[MIT](LICENSE)
