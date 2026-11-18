# Bloom Calendar: việc cần làm

Danh sách những thứ còn thiếu hoặc nên cải tiến trên website. Làm xong mục nào thì đánh dấu `[x]`.

## 1. Thông tin sản phẩm cần xác nhận

Các mục dưới đây đang là số liệu tạm. Trên web, mục nào có nhãn **"to confirm"** là đang dùng số tạm.

- [ ] **Kích thước giấy:** đang ghi tạm `A5 · 14.8 × 21 cm`.
- [ ] **Số trang:** đang ghi tạm `13 trang (1 bìa + 12 tháng)`.
- [ ] **Loại hạt giống:** đang ghi tạm `Basil, microgreens, marigold`.
- [ ] **Loại hạt theo từng tháng:** mỗi trang lịch trong hiệu ứng mở lịch đang ghi một loại hạt (tháng 1 húng quế, tháng 2 cải mầm, tháng 3 cúc vạn thọ). Cần chốt tháng nào đi với hạt gì, hay mọi trang dùng chung một loại.
- [ ] **Năm của lịch:** đang để 2027.
- [ ] **Giá:** mới có gói Basic Calendar 89,000 VND. Có thêm gói khác không (Premium, combo, bán sỉ)?
- [ ] **Mực in:** đang ghi chung chung là "eco-friendly ink". Nên nêu rõ loại mực (ví dụ mực gốc đậu nành) để lời giới thiệu có cơ sở.
- [ ] **Bao bì:** xác nhận hộp thật sự không dùng nhựa trước khi ghi "plastic-free".
- [ ] **Hướng dẫn bảo quản:** đang là câu chung, cần kiểm tra lại theo loại hạt thật.
- [ ] **Hướng dẫn gieo chi tiết:** ngâm 1–2 giờ, phủ đất 0.5 cm, nảy mầm sau 5–10 ngày đều là số mẫu. Cần đối chiếu với từng loại hạt.

## 2. Thông tin liên hệ cần thay

- [ ] **Email:** `khongcoemail@gmail.com` là placeholder.
- [ ] **Số điện thoại:** `123456789` là placeholder.
- [ ] **Địa chỉ:** đang ghi `593 Binh Duong Boulevard`. Cần thêm phường, thành phố, hoặc ghi rõ đây là địa chỉ trường hay địa chỉ cửa hàng.
- [ ] **Mạng xã hội:** các nút Facebook, Instagram, TikTok chưa trỏ tới trang thật.
- [ ] **Tên thương hiệu:** thống nhất viết **BLOOM CALENDAR** ở mọi nơi (tài liệu gốc có chỗ ghi "CALENDER", "CALEBDER").

## 3. Hình ảnh

Hiện mọi hình đều là minh hoạ vẽ bằng SVG. Cần chụp hoặc thiết kế ảnh thật cho:

- [ ] Hero: cuốn lịch đặt trên bàn gỗ, có lá cây và hoa xung quanh.
- [ ] About: cuốn lịch hoàn chỉnh.
- [ ] About: cận cảnh bề mặt giấy có hạt.
- [ ] About: một trang lịch sau khi dùng.
- [ ] Product: cuốn lịch cùng hộp đựng.
- [ ] How to Plant: ảnh cho từng bước Tear, Soak, Plant, Grow.
- [ ] Life Cycle: ảnh cho từng giai đoạn Recycle, Create, Plant, Grow (tuỳ chọn, hiện đang dùng icon).
- [ ] Logo thật (hiện đang dùng icon mầm cây).
- [ ] Nén ảnh sang WebP và viết mô tả `alt` cho từng ảnh.

## 4. Chức năng còn thiếu

- [ ] **Nút Buy now:** chưa dẫn đi đâu, hiện chỉ báo "Draft". Cần chọn nơi nhận đơn: Shopee, Google Form, Zalo, hoặc form đặt hàng riêng.
- [ ] **Start your green journey:** hiện chỉ mở rộng một đoạn hướng dẫn ngắn. Có thể làm thành trang hướng dẫn chi tiết riêng như tài liệu gợi ý.
- [ ] **Form liên hệ:** hiện chỉ hiển thị email và số điện thoại.
- [ ] **Favicon** (icon trên tab trình duyệt).
- [ ] **Ảnh xem trước khi chia sẻ link** (Open Graph) lên Facebook, Zalo, Messenger.

## 5. Giao diện và trải nghiệm

