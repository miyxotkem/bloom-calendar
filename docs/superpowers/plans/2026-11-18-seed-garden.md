# Seed Garden trên trang chính: kế hoạch triển khai

> **Dành cho agent (Antigravity):** làm lần lượt từng Task, đánh dấu `- [ ]` thành `- [x]` khi xong. Không tự thêm tính năng ngoài kế hoạch. Mỗi Task kết thúc bằng một commit. Không thêm thư viện, không thêm bước build.

**Mục tiêu:** Đưa hiệu ứng "Seed Garden" (`demos/seed-garden.html`) vào trang chính `index.html`: người xem bấm/chạm vào bất kỳ chỗ trống nào trên trang để gieo hạt, hạt rơi xuống, mọc thành cây có hoa, đung đưa theo gió, và khu vườn vẫn còn khi quay lại.

**Kiến trúc:** Một `<canvas>` cố định toàn màn hình nằm **giữa nền của các section và nội dung** (xem mục "Mẹo xếp lớp"). Toàn bộ logic nằm trong file mới `js/garden.js`, chuyển từ script của demo sang và sửa cho hợp trang chính. Vị trí cây lưu theo section (không lưu theo pixel tuyệt đối) để khi đổi kích thước cửa sổ cây vẫn nằm đúng section.

**Công nghệ:** HTML, CSS, JavaScript thuần, Canvas 2D, `localStorage`. Script thường (không dùng `type="module"`, vì README cho phép mở `index.html` trực tiếp bằng `file://`, mà module bị chặn ở đó).

**Nguồn gốc ý tưởng:** `demos/seed-garden.html` (bản demo chạy được) và mục "Ý tưởng để web nổi bật hơn" trong `TODO.md`.

## Ràng buộc chung

- Màu: chỉ dùng các biến có sẵn trong `css/style.css` (`--forest #315C45`, `--sage #A3BFA5`, `--mint #DDEBDD`, `--paper #F2EBDD`, `--ink`, `--muted`) và bảng màu cánh hoa/lá đã có trong demo (`PALETTE`, `LEAVES`).
- Font: Playfair Display (tiêu đề, số đếm) và Poppins (chữ thường), đã nạp sẵn.
- Chữ hiển thị trên web viết bằng **tiếng Anh**, giống phần còn lại của trang.
- Khoá `localStorage`: `bloom.garden.v2` (khác demo `bloom.garden` vì định dạng dữ liệu khác).
- Tối đa **320** cây (`MAX = 320`); khi vượt thì xoá cây cũ nhất.
- Tôn trọng `prefers-reduced-motion: reduce`: cây hiện ngay ở trạng thái lớn hết, không đung đưa, không chạy vòng lặp animation liên tục.
- Không làm hỏng các tương tác đang có: mở lịch (`#cal`, `#openBtn`), vòng đời (`.node`), `details` "Start your green journey", nút `#buyBtn`, nút lên đầu trang `#toTop`, menu.
- Mọi đọc/ghi `localStorage` phải bọc trong `try/catch` (trình duyệt ẩn danh có thể ném lỗi).

## Mẹo xếp lớp (quan trọng, đọc trước khi code)

Các section có nền đặc (`.band-mint`, `.band-paper`, nền trắng, footer xanh đậm). Nếu đặt canvas phía sau như demo thì cây bị nền che mất. Nếu đặt canvas phía trên thì cây đè lên chữ.

Cách làm: theo thứ tự vẽ của CSS, nền của phần tử **không có `position`** được vẽ trước các phần tử có `position` và `z-index` dương. Vậy:

- `#garden`: `position: fixed; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none;` (bắt buộc có `width/height: 100%`: canvas là phần tử thay thế, `inset: 0` không kéo giãn nó, thiếu thì trên màn hình dpr > 1 canvas bị phóng to và cây vẽ lệch chỗ bấm)
- `main > section > .wrap`: `position: relative; z-index: 2;`
- Các `section` **không** được có `position`, `z-index`, `transform`, `filter`, `opacity < 1` hay `isolation` (những thứ đó tạo stacking context và làm hỏng mẹo). Hiện tại `.hero` có `overflow: hidden`, cái này không tạo stacking context nên vẫn ổn.

