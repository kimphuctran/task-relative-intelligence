# Hộ chiếu sản phẩm liên kết

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

Kim Duc Tran · Xianyi Zeng · Xuemei Ding · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Bốn nhà máy có thể dự đoán hệ số phát thải carbon của nhà máy thứ năm không?

Bốn nhà máy dệt cùng học hệ số phát thải carbon khi nhuộm. Nhà máy mới dùng quy trình khác. Trước khi dùng thông tin hộ chiếu, hãy so sánh khoảng dự đoán từ bốn đối tác với khoảng hiệu chuẩn lại trên các lô tại chỗ.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/experiments/federated-product-passports/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Transferring textile process impact factors between suppliers for use in digital product passports*  
Kim Duc Tran, Xianyi Zeng, Xuemei Ding và Kim Phuc Tran · **Đang phản biện**

[![Hệ số phát thải carbon của 40 lô nhuộm mới](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=vi)

### Bối cảnh nghiên cứu

Năm **2020**, Kim Phuc Tran bắt đầu chủ trì dự án học liên kết trong y tế và tham gia chương trình Tex-CARE về thời trang tuần hoàn. Nhà cung cấp dệt may có thể kiểm tra độ bất định của một ước lượng môi trường học từ các nhà máy khác bằng cách nào?

Bản thảo trước có tên *FedLCA-DPP: Federated environmental-factor estimation with calibrated uncertainty and tamper-evident evidence for textile digital product passports*.

## Thí nghiệm đầu tiên

Ghim quy trình mới và thử 120 lô hiệu chuẩn tại chỗ. Ước lượng chung có đổi không? So sánh số lô ngoài khoảng và độ rộng khoảng.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Ước lượng chung | Khoảng dự đoán | Độ bao phủ kiểm thử | Diễn giải |
|---|---:|---:|---:|---|
| Quy trình mới | 2.05 | 1.65–2.54 | 52.5% | Khoảng gộp không đạt mục tiêu của nhà máy mới |
| Hiệu chuẩn lại tại chỗ | 2.05 | 1.50–2.79 | 92.5% | Hiệu chuẩn tại chỗ đạt mục tiêu trên mẫu này |
| Quy trình tương tự | 2.05 | 1.65–2.54 | 95% | Khoảng gộp đạt mục tiêu trên mẫu này |

Khoảng gộp rộng 0.89 kg CO₂e trên kg và bỏ sót 19 trên 40 lô. Kiểm tra dữ liệu tại chỗ và đơn vị quy trình trước khi dùng giá trị trong hộ chiếu.

## Câu hỏi nghiên cứu và giả định

Nhà máy và lô sản xuất trong ví dụ này đều là giả lập. Kết quả chỉ mô tả ví dụ này.

Mô hình chung có thể cho ước lượng hợp lý nhưng bỏ sót biến thiên ở nhà cung cấp mới. Bài tập mô phỏng này phân biệt huấn luyện liên kết với kiểm tra độ bất định tại chỗ cho hộ chiếu sản phẩm số.

```text
w = Σ nᵢwᵢ / Σ nᵢ    ·    Interval = 2 × exp(w ± q)
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Chênh lệch giữa các nhà máy | 0–30 % | 12 % |
| Độ lệch của nhà máy mới | -40–60 % | 28 % |
| Độ bao phủ mục tiêu | 80–95 % | 90 % |
| Lô hiệu chuẩn tại chỗ | 0–160 | 0 |

Mỗi nhà máy ước lượng trung bình log tỷ số wᵢ so với hệ số giả định 2. Một vòng lấy trung bình dùng trọng số 30, 40, 50 và 60 lô huấn luyện. Các hệ số thực lệch khỏi 2 lần lượt −d, −d/3, d/3 và d, với d là mức chênh giữa nhà máy. Độ lệch nhà máy mới cũng tính từ 2. Nhiễu log mô phỏng của mọi lô có độ lệch chuẩn 0,08.

Xếp lỗi log tuyệt đối trên 40 lô riêng mỗi đối tác hoặc các lô hiệu chuẩn tại chỗ nếu có. Bán kính q là lỗi ở hạng tăng dần ceil((N + 1) × tỷ lệ mục tiêu) trong N lỗi. Độ bao phủ trên 40 lô kiểm thử chỉ có tính mô tả. Chuyển sang nhà máy khác có thể vi phạm tính hoán đổi. Khoảng này chỉ xét một hệ số quy trình, không chứng nhận dấu chân carbon hay hồ sơ gốc.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
