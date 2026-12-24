# Trí tuệ theo nhiệm vụ

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Khi điều kiện thay đổi, khi nào hai bộ kiểm tra tốt hơn phương án dự phòng?

Hai mô hình thị giác có cùng tỷ lệ lỗi trên dây chuyền chuẩn. Hãy dùng cả hai kiểm tra cùng sản phẩm để đo tần suất chỉ một mô hình sai. Trên dây chuyền mới, chọn mô hình bằng đồng xu cân bằng có thể rẻ hơn kiểm tra thủ công không?

[Mở phòng thí nghiệm](https://kimphuctran.github.io/task-relative-intelligence/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Robust expert selection under dependence uncertainty*  
Kim Phuc Tran · **Đang phản biện**

[![Chi phí kỳ vọng cao nhất khi dây chuyền đích thay đổi](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/?lang=vi)

### Bối cảnh nghiên cứu

Nghiên cứu giám sát quá trình và sai số đo từ **2014** tạo cơ sở thống kê cho bài toán. Điểm quyết định là hai người kiểm tra có mắc lỗi trên cùng những sản phẩm hay không.

Phiên bản trước có tên *Task-Relative Intelligence: Dependence Uncertainty, Robust Coverage and Verification Limits*. [Mã nghiên cứu](https://github.com/kimphuctran/robust-expert-selection) so sánh nhiều phương pháp lựa chọn chuyên gia hơn.

## Thí nghiệm đầu tiên

Bắt đầu từ ví dụ ghép cặp. Giữ nguyên tỷ lệ lỗi và bất đồng, giảm số sản phẩm kiểm tra xuống 50. Chính sách đã chọn nằm phía nào của đường kiểm tra thủ công?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Cận dưới bất đồng | Dịch chuyển hòa vốn | Chi phí ghép cặp cao nhất | Diễn giải |
|---|---:|---:|---:|---|
| Lợi ích của ghép cặp | 26.13% | 0.462 | 45.93 | Chỉ dữ liệu ghép cặp chứng minh được lợi ích |
| Dịch chuyển nhỏ | 26.13% | 0.462 | 33.39 | Một mô hình đã vượt kiểm tra thủ công |
| Lỗi trùng nhau | 0.13% | 0.264 | 55.87 | Kiểm tra thủ công có thể ngang hoặc tốt hơn cặp mô hình |

Ở 0.36 nat, chi phí tối đa trên 100 là 45.93 với dữ liệu ghép cặp và 55.90 nếu chỉ dùng tỷ lệ lỗi. Kiểm tra thủ công tốn 50. Kiểm tra ghép cặp giới hạn tần suất cả hai cùng sai.

## Câu hỏi nghiên cứu và giả định

Trí tuệ theo nhiệm vụ đánh giá năng lực của một chính sách theo quyết định cụ thể. Ví dụ này tách riêng tác động của dữ liệu ghép cặp về lỗi chung đến mức dịch chuyển mà một chính sách cố định chịu được.

```text
d = max(0, d̂ − √(ln 20 / (2n)))   ·   ρ* = −ln[d + 2√((p − d/2)(1 − p − d/2))]
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Tỷ lệ lỗi mỗi mô hình | 15–40 % | 18 % |
| Mức bất đồng quan sát được | 0–30 % | 30 % |
| Sản phẩm ghép cặp | 50–3000 | 1000 |
| Ngân sách dịch chuyển | 0–0.6 nats | 0.36 nats |

Mỗi mô hình có tỷ lệ lỗi chuẩn p đã biết. Mỗi lỗi tốn một điểm, kiểm tra thủ công tốn nửa điểm mỗi sản phẩm. Kiểm tra ghép cặp ghi tỷ lệ d̂ sản phẩm mà chỉ một mô hình sai. Cận Hoeffding một phía 95% d giả định n sản phẩm chuẩn độc lập và cỡ mẫu định trước.

Phân phối lỗi đồng thời ở đích có thể lệch khỏi một phân phối chuẩn khả dĩ trong ngân sách Kullback–Leibler đã đặt. Ghép cặp bất lợi nhất dùng mức bất đồng nhỏ nhất cho phép. Tại ρ*, lựa chọn đồng xác suất lần đầu có thể tốn ngang kiểm tra thủ công. Kiểm tra riêng cho phép d = 0. Phép tính mô phỏng này xét một nhiệm vụ.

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

## Các thí nghiệm liên quan trong kho này

- [Hộ chiếu sản phẩm liên kết](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=vi) · Bốn nhà máy có thể dự đoán hệ số phát thải carbon của nhà máy thứ năm không? [Mã nguồn và giả định](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports)  
  Bản thảo liên quan · [*Transferring textile process impact factors between suppliers for use in digital product passports*](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports#related-manuscript)  
  Kim Duc Tran, Xianyi Zeng, Xuemei Ding và Kim Phuc Tran

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