Kết quả: cây mọc trên nền section nhưng nằm dưới chữ, ảnh, thẻ trắng. Header (`z-index: 20`) và nút lên đầu trang (`z-index: 15`) vẫn nằm trên cây.

Cây **chỉ mọc trong `main`**. Hạt rơi vào header hoặc footer thì bỏ, không tạo cây (footer nền xanh đậm, thân cây màu forest sẽ không thấy).

## Các file sẽ chạm vào

| File | Việc |
|---|---|
| `js/garden.js` (mới) | Toàn bộ logic khu vườn |
| `index.html` | Thêm `<canvas id="garden">`, ô đếm cây, câu gợi ý ở hero, câu đếm ở Impact, nạp `js/garden.js`; xoá SVG `.grower` |
| `css/style.css` | Style canvas, xếp lớp `.wrap`, ô đếm cây; xoá style `.grower` |
| `js/main.js` | Xoá phần "Growing plant" (giữ lại phần nút lên đầu trang) |
| `README.md`, `TODO.md` | Cập nhật mô tả |

Cây lớn dần khi cuộn (`.grower`) bị bỏ vì Seed Garden thay thế nó, và nó vốn chỉ hiện trên màn hình ≥ 1260px.

## Review Focus

Những tình huống dễ hỏng nhất, mỗi cái có bước kiểm tra trong Task tương ứng:

1. **Điện thoại: cuộn trang không được gieo hạt.** Chạm để cuộn mà mỗi lần cuộn lại rắc hạt là lỗi. Dùng sự kiện `click` (chỉ bắn khi chạm nhẹ, không bắn khi cuộn) thay cho `pointerdown` như demo. Kiểm tra ở Task 2, bước 5.
2. **Bấm vào nút/link/lịch không được gieo hạt** và không được làm hỏng hành vi của nút đó. Kiểm tra ở Task 2, bước 5.
3. **Đổi kích thước cửa sổ hoặc mở `details`**: cây phải ở yên trong section của nó, không trôi sang section khác hay rơi ra footer. Kiểm tra ở Task 2, bước 6.
4. **`localStorage` bị chặn hoặc chứa dữ liệu hỏng**: trang vẫn chạy, vườn bắt đầu trống, không có lỗi trong console. Kiểm tra ở Task 2, bước 7.
5. **Tab bị ẩn / nhiều cây**: không chạy `requestAnimationFrame` khi tab ẩn; 320 cây vẫn mượt. Kiểm tra ở Task 3, bước 3.

---

### Task 1: Xếp lớp và khung HTML/CSS

**Files:**
- Modify: `index.html` (thêm canvas ngay sau `<body>` + icon sprite; thêm ô đếm; câu gợi ý hero; câu đếm Impact; xoá `<svg class="grower">`; thêm `<script src="js/garden.js"></script>` sau `main.js`)
- Modify: `css/style.css` (thêm style mới; xoá block `/* Growing plant on the page edge */`)
- Modify: `js/main.js:58-70` (xoá biến `stem`, `len`, `parts` và hai dòng cập nhật stem/parts trong `onScroll`; giữ `toTop`)

**Interfaces:**
- Produces (các id mà Task 2 dùng):
  - `<canvas id="garden" aria-hidden="true"></canvas>` là con trực tiếp của `body`, đứng trước `<header>`.
  - Ô đếm, đặt ngay trước nút `#toTop`:
    ```html
    <div class="tally" aria-live="polite">
      <span><b id="gardenCount">0</b> plants in your garden</span>
      <button type="button" id="gardenSow">Sow</button>
      <button type="button" id="gardenClear">Clear</button>
    </div>
    ```
  - Trong `.hero-text`, ngay sau `<p class="slogan">`: `<p class="sow-hint">Click or tap any empty spot on this page to sow seeds.</p>`
  - Trong `#impact`, ngay sau `<p class="big-quote ...">`: `<p class="garden-line reveal">You have planted <b id="gardenCount2">0</b> seeds on this page. One Bloom Calendar plants twelve real ones.</p>`