- [ ] **Menu trên điện thoại:** hiện các mục nằm thành một hàng phải cuộn ngang. Nên đổi thành nút menu (hamburger).
- [ ] **Hero trên laptop màn hình thấp:** hình nằm trên cùng nên tiêu đề có thể bị đẩy xuống gần mép dưới. Cân nhắc thu nhỏ hình.
- [ ] **Hiệu ứng mở lịch:** hiện chỉ lật 3 trang. Có thể thêm trang hoặc thêm âm thanh lật giấy.
- [x] **Cây lớn dần khi cuộn:** chỉ hiện trên màn hình rộng từ 1260px trở lên. Cần tìm vị trí khác để màn hình nhỏ cũng thấy (đã thay bằng Seed Garden).
- [ ] **Độ tương phản:** kiểm tra lại chữ trên nút màu xanh sage cho người khó nhìn.
- [ ] **Thử trên thiết bị thật:** chưa ai mở thử trên điện thoại, Safari (iPhone) và các trình duyệt khác.

## 6. Đưa website lên mạng

- [ ] **Chọn nơi deploy:** repo đang private nên GitHub Pages cần gói trả phí. Các lựa chọn miễn phí: chuyển repo sang public, hoặc deploy lên Vercel hay Netlify.
- [ ] **Tên miền riêng** (tuỳ chọn), ví dụ `bloomcalendar.vn`.
- [ ] **SEO:** viết lại tiêu đề và mô tả trang cho Google.
- [ ] **Đo lượt truy cập:** Google Analytics hoặc Vercel Analytics.
- [ ] **Chấm điểm bằng Lighthouse** (tốc độ, khả năng truy cập) và sửa các lỗi được báo.

## 7. Ý tưởng để web nổi bật hơn

Chỉ nên chọn 2–3 hiệu ứng làm thật kỹ, tránh làm hết khiến web chậm và rối. Mục có ⭐ là nên làm trước.

### Animation

- [x] **Seed Garden** trên trang chính: bấm để gieo hạt, cây được lưu lại.
- [ ] ⭐ **Từ trang lịch thành cây khi cuộn** (2–3 ngày): cuộn xuống thì các trang lịch lần lượt bị xé ra, rơi xuống đất, mầm mọc lên thành cây. Dùng làm màn mở đầu của trang.
- [ ] **Tự tay gieo một trang** (1–2 ngày): người xem kéo trang giấy vào chậu, bấm tưới nước, cây lớn nhanh, cuối cùng hiện "You just planted a basil seed".
- [ ] **Lịch hiện ngày hôm nay** (0,5 ngày): cuốn lịch ở hero hiện ngày thật và loại hạt của tháng này, bấm để "xé" trang hôm nay.
- [ ] **12 tháng đổi mùa** (1–2 ngày): khi cuộn, màu nền và một cái cây phía sau đổi dần từ xuân sang đông.
- [ ] **Vòng đời tự chạy** (0,5 ngày): một mảnh giấy nhỏ tự chạy vòng quanh 4 giai đoạn ở section Life Cycle.

### Thiết kế

- [ ] ⭐ **Mép giấy xé giữa các section** thay cho đường cắt thẳng.
- [ ] **Hình minh hoạ thực vật vẽ tay** thay icon phẳng, thêm font viết tay cho vài chữ nhấn.
- [ ] **Scan giấy hạt thật** làm texture nền.
- [ ] **Tiếng lật giấy** khi mở lịch (chỉ phát khi người xem bấm).

### Nội dung

- [ ] ⭐ **"Hạt giống tháng sinh của bạn"**: chọn tháng sinh để thấy loại cây của tháng đó, ý nghĩa của nó, và một tấm thẻ để chụp đăng story.
- [ ] **Máy tính tác động**: kéo thanh chọn số cuốn để thấy "= X tờ giấy được tái chế, Y cây được gieo". Cần số liệu thật.
- [ ] **Video time-lapse giấy nảy mầm thật**: quay 7–10 ngày bằng điện thoại.
- [ ] **Chiến dịch quà Tết 2027**: banner "Quà Tết xanh", lịch là món quà hợp dịp này.
- [ ] **Câu chuyện nhóm**: "Chúng mình là sinh viên…" để web gần gũi, đáng tin hơn.
- [ ] **Thư viện ảnh khách hàng** với hashtag #BloomCalendar (khi đã có người mua).
- [ ] **Mục cảm nhận khách hàng** (khi đã có khách thật).
- [ ] **Mục FAQ**: "Hạt có nảy mầm thật không?", "Giữ lịch được bao lâu?", ...
- [ ] **Bộ đếm số cây đã được gieo** từ lịch.
- [ ] **Nút chuyển ngôn ngữ EN / VI.**
