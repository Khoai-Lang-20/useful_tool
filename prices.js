/* ===== BẢNG GIÁ NIÊM YẾT VIỆT NAM cho RoadCost =====
   Khi giá thay đổi, bạn chỉ cần sửa số trong file này (đơn vị: đồng) và đổi ngày "updated".
   - Xăng: Petrolimex, vùng 1, đã gồm thuế. Giá xăng được điều chỉnh mỗi tuần (thường chiều thứ Năm).
   - Điện sinh hoạt: biểu 5 bậc theo QĐ 2892/QĐ-BCT áp dụng từ 01/11/2026, ĐÃ gồm VAT 8%.
   - Trạm sạc công cộng: mức công bố của VinFast/V-Green, đã gồm VAT. */
window.PRICES = {
  updated: "2026-12-11",
  vn: {
    fuel: [
      { id: "e5",  name: "Xăng E5 RON 92-II",   price: 17928 },
      { id: "e10", name: "Xăng E10 RON 95-III", price: 18733 }
    ],
    ev: [
      { id: "home1", name: "Sạc tại nhà · EVN bậc 1 (đến 100 kWh)",  price: 2053 },
      { id: "home2", name: "Sạc tại nhà · EVN bậc 2 (101–200 kWh)",  price: 2472 },
      { id: "home3", name: "Sạc tại nhà · EVN bậc 3 (201–400 kWh)",  price: 3126 },
      { id: "home4", name: "Sạc tại nhà · EVN bậc 4 (401–700 kWh)",  price: 3732 },
      { id: "home5", name: "Sạc tại nhà · EVN bậc 5 (trên 700 kWh)", price: 4152 },
      { id: "vgreen", name: "Trạm sạc công cộng VinFast/V-Green",    price: 3858 }
    ]
  }
};