- [ ] **Bước 1: Thêm HTML** như khối Interfaces ở trên, và xoá nguyên khối `<!-- Growing plant ... -->` + `<svg class="grower">…</svg>`.

- [ ] **Bước 2: Thêm CSS** vào `css/style.css`, thay chỗ block `.grower` vừa xoá:
  - `#garden` như mục "Mẹo xếp lớp".
  - `main > section > .wrap { position: relative; z-index: 2; }`
  - `.tally`: `position: fixed`, góc dưới trái (`left: max(12px, env(safe-area-inset-left, 0px)); bottom: calc(20px + env(safe-area-inset-bottom, 0px));`), `z-index: 15`, nền `rgba(255,255,255,.92)` + `backdrop-filter: blur(8px)`, viền `1px solid var(--line)`, bo tròn `999px`, padding `6px 8px 6px 16px`, `display:flex; align-items:center; gap:10px; font-size:.85rem; font-variant-numeric: tabular-nums`.
  - `.tally b`: Playfair Display, `color: var(--forest)`, `font-size: 1.15rem`.
  - `.tally button`: giống nút `.tally button` của demo (viền `1.5px solid var(--sage)`, nền trong suốt, chữ forest, bo `999px`, padding `6px 12px`, `font: 500 .78rem/1 var(--font-body)`, hover nền `var(--mint)`).
  - `.sow-hint`: `font-size: .9rem; color: var(--forest); font-weight: 500;`
  - `.garden-line`: căn giữa, `color: var(--muted)`, `margin-top: 16px`; `.garden-line b { color: var(--forest); font-variant-numeric: tabular-nums; }`
  - Màn hình hẹp (`max-width: 520px`): `.tally span` chỉ hiện số (ẩn chữ "plants in your garden" bằng cách bọc chữ trong `<span class="tally-label">` và ẩn nó), để ô đếm không đè nút lên đầu trang.

- [ ] **Bước 3: Sửa `js/main.js`** như phần Files. `onScroll` chỉ còn dòng `toTop.classList.toggle(...)`.

- [ ] **Bước 4: Kiểm tra trên trình duyệt** (mở `index.html`, hoặc `npx serve .`):
  - Không có lỗi trong console.
  - Ô đếm hiện ở góc dưới trái, hiện `0`. Bấm Sow/Clear chưa làm gì (đúng, Task 2 mới nối).
  - Cây lớn dần ở mép trái đã biến mất. Nút lên đầu trang vẫn hiện khi cuộn xuống và vẫn hoạt động.
  - Mở lịch, bấm các nút vòng đời, mở "Start your green journey", bấm Buy now: tất cả vẫn chạy như cũ.
  - Ở độ rộng 375px: ô đếm không đè lên nút lên đầu trang, không có thanh cuộn ngang.

- [ ] **Bước 5: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "Prepare main page layers and tally for Seed Garden"
```

---

### Task 2: `js/garden.js`: gieo, mọc, lưu

**Files:**
- Create: `js/garden.js`

**Interfaces:**
- Consumes: các id từ Task 1 (`garden`, `gardenCount`, `gardenCount2`, `gardenSow`, `gardenClear`).
- Produces: không có API cho file khác. Toàn bộ code bọc trong một IIFE `(() => { ... })();` để không rò biến toàn cục (tránh trùng tên với `main.js`, ví dụ `stage`, `cal`).

**Cách làm:** chép script trong `demos/seed-garden.html` (từ `const cv = ...` tới `load(); count(); resize();`) sang làm khung, rồi sửa đúng những điểm dưới đây. Giữ nguyên `makePlant`, `drawPlant`, vật lý của hạt, `easeOut`, logic dừng vòng lặp `tick`.

- [ ] **Bước 1: Bỏ những phần chỉ dành cho demo**
  - Bỏ IIFE vẽ texture giấy lên `body` (trang chính đã có nền riêng).
  - Bỏ việc gieo hạt theo vệt chuột (`pointermove` + `trail`): trên trang có nhiều chữ, rắc hạt khi chỉ di chuột qua sẽ gây khó chịu khi đọc.

- [ ] **Bước 2: Lưu vị trí cây theo section**

  Dữ liệu một cây đổi từ `{ fx, y, ... }` thành `{ fx, s, fy, ... }`:
  - `fx`: vị trí ngang, tỉ lệ 0–1 của chiều rộng trang (giữ như demo).
  - `s`: chỉ số section trong `document.querySelectorAll('main > section')`.
  - `fy`: vị trí dọc trong section đó, tỉ lệ 0–1 của chiều cao section.

  Thêm:
  - `let bands = []` chứa `{ top, height }` của từng section, tính theo toạ độ trang (`el.getBoundingClientRect().top + scrollY`). Tính lại trong `resize()` và trong một `ResizeObserver` gắn vào `document.body` (bắt cả trường hợp mở `details` làm trang dài ra, ảnh/font nạp xong).
  - `function anchorAt(pageY)` trả về `{ s, fy }` của section chứa `pageY`, hoặc `null` nếu `pageY` nằm ngoài mọi section (header, footer).
  - `function pageYOf(p)` trả về `bands[p.s].top + p.fy * bands[p.s].height`; nếu `bands[p.s]` không tồn tại thì trả về `null` và `drawPlant` bỏ qua cây đó.

  Trong `tick`, khi hạt chạm đất: gọi `anchorAt(s.land)`; nếu `null` thì bỏ hạt, không tạo cây; nếu có thì `plants.push(makePlant(s.x / docW, a.s, a.fy, now))`. Đổi chữ ký `makePlant(fx, s, fy, born)` cho khớp. Trong `drawPlant`, thay `p.y` bằng `pageYOf(p)`.

- [ ] **Bước 3: Gieo bằng `click`, không gieo khi bấm vào thứ tương tác được**

  ```js
  const SKIP = 'a, button, summary, details, input, select, textarea, label, [role="button"], .cal, .node, .tally';
  addEventListener('click', e => {
    if (e.target.closest(SKIP)) return;
    if (getSelection().toString()) return; // người xem đang bôi đen chữ, không phải gieo hạt
    sow(e.clientX, e.clientY, 5 + (Math.random() * 3 | 0));
  });
  ```

- [ ] **Bước 4: Nối các nút và bộ đếm**
  - `count()` cập nhật `gardenCount` và `gardenCount2`.
  - `#gardenSow`: gieo một nắm hạt (5–7 hạt) ở vị trí ngẫu nhiên, ngang `20%–80%` chiều rộng, dọc `30%–70%` chiều cao màn hình đang nhìn. Đây là cách duy nhất để người dùng bàn phím cũng gieo được hạt.
  - `#gardenClear`: xoá hết cây và hạt, lưu, cập nhật bộ đếm (giống demo).
  - `load()` đọc khoá `bloom.garden.v2`. Chỉ giữ phần tử có `fx`, `s`, `fy` là số; bỏ phần tử sai định dạng.

- [ ] **Bước 5: Kiểm tra tương tác** (Review Focus 1, 2)
  - Bấm vào chỗ trống ở hero, About, Impact: hạt bắn lên, rơi xuống, mọc thành cây có hoa, bộ đếm tăng. Cây nằm **dưới** chữ và thẻ trắng, **trên** nền mint/paper.
  - Bấm vào lịch, nút vòng đời, "Start your green journey", menu, Buy now, Sow, Clear: **không** có hạt, và nút vẫn làm đúng việc của nó.
  - Bôi đen một đoạn chữ: không có hạt.
  - Bấm vào footer: hạt có thể bay lên nhưng không có cây mọc trong footer.
  - Giả lập điện thoại (DevTools, 375px, chế độ touch): vuốt để cuộn **không** tạo hạt; chạm nhẹ vào chỗ trống thì tạo hạt.
  - Dùng Tab tới nút Sow, nhấn Enter: hạt được gieo.

- [ ] **Bước 6: Kiểm tra vị trí khi đổi kích thước** (Review Focus 3)
  - Gieo vài cây ở section Impact, kéo cửa sổ từ 1400px xuống 375px rồi lên lại: cây vẫn nằm trong section Impact.
  - Gieo cây ở section How to Plant rồi mở "Start your green journey": cây không bị đẩy ra ngoài section.

- [ ] **Bước 7: Kiểm tra lưu trữ** (Review Focus 4)
  - Gieo vài cây, tải lại trang: cây còn nguyên, bộ đếm đúng, cây hiện ra ở dạng đã lớn hết (không mọc lại từ đầu).
  - Trong console chạy `localStorage.setItem('bloom.garden.v2', '{hỏng')` rồi tải lại: không lỗi, vườn trống.
  - Mở trong cửa sổ ẩn danh: chạy bình thường.

- [ ] **Bước 8: Commit**

```bash
git add js/garden.js
git commit -m "Add Seed Garden to the main page"
```

---

### Task 3: Giảm chuyển động, hiệu năng, tài liệu

**Files:**
- Modify: `js/garden.js` (nếu bước kiểm tra phát hiện lỗi)
- Modify: `README.md` (mục Structure), `TODO.md`

- [ ] **Bước 1: Kiểm tra `prefers-reduced-motion`** (DevTools > Rendering > Emulate CSS media feature `prefers-reduced-motion: reduce`, tải lại):
  - Bấm gieo: cây hiện ngay ở dạng lớn hết, không đung đưa.
  - Sau khi hạt chạm đất, vòng lặp dừng (tab Performance không thấy frame liên tục).

- [ ] **Bước 2: Kiểm tra tab ẩn**: chuyển sang tab khác rồi quay lại: vòng lặp dừng khi ẩn và chạy lại khi quay về (demo đã có `visibilitychange`, chỉ cần xác nhận còn hoạt động).

- [ ] **Bước 3: Kiểm tra tải nặng** (Review Focus 5): trong console bấm Sow khoảng 60 lần (`for (let i=0;i<60;i++) document.getElementById('gardenSow').click()`), đợi cây mọc xong rồi cuộn cả trang: bộ đếm dừng ở `320`, cuộn vẫn mượt, không lỗi.

- [ ] **Bước 4: Cập nhật tài liệu**
  - `README.md`, mục Structure: thêm dòng `js/garden.js     Seed Garden: click anywhere to sow seeds that grow and stay`, và sửa dòng `js/main.js` bỏ chữ "growing plant".
  - `TODO.md`, mục 5: dòng "Cây lớn dần khi cuộn" đánh dấu `[x]` và thêm ghi chú "đã thay bằng Seed Garden". Mục 7 > Animation: thêm dòng `- [x] **Seed Garden** trên trang chính: bấm để gieo hạt, cây được lưu lại.`

- [ ] **Bước 5: Commit**

```bash
git add js/garden.js README.md TODO.md
git commit -m "Document Seed Garden and check motion and performance"
```

---

## Ngoài phạm vi (không làm)

- Gieo theo vệt chuột, con trỏ hình hạt giống, âm thanh.
- Đồng bộ khu vườn giữa các thiết bị hay giữa nhiều người xem (cần backend).
- Loại cây theo từng tháng: chờ chốt loại hạt trong `TODO.md` mục 1.
- Sửa trang `demos/`.
