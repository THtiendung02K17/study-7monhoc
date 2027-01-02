/* Ngân hàng câu hỏi Vật lý 11 - Đã đóng gói theo chuẩn window.VATLY_CHAPTERS + SUBJECT_CONTENT */
window.VATLY_CHAPTERS = window.VATLY_CHAPTERS || [];
window.SUBJECT_CONTENT = window.SUBJECT_CONTENT || {};

(function () {
  const LETTERS = ['A', 'B', 'C', 'D'];
  const toMcq = (prefix, topic, arr) => arr.map(([code, q, opts, ansKey, explain, trap], idx) => ({
    id: `${prefix}-${idx}`,
    topic,
    q: `(${code}) ${q}`,
    options: opts,
    answer: Math.max(0, LETTERS.indexOf(ansKey)),
    explain: `${explain}${trap ? ' • Bẫy: ' + trap : ''}`
  }));

  const toTf = (prefix, topic, stem, rows, explain) => ({
    id: prefix,
    topic,
    stem,
    items: rows.map(([label, text, answer]) => ({ label, text, answer })),
    explain
  });

  const toEssay = (prefix, topic, q, answerHtml, maxScore = 2) => ({
    id: prefix,
    topic,
    maxScore,
    q,
    answerHtml
  });

  const b1Nb = [
    ['I.1', 'Chu kì dao động là', ['A. thời gian chuyển động của vật.', 'B. thời gian vật thực hiện một dao động toàn phần.', 'C. số dao động toàn phần mà vật thực hiện được.', 'D. số dao động toàn phần mà vật thực hiện trong một giây.'], 'B', 'T = Δt / N; f = N / Δt.', 'D là tần số f.'],
    ['I.2', 'Theo định nghĩa. Dao động điều hòa là', ['A. chuyển động lặp lại sau những khoảng thời gian bằng nhau.', 'B. chuyển động dưới tác dụng lực không đổi.', 'C. hình chiếu chuyển động tròn đều lên một đường thẳng.', 'D. chuyển động có phương trình mô tả bởi hình sin hoặc cosin theo thời gian.'], 'D', 'x = Acos(ωt + φ).', 'C là mô tả hình học.'],
    ['I.3', 'Đồ thị li độ theo thời gian của dao động điều hòa là một', ['A. đoạn thẳng', 'B. đường thẳng', 'C. đường hình sin', 'D. đường tròn.'], 'C', 'Hàm cos/sin cho đồ thị hình sin.', ''],
    ['I.4', 'Dao động tự do là dao động mà chu kì:', ['A. không phụ thuộc đặc tính hệ.', 'B. chỉ phụ thuộc đặc tính của hệ, không phụ thuộc yếu tố bên ngoài.', 'C. chỉ phụ thuộc đặc tính hệ.', 'D. không phụ thuộc yếu tố bên ngoài.'], 'B', 'Chu kì riêng chỉ phụ thuộc hệ (m, k hoặc l, g).', ''],
    ['I.5', 'Dao động là chuyển động có', ['A. giới hạn trong không gian lặp đi lặp lại nhiều lần quanh VTCB.', 'B. trạng thái lặp lại sau khoảng thời gian bằng nhau.', 'C. lặp đi lặp lại có giới hạn.', 'D. qua lại hai bên VTCB không giới hạn.'], 'A', 'Có giới hạn quanh VTCB.', ''],
    ['I.6', 'Chu kì T thì tần số f là [Lưu ý gốc: A ghi 1T bị lỗi gõ]', ['A. 1T (lỗi gốc: 1/T)', 'B. 2T', 'C. T/2', 'D. 2πT'], 'A', 'f = 1/T.', 'Bẫy lỗi in ấn bản gốc.'],
    ['I.7', 'Chu kì T thì tần số góc ω là', ['A. 2πT', 'B. πT', 'C. 2π/T', 'D. T/π'], 'C', 'ω = 2π/T.', ''],
    ['I.8', 'Tần số f thì tần số góc ω là', ['A. 2π/f', 'B. 2πf', 'C. f/2π', 'D. 1/f'], 'B', 'ω = 2πf.', ''],
    ['I.9', 'Độ lệch pha 2 dao động cùng chu kì', ['A. 2π/T', 'B. 2πf', 'C. 2πΔt/T', 'D. 2πT/Δt'], 'C', 'Δφ = ωΔt = 2πΔt/T.', ''],
    ['I.10', 'Pha dao động ở thời điểm t là', ['A. 2π(ωt + φ0)', 'B. ωt + φ0', 'C. ω + φ0t', 'D. ω + φ0/t'], 'B', 'φ = ωt + φ0.', ''],
    ['I.11', 'x = 2cos(5πt + π/3) cm => A, ω', ['A. 2 cm; π/3', 'B. 2 cm; 5', 'C. -2 cm; 5π', 'D. 2 cm; 5π rad/s'], 'D', 'A = 2 cm, ω = 5π rad/s.', ''],
    ['I.12', 'x = 4cos(2πt + π/2) => ω', ['A. 2π', 'B. π/2', 'C. π', 'D. 4'], 'A', 'ω = 2π rad/s.', ''],
    ['I.13', 'Vận tốc cực đại là', ['A. v_max = ωA', 'B. A/ω', 'C. ω²A', 'D. ωA²'], 'A', 'v_max = ωA.', ''],
    ['I.14', 'Vận tốc tức thời luôn', ['A. sớm pha π/2 so với li độ.', 'B. cùng pha li độ.', 'C. lệch pha π/2.', 'D. ngược pha li độ.'], 'A', 'v sớm pha π/2 so với x.', ''],
    ['I.15', 'Biểu thức li độ theo t', ['A. x = Acos(ωt + φ)', 'B. ωcos(tφ + A)', 'C. tcos(φA + ω)', 'D. φcos(Aω + t)'], 'A', 'Chuẩn x = Acos(ωt + φ).', ''],
    ['I.16', 'Thế năng tại thời điểm t (x = Acosωt)', ['A. mA²ω²cos²ωt', 'B. mA²ω²sin²ωt', 'C. 1/2 mω²A²cos²ωt', 'D. 2mω²A²sin²ωt'], 'C', 'Wt = 1/2 kx².', ''],
    ['I.17', 'Biểu thức vận tốc', ['A. ωAcos(ωt + φ)', 'B. -ωAsin(ωt + φ)', 'C. -Asin(ωt + φ)', 'D. ωAsin(ωt + φ)'], 'B', "v = x'(t) = -ωAsin(ωt + φ).", ''],
    ['I.18', 'Động năng tại thời điểm t', ['A. mA²ω²cos²ωt', 'B. 1/2 mω²A²sin²ωt', 'C. mω²A²sin²ωt', 'D. 2mω²A²sin²ωt'], 'B', 'Wđ = 1/2 mv².', ''],
    ['I.19', 'Dao động tắt dần', ['A. luôn có hại', 'B. biên độ không đổi', 'C. biên độ giảm dần theo thời gian', 'D. luôn có lợi'], 'C', 'Cơ năng giảm dần.', ''],
    ['I.20', 'Hệ thức a và x', ['A. a = -ω²x', 'B. ω²x', 'C. -ωx', 'D. ωx²'], 'A', 'a luôn ngược dấu x.', ''],
    ['I.21', 'Ba đại lượng không đổi theo thời gian', ['A. v, F, W', 'B. A, f, a', 'C. A, f, W', 'D. a, T, F'], 'C', 'A, f (hoặc T), W không đổi.', ''],
    ['I.22', 'Chu kì biến đổi của động năng', ['A. hàm cosin', 'B. T', 'C. không đổi', 'D. T/2'], 'D', 'Wđ, Wt tuần hoàn với T/2.', ''],
    ['I.23', 'Cộng hưởng xảy ra ở dao động', ['A. cưỡng bức', 'B. điều hòa', 'C. tắt dần', 'D. riêng'], 'A', 'f_cb = f_0.', ''],
    ['I.24', 'Dao động duy trì', ['A. mất lực cản', 'B. ngoại lực điều hòa', 'C. bù đúng phần mất mát mỗi chu kì', 'D. kích thích lại sau tắt hẳn'], 'C', 'Giữ biên độ ổn định.', ''],
    ['I.25', 'Khi cộng hưởng vật dao động với tần số', ['A. bằng tần số riêng', 'B. nhỏ hơn', 'C. lớn hơn', 'D. không ngoại lực'], 'A', 'f = f0.', '']
  ];

  const b1Th = [
    ['II.1', 'Độ dài quỹ đạo', ['A. A', 'B. 2A', 'C. 4A', 'D. A/2'], 'B', 'L = 2A.', ''],
    ['II.2', 'T = 0,5π s, A = 2 cm => v_max', ['A. 3', 'B. 4', 'C. 8 cm/s', 'D. 0,5'], 'C', 'ω = 4 => v_max = 8 cm/s.', ''],
    ['II.3', 'Gia tốc (ω = 2 rad/s)', ['A. 4x', 'B. 4x²', 'C. -4x²', 'D. -4x'], 'D', 'a = -4x.', ''],
    ['II.4', 'x = 2cos(4πt + π/3) cm, t = 1s => x', ['A. 1 cm', 'B. -2 cm', 'C. 2 cm', 'D. -0,5 cm'], 'A', 'x = 1 cm.', ''],
    ['II.5', 'Từ VTCB ra biên là chuyển động', ['A. nhanh dần đều', 'B. chậm dần đều', 'C. nhanh dần', 'D. chậm dần'], 'D', '|v| giảm dần.', ''],
    ['II.6', 'x = 2cos(4πt) cm, t = 0,25 s', ['A. -1; 4π', 'B. -2 cm; 0 cm/s', 'C. 1; 4π', 'D. 2; 0'], 'B', 'cos(π) = -1.', ''],
    ['II.7', 'A = 4 cm, T = 0,5s, t=0 qua VTCB chiều dương', ['A. 4cos(4πt - π/2)', 'B. 4cos(4πt + π/2)', 'C. 4cos(2πt - π/2)', 'D. 4cos(4πt)'], 'A', 'φ = -π/2.', ''],
    ['II.8', 'Trạng thái t = 0 (đối chiếu hình gốc)', ['A. A/2 chiều âm', 'B. A/2 chiều dương', 'C. Biên dương', 'D. VTCB'], 'B', 'Kiểm tra dấu v.', ''],
    ['II.9', 'T tăng 2 lần => W', ['A. tăng 2', 'B. giảm 4 lần', 'C. tăng 4', 'D. giảm 8'], 'B', 'W ~ 1/T².', ''],
    ['II.10', 'A = 5 cm => S trong 1T', ['A. 20 m', 'B. 20 cm', 'C. 5 cm', 'D. 10 cm'], 'B', 'S = 4A = 20 cm.', ''],
    ['II.11', 'ω = 2π, x = 5, v = 10√3π => A', ['A. 10 cm', 'B. 20 cm', 'C. 15 cm', 'D. 25 cm'], 'A', 'A = 10 cm.', ''],
    ['II.12', 'Tại VTCB', ['A. |v| max, a = 0', 'B. cả hai max', 'C. v = 0, a max', 'D. cả hai = 0'], 'A', 'a = 0 tại x = 0.', ''],
    ['II.13', 'A = 4 cm, ω = 2π => v_max', ['A. 2/π', 'B. 8π cm/s', 'C. 16π²', 'D. 8π²'], 'B', 'v_max = 8π cm/s.', ''],
    ['II.14', 'A = 10 cm, ω = π, π² = 10 => a_max', ['A. 10π', 'B. 20', 'C. 100 cm/s', 'D. 1 m/s²'], 'D', '1 m/s².', ''],
    ['II.15', 'Biên đến A/2 ngắn nhất', ['A. T/6', 'B. T/4', 'C. T/8', 'D. T/12'], 'A', 'T/6.', ''],
    ['II.16', 'm = 0,2 kg, A = 8 cm, ω = 10π => W', ['A. 0,64 J', 'B. 3,2 J', 'C. 8 J', 'D. 1,28 J'], 'A', '0,64 J.', ''],
    ['II.17', 'Wđ = 3Wt => |x|', ['A. A/√2', 'B. A√3/2', 'C. A/2', 'D. A/3'], 'C', 'A/2.', ''],
    ['II.18', 'm = 0,2 kg, x = 4cos(5πt + π/3) cm, t = 2s => Wt', ['A. 0,1 J', 'B. 0,01 J', 'C. 0,2 J', 'D. 2,5 J'], 'B', '≈ 0,01 J.', ''],
    ['II.19', 'm = 0,1 kg, x = 8cos(10t) => Wđ_max', ['A. 32 mJ', 'B. 16 mJ', 'C. 64 mJ', 'D. 28 mJ'], 'A', '32 mJ.', ''],
    ['II.20', 'f0 = 4 Hz, ngoại lực 8 rad/s', ['A. Cưỡng bức theo tần số ngoại lực', 'B. Cộng hưởng', 'C. Ngừng', 'D. Tắt nhanh'], 'A', 'f_cb = f_ngoại lực.', '']
  ];

  const b2Mcq = [
    ['B.1', 'Hệ thức đúng của sóng cơ là', ['A. v = λf', 'B. v = f/λ', 'C. v = λ/f', 'D. v = 2πfλ'], 'A', 'v = λf = λ/T.', ''],
    ['B.2', 'Phát biểu SAI khi nói về quá trình truyền sóng?', ['A. Truyền dao động', 'B. Truyền năng lượng', 'C. Truyền pha', 'D. Truyền các phần tử vật chất'], 'D', 'Sóng không truyền vật chất.', ''],
    ['B.3', 'Phát biểu KHÔNG đúng về sóng cơ?', ['A. T = T_nguồn', 'B. f = f_nguồn', 'C. Tốc độ sóng = tốc độ dao động phần tử', 'D. λ = vT'], 'C', "v_sóng khác u'(t).", ''],
    ['B.4', 'Tốc độ truyền sóng phụ thuộc vào', ['A. năng lượng', 'B. tần số', 'C. môi trường truyền sóng', 'D. bước sóng'], 'C', 'Bản chất môi trường.', ''],
    ['B.5', 'Biểu thức chu kì sóng là', ['A. v/λ', 'B. vλ', 'C. λ/v', 'D. 2πv/λ'], 'C', 'T = λ/v.', ''],
    ['B.6', 'Phát biểu SAI:', ['A. λ là khoảng cùng pha gần nhất', 'B. (2k+1)λ/2 ngược pha', 'C. λ = vT', 'D. k(λ/2) luôn cùng pha'], 'D', 'k lẻ lần λ/2 ngược pha.', ''],
    ['B.7', 'Phương trình sóng có dạng', ['A. x = Acos(ωt+φ)', 'B. u = Acosω(t - x/v)', 'C. u = Acos2π(t/T - x/λ)', 'D. u = Acosω(t/T + φ)'], 'C', '2π(t/T - x/λ).', ''],
    ['B.8', 'f = 120 Hz, v = 60 m/s. Bước sóng λ:', ['A. 1,0 m', 'B. 2,0 m', 'C. 0,5 m', 'D. 0,25 m'], 'C', 'λ = 0,5 m.', ''],
    ['B.9', 'v không đổi, f tăng 2 lần thì λ', ['A. tăng 2', 'B. tăng 1,5', 'C. không đổi', 'D. giảm 2'], 'D', 'λ tỉ lệ nghịch với f.', ''],
    ['B.10', 'T = 2 s, v = 1 m/s. Ngược pha gần nhất:', ['A. 0,5 m', 'B. 1,0 m', 'C. 2,0 m', 'D. 2,5 m'], 'B', 'λ/2 = 1 m.', ''],
    ['B.11', 'Phát biểu SAI về sóng ngắn?', ['A. Phản xạ tầng điện li', 'B. Không truyền được trong chân không', 'C. Phản xạ mặt đất', 'D. Mang năng lượng'], 'B', 'Sóng điện từ truyền được trong chân không.', ''],
    ['B.12', 'Ánh sáng λ = 0,75 μm ứng với màu', ['A. Lục', 'B. Đỏ', 'C. Tím', 'D. Chàm'], 'B', 'Vùng đỏ.', ''],
    ['B.13', 'Sóng điện từ 10^18 Hz là', ['A. tia X', 'B. hồng ngoại', 'C. viba', 'D. nhìn thấy'], 'A', 'Tia X.', ''],
    ['B.14', 'Hai nguồn cùng pha, cực đại giao thoa:', ['A. (k+0,5)λ', 'B. (2k+1)λ/2', 'C. kλ', 'D. (2k+1)λ/4'], 'C', 'd2 - d1 = kλ.', ''],
    ['B.15', 'Giao thoa ánh sáng chứng tỏ ánh sáng', ['A. sóng siêu âm', 'B. có tính chất sóng', 'C. sóng dọc', 'D. hạt'], 'B', 'Bằng chứng tính sóng.', ''],
    ['H.1', 'u = 2cos(20πt - 2πx) cm => f', ['A. 15 Hz', 'B. 10 Hz', 'C. 5 Hz', 'D. 20 Hz'], 'B', 'f = 10 Hz.', ''],
    ['H.2', 'u = 2cos(40πt - 2πx) mm => A', ['A. 2 mm', 'B. 4 mm', 'C. π mm', 'D. 40 mm'], 'A', 'A = 2 mm.', ''],
    ['H.3', 'Đồ thị Hình 8.1: A và λ', ['A. 5 cm; 50 cm', 'B. 6 cm; 50 cm', 'C. 5 cm; 30 cm', 'D. 6 cm; 30 cm'], 'A', 'A = 5 cm, λ = 50 cm.', ''],
    ['H.4', 'Ngược pha gần nhất 0,4 m => λ', ['A. 0,4 m', 'B. 0,8 m', 'C. 0,4 cm', 'D. 0,8 cm'], 'B', 'λ = 0,8 m.', ''],
    ['H.5', 'u = 6cos(100πt - 4πx) cm. Cùng pha & ngược pha gần nhất:', ['A. 1,00 & 0,50 cm', 'B. 0,50 & 0,25 cm', 'C. 0,25 & 0,50 cm', 'D. 100 & 4 cm'], 'B', 'λ = 0,5 cm.', ''],
    ['H.6', 'v = 120 m/s, ngược pha gần nhất 1,2 m => f', ['A. 220 Hz', 'B. 150 Hz', 'C. 100 Hz', 'D. 50 Hz'], 'D', 'f = 50 Hz.', ''],
    ['H.7', 'u = Acos(4πt - 0,02πx) cm => v', ['A. 100 cm/s', 'B. 150 cm/s', 'C. 200 cm/s', 'D. 50 cm/s'], 'C', 'v = 200 cm/s.', ''],
    ['H.8', 'Bước sóng tia hồng ngoại:', ['A. 7·10^-2 m', 'B. 7·10^-6 m', 'C. 7·10^-7 m', 'D. 7·10^-12 m'], 'B', '7·10^-6 m.', ''],
    ['H.9', 'f = 100 Hz, 2 cực tiểu liên tiếp cách 4 mm => v', ['A. 0,2 m/s', 'B. 0,4 m/s', 'C. 0,6 m/s', 'D. 0,8 m/s'], 'D', 'v = 0,8 m/s.', ''],
    ['H.10', 'S1S2 = 9,6 cm, f = 100 Hz, v = 1,2 m/s. Số cực đại:', ['A. 17', 'B. 14', 'C. 15', 'D. 8'], 'C', '15 cực đại.', ''],
    ['H.11', 'Y-âng: a giảm 2, D tăng 2 => i', ['A. giảm 4', 'B. không đổi', 'C. tăng 2', 'D. tăng 4'], 'D', 'i tăng 4 lần.', ''],
    ['H.12', 'Khoảng cách vân sáng bậc 3 đến bậc 7 cùng phía:', ['A. 3i', 'B. 4i', 'C. 5i', 'D. 10i'], 'B', '4i.', ''],
    ['H.13', 'a = 5 mm, D = 2 m, 6 vân sáng liên tiếp 1,5 mm => λ', ['A. 0,625 μm', 'B. 0,71 μm', 'C. 0,75 μm', 'D. 0,69 μm'], 'C', '0,75 μm.', ''],
    ['H.14', 'λ1 = 0,4 μm, λ2 = 0,6 μm. Sáng 3 của 1 trùng bậc mấy của 2?', ['A. 3', 'B. 5', 'C. 2', 'D. 4'], 'C', 'Bậc 2.', ''],
    ['H.15', 'Dây 21 cm (1 cố định, 1 tự do), v = 2,8 m/s, 8 bụng => f', ['A. 40 Hz', 'B. 50 Hz', 'C. 60 Hz', 'D. 20 Hz'], 'B', '50 Hz.', ''],
    ['VD.1', '2 đỉnh cách 8,5 m, T = 3 s => v', ['A. 2,8 m/s', 'B. 1,41 m/s', 'C. 25,5 m/s', 'D. 0,35 m/s'], 'A', '≈ 2,83 m/s.', ''],
    ['VD.2', '80 giọt/phút, 4 gợn cách 13,5 cm => v', ['A. 6 cm/s', 'B. 45 cm/s', 'C. 350 cm/s', 'D. 60 cm/s'], 'A', '6 cm/s.', ''],
    ['VD.3', 'v = 2 m/s, ngược pha gần nhất 40 cm => f', ['A. 0,4 Hz', 'B. 1,5 Hz', 'C. 2 Hz', 'D. 2,5 Hz'], 'D', '2,5 Hz.', ''],
    ['VD.4', 'Y-âng: λ = 0,5 μm, a = 1 mm, D = 3 m, rộng 12,75 mm. Số vân sáng:', ['A. 8', 'B. 9', 'C. 12', 'D. 10'], 'B', '9 vân.', ''],
    ['VD.5', 'a = 2 mm, D = 1,2 m, λ1 = 500 nm, λ2 = 660 nm. Trùng gần nhất:', ['A. 9,9 mm', 'B. 19,8 mm', 'C. 29,7 mm', 'D. 4,9 mm'], 'A', '9,9 mm.', ''],
    ['VD.6', 'Ánh sáng trắng 0,4–0,76 μm, a = 1 mm, D = 1 m, x = 2 mm. Vân tối:', ['A. 0,6; 0,76 μm', 'B. 0,57; 0,6 μm', 'C. 0,4; 0,44 μm', 'D. 0,44; 0,57 μm'], 'D', '0,44 & 0,57 μm.', ''],
    ['VD.7', 'Sóng dừng: B đến nút 3 là 5 cm => λ', ['A. 4 cm', 'B. 5 cm', 'C. 8 cm', 'D. 10 cm'], 'A', '4 cm.', ''],
    ['VD.8', 'AB = 20 cm (2 nút), f = 20 Hz, v = 100 cm/s. Bụng & nút:', ['A. 8 bụng, 9 nút', 'B. 8 bụng, 8 nút', 'C. 7 bụng, 8 nút', 'D. 9 bụng, 8 nút'], 'A', '8 bụng, 9 nút.', ''],
    ['VD.9', 'S1S2 = 10 cm, T = 0,2 s, v = 25 cm/s. Số cực đại:', ['A. 4', 'B. 3', 'C. 5', 'D. 7'], 'B', '3 cực đại.', ''],
    ['VD.10', 'O1O2 = 8,5 cm, f = 25 Hz, v = 10 cm/s. Số gợn sóng:', ['A. 51', 'B. 31', 'C. 21', 'D. 43'], 'D', '43 gợn.', '']
  ];

  const b3Mcq = [
    ['I.1', 'Tốc độ truyền sóng phụ thuộc môi trường', ['A. năng lượng', 'B. tần số', 'C. môi trường truyền sóng', 'D. bước sóng'], 'C', 'Bản chất môi trường.', ''],
    ['I.2', 'Phương trình sóng chuẩn', ['A. x = Acos(ωt+φ)', 'B. u = Acosω(t - x/v)', 'C. u = Acos2π(t/T - x/λ)', 'D. u = Acosω(t/T + φ)'], 'C', '2π(t/T - x/λ).', ''],
    ['I.3', 'f = 120 Hz, v = 60 m/s => λ', ['A. 1,0 m', 'B. 2,0 m', 'C. 0,5 m', 'D. 0,25 m'], 'C', '0,5 m.', ''],
    ['I.4', 'Khoảng cách vân sáng bậc 4 đến 10 cùng phía', ['A. 6,5i', 'B. 6i', 'C. 10i', 'D. 4i'], 'B', '6i.', ''],
    ['I.5', 'u = 4cos(240t - 80x) cm => v', ['A. 6 cm/s', 'B. 4,0 cm/s', 'C. 0,33 m/s', 'D. 3,0 cm/s'], 'D', '3,0 cm/s.', ''],
    ['I.6', 'v = 200 m/s, λ = 4 m => T', ['A. 0,02 s', 'B. 50 s', 'C. 1,25 s', 'D. 0,2 s'], 'A', '0,02 s.', ''],
    ['I.7', 'f = 100 Hz, 7 gợn lồi cách 3 cm => v', ['A. 50 cm/s', 'B. 50 m/s', 'C. 5 cm/s', 'D. 0,5 cm/s'], 'A', '50 cm/s.', ''],
    ['I.8', 'Cách nhau 1 bước sóng dao động', ['A. ngược pha', 'B. cùng pha', 'C. lệch π/2', 'D. lệch π/4'], 'B', 'Cùng pha.', ''],
    ['I.9', 'T = 2 s, v = 1 m/s => ngược pha gần nhất', ['A. 0,5 m', 'B. 1,0 m', 'C. 2,0 m', 'D. 2,5 m'], 'B', '1,0 m.', ''],
    ['I.10', 'T = 2 s, v = 1 m/s => cùng pha gần nhất', ['A. 0,5 m', 'B. 1,0 m', 'C. 2,0 m', 'D. 2,5 m'], 'C', '2,0 m.', ''],
    ['I.11', 'T = 10 s, v = 0,2 m/s => vuông pha gần nhất', ['A. 1 m', 'B. 1,5 m', 'C. 2 m', 'D. 0,5 m'], 'D', '0,5 m.', ''],
    ['I.12', 'u = u0cos(20πt - πx/10) cm => v', ['A. 2 m/s', 'B. 4 m/s', 'C. 1 m/s', 'D. 3 m/s'], 'A', '2 m/s.', ''],
    ['I.13', 'AB = 47 cm, λ = 3 cm, cùng pha. Số điểm đứng yên', ['A. 32', 'B. 30', 'C. 16', 'D. 15'], 'A', '32 điểm.', ''],
    ['I.14', 'AB = 7 cm, ngược pha, f = 40 Hz, v = 60 cm/s. Số cực đại', ['A. 7', 'B. 8', 'C. 10', 'D. 9'], 'C', '10 điểm.', ''],
    ['I.15', 'Giao thoa ánh sáng cần hai nguồn', ['A. đơn sắc', 'B. cùng màu', 'C. kết hợp', 'D. cùng cường độ'], 'C', 'Nguồn kết hợp.', ''],
    ['I.16', 'Tăng cường lẫn nhau khi hiệu đường đi', ['A. (k-0,5)λ', 'B. 0', 'C. (k+0,25)λ', 'D. kλ'], 'D', 'd2 - d1 = kλ.', ''],
    ['I.17', 'Vân tối khi hiệu pha', ['A. chẵn π/2', 'B. lẻ π/2', 'C. chẵn π', 'D. lẻ π'], 'D', 'Số lẻ lần π.', ''],
    ['I.18', 'P sáng, Q tối cách 9 mm có 5 vân sáng. Vân tối 2 cách tâm', ['A. 0,5·10^-3 m', 'B. 5·10^-3 m', 'C. 3·10^-3 m', 'D. 0,3·10^-3 m'], 'C', '3 mm.', '']
  ];

  const b4Mcq = [
    ['I.1', 'Thứ nguyên ω', ['A. A', 'B. rad/s', 'C. ωt+φ', 'D. T'], 'B', 'rad/s.', ''],
    ['I.2', 'Đại lượng không âm', ['A. Pha', 'B. Pha ban đầu', 'C. Li độ', 'D. Biên độ'], 'D', 'A > 0.', ''],
    ['I.3', 'x = 6cos(4πt) cm => A', ['A. 4 cm', 'B. 6 cm', 'C. -6 cm', 'D. 12 m'], 'B', '6 cm.', ''],
    ['I.4', 'x = 5cos(2πt) cm => T', ['A. 1 s', 'B. 2 s', 'C. 0,5 s', 'D. 1,5 s'], 'A', '1 s.', ''],
    ['I.5', 'Hình 1.3: Biên độ', ['A. -5 cm', 'B. 5 cm', 'C. 10 cm', 'D. -10 cm'], 'B', '5 cm.', ''],
    ['I.6', 'Hình 1.3: Pha ban đầu', ['A. 0,5π', 'B. -0,5π', 'C. 0,25π', 'D. π'], 'B', '-0,5π rad.', ''],
    ['I.7', 'Hình 1.3: Tần số', ['A. 0,2 Hz', 'B. 0,1 Hz', 'C. 5 Hz', 'D. 10 Hz'], 'B', '0,1 Hz.', ''],
    ['I.8', '20 dao động / 20 s => f', ['A. 0,5 Hz', 'B. 0,05 Hz', 'C. 2 Hz', 'D. 1 Hz'], 'D', '1 Hz.', ''],
    ['I.9', 'x = 5cos(8πt - π/4) cm => φ0', ['A. -π/4', 'B. π/4', 'C. 8π', 'D. 8πt - π/4'], 'A', '-π/4.', ''],
    ['I.10', '(ωt + φ) là', ['A. biên độ', 'B. ω', 'C. pha dao động', 'D. chu kì'], 'C', 'Pha dao động.', ''],
    ['I.11', 'x = Acos(20t), t = 2 s => pha', ['A. 10 rad', 'B. 40 rad', 'C. 5 rad', 'D. 20 rad'], 'B', '40 rad.', ''],
    ['I.12', 'x = 6cos(4πt) cm => f', ['A. 6 Hz', 'B. 4 Hz', 'C. 2 Hz', 'D. 0,5 Hz'], 'C', '2 Hz.', ''],
    ['I.13', 'x = 2cos(2πt - π/6) cm, t = 0,25 s => x', ['A. 1 cm', 'B. 1,5 cm', 'C. 0,5 cm', 'D. -1 cm'], 'A', '1 cm.', ''],
    ['I.14', 'x = 3cos(πt + π/2), t = 1 s => pha', ['A. π', 'B. 2π', 'C. 1,5π', 'D. 0,5π'], 'C', '1,5π rad.', ''],
    ['I.15', 'Đồ thị x-t (0,2 s nửa chu kì):', ['A. 4cos(5πt - π/2)', 'B. 8cos(10πt + π/2)', 'C. 4cos(5πt + π/2)', 'D. 8cos(10πt - π/2)'], 'A', 'T = 0,4 s.', ''],
    ['I.16', 'Hình 1.3 (câu 16): Biên độ', ['A. -5 cm', 'B. 5 cm', 'C. 10 cm', 'D. -10 cm'], 'C', '10 cm.', ''],
    ['I.17', 'Hình 1.3 (câu 17): Pha ban đầu', ['A. 0,5π', 'B. -0,5π', 'C. 0,25π', 'D. π'], 'B', '-0,5π rad.', ''],
    ['I.18', 'Hình 1.3 (câu 18): Tần số', ['A. 0,2 Hz', 'B. 0,5 Hz', 'C. 1 Hz', 'D. 2 Hz'], 'B', '0,5 Hz.', '']
  ];

  const chapters = [
    {
      id: 'ly-b1',
      tabLabel: 'Bài 1 (Dao động)',
      badge: 'Vật lý 11 HK1 • 45 TN • 8 TL',
      title: 'Bài 1: Đề cương Dao động (NB + TH + VD)',
      subtitle: '25 NB • 20 TH • 8 tự luận',
      durationMin: 45,
      mcq: [...toMcq('b1n', 'Dao động điều hòa', b1Nb), ...toMcq('b1t', 'Dao động điều hòa', b1Th)],
      tf: [],
      essay: [
        ['1', 'Đồ thị (1) và (2) (Hình 1.6): Biên độ, T, f và độ lệch pha.', 'A ≈ 15 cm, T ≈ 60 ms = 0,06 s, f ≈ 16,67 Hz; (1) sớm pha (2) góc π/2.'],
        ['2', 'Đồ thị x-t (A = 10 cm, đỉnh 1/6 s, đáy 11/12 s, t=0 ở 5 cm đi lên): T và phương trình.', 'T = 1,5 s; x = 10cos(4πt/3 - π/3) cm.'],
        ['3', 'Hình 1.19 (v-t, W = 0,64 J): m, A, x tại t = 1,5 s.', 'v_max = 0,4 m/s, T = 4 s => m = 8 kg; A ≈ 0,255 m.'],
        ['4', 'Hình 1P.1: A, T, ω, Δφ, x/v/a và năng lượng tại t = 0,06 s.', 'A1 = 8 cm, A2 = 6 cm.'],
        ['5', 'A = 4 cm, f = 2 Hz, t=0 biên dương. Tìm v, a tại t = 1 s.', 'v = 0; a = -64π² cm/s².'],
        ['6', 'a = 12π²cos(2πt + π/2) cm/s²: A, ω, T, f, x, v.', 'A = 12 cm, ω = 2π, T = 1 s; x = 12cos(2πt - π/2) cm.'],
        ['7', 'Thời điểm Wđ = Wt và Wđ = 3Wt; tính x theo A, T.', '|x| = A/√2 và |x| = A/2.'],
        ['8', 'm = 200 g, T = 2 s, A = 8 cm. Giao điểm Wđ = Wt trong 3 s.', '12 giao điểm.']
      ].map(([n, q, s]) => toEssay(`b1e-${n}`, 'Dao động điều hòa', `Bài ${n}: ${q}`, s))
    },
    {
      id: 'ly-b2',
      tabLabel: 'Bài 2 (Sóng cơ)',
      badge: 'Vật lý 11 HK1 • 40 TN • 6 Đ/S • 6 TLN',
      title: 'Bài 2: Sóng cơ – Đề ôn',
      subtitle: '40 trắc nghiệm • 6 Đúng–Sai • 6 TLN',
      durationMin: 45,
      mcq: toMcq('b2m', 'Sóng cơ & Giao thoa', b2Mcq),
      tf: [
        toTf('b2tf1', 'Sóng cơ & Giao thoa', 'Thuyền 24 dao động/40 s, cao 12 cm, tới bờ 10 m sau 5 s.', [['a', 'T = 0,6 s', false], ['b', 'v = 6 m/s', false], ['c', 'λ = 10/3 m', true], ['d', 'A = 12 cm', true]], 'T = 5/3 s; v = 2 m/s.'),
        toTf('b2tf2', 'Sóng cơ & Giao thoa', 'u = 10cos(2πt + 0,01πx) cm.', [['a', 'T = 1 s', true], ['b', 'A = 10 m', false], ['c', 'λ = 2 m', true], ['d', 'u(50,4) = 10 cm', false]], 'A = 10 cm; λ = 200 cm.'),
        toTf('b2tf3', 'Sóng cơ & Giao thoa', 'Đồ thị Hình 14.2.', [['a', 'λ = 50 cm', true], ['b', 'f = 1 Hz', true], ['c', 'v = 50 m/s', false], ['d', "f'=5 Hz => λ'=25 cm", false]], "v = 50 cm/s; λ' = 10 cm."),
        toTf('b2tf4', 'Sóng cơ & Giao thoa', 'Dây A = 3,6 cm, f = 1 Hz, 6 m/6 s.', [['a', 'v = 1 m/s', true], ['b', 'λ = 1 m', true], ['c', 'φ0 = +π/2', false], ['d', 'uM(2,5;2) = 3,6 cm', false]], 'φ0 = -π/2; uM = 0.'),
        toTf('b2tf5', 'Sóng cơ & Giao thoa', '12 dao động/20 s, cao 15 cm, 12 m/6 s.', [['a', 'T ≈ 1,7 s', true], ['b', 'v = 2 m/s', true], ['c', 'λ = 4 m', false], ['d', 'A = 15 m', false]], 'λ ≈ 3,3 m; A = 15 cm.'),
        toTf('b2tf6', 'Sóng cơ & Giao thoa', 'u = 6cos(4πt - 0,02πx) cm.', [['a', 'A = 6 cm', true], ['b', 'λ = 100 cm', true], ['c', 'v = 200 cm/s', true], ['d', 'u(25,4) = 6 cm', false]], 'u = 0.')
      ],
      essay: [
        toEssay('b2s1', 'Sóng cơ & Giao thoa', 'TLN 1: f = 100 Hz, 2 cực tiểu cách 4 mm. λ (mm)?', 'Đáp án: <b>8 mm</b> (λ = 2·4).', 1),
        toEssay('b2s2', 'Sóng cơ & Giao thoa', 'TLN 2: v (m/s) theo dữ liệu TLN 1?', 'Đáp án: <b>0,8 m/s</b>.', 1),
        toEssay('b2s3', 'Sóng cơ & Giao thoa', 'TLN 3: f = 10 Hz, v = 40 cm/s. λ (cm)?', 'Đáp án: <b>4 cm</b>.', 1),
        toEssay('b2s4', 'Sóng cơ & Giao thoa', 'TLN 4: AB cùng pha có 2 điểm ngược pha giữa chúng (m)?', 'Đáp án: <b>0,08 m</b>.', 1),
        toEssay('b2s5', 'Sóng cơ & Giao thoa', 'TLN 5: a = 5 mm, D = 2 m, 6 vân sáng 1,5 mm. i (mm)?', 'Đáp án: <b>0,3 mm</b>.', 1),
        toEssay('b2s6', 'Sóng cơ & Giao thoa', 'TLN 6: λ (μm) theo TLN 5?', 'Đáp án: <b>0,75 μm</b>.', 1)
      ]
    },
    {
      id: 'ly-b3',
      tabLabel: 'Bài 3 (ĐỀ 02)',
      badge: 'Vật lý 11 HK1 • 18 TN • 4 Đ/S • 6 TLN',
      title: 'Bài 3: Sóng cơ – ĐỀ 02',
      subtitle: '18 trắc nghiệm • 4 Đúng–Sai • 6 TLN',
      durationMin: 40,
      mcq: toMcq('b3m', 'Sóng cơ & Giao thoa', b3Mcq),
      tf: [
        toTf('b3tf1', 'Sóng cơ & Giao thoa', 'M→O→N, v = 18 m/s, MN = 3 m, u0 = 5cos(4πt - π/6) cm.', [['a', 'f = 2 Hz', true], ['b', 'A = 5 cm', true], ['c', 'λ = 10 m', false], ['d', 'uM đúng', true]], 'λ = 9 m.'),
        toTf('b3tf2', 'Sóng cơ & Giao thoa', 'AB = 100 cm, f = 20 Hz, v = 20 m/s, 2 nút đầu.', [['a', 'T = 0,05 s', true], ['b', 'λ = 1 cm', false], ['c', '5 nút', false], ['d', '2 bụng', true]], 'λ = 1 m.'),
        toTf('b3tf3', 'Sóng cơ & Giao thoa', '2 đầu cố định, 5 bụng, f = 50 Hz, v = 16 m/s.', [['a', 'T = 0,02 s', true], ['b', 'λ = 800 cm', false], ['c', '5 nút', false], ['d', 'l = 0,8 m', true]], 'λ = 0,32 m; 6 nút.'),
        toTf('b3tf4', 'Sóng cơ & Giao thoa', '9 lần/2 s, 2 đỉnh cách 24 cm.', [['a', 'T = 4,5 s', false], ['b', 'λ = 24 cm', true], ['c', 'f = 4,5 Hz', true], ['d', 'v = 108 cm/s', true]], 'T = 2/9 s.')
      ],
      essay: [
        toEssay('b3s1', 'Sóng cơ & Giao thoa', 'TLN 1: λ (m)?', 'Đáp án: <b>0,5 m</b>.', 1),
        toEssay('b3s2', 'Sóng cơ & Giao thoa', 'TLN 2: v (m/s)?', 'Đáp án: <b>50 m/s</b>.', 1),
        toEssay('b3s3', 'Sóng cơ & Giao thoa', 'TLN 3: λ (m)?', 'Đáp án: <b>0,2 m</b>.', 1),
        toEssay('b3s4', 'Sóng cơ & Giao thoa', 'TLN 4: v (m/s)?', 'Đáp án: <b>0,4 m/s</b>.', 1),
        toEssay('b3s5', 'Sóng cơ & Giao thoa', 'TLN 5: Số cực đại trên AB?', 'Đáp án: <b>7</b>.', 1),
        toEssay('b3s6', 'Sóng cơ & Giao thoa', 'TLN 6: Số điểm đứng yên trên AB?', 'Đáp án: <b>6</b>.', 1)
      ]
    },
    {
      id: 'ly-b4',
      tabLabel: 'Bài 4 (Đề 1)',
      badge: 'Vật lý 11 HK1 • 18 TN • 4 Đ/S • 4 TLN',
      title: 'Bài 4: Đề 1 – Dao động',
      subtitle: '18 trắc nghiệm • 4 Đúng–Sai • 4 TLN',
      durationMin: 35,
      mcq: toMcq('b4m', 'Dao động điều hòa', b4Mcq),
      tf: [
        toTf('b4tf1', 'Dao động điều hòa', 'Đồ thị x-t (A = 10 cm, T/2 = 1 s).', [['a', 'A = 10 cm', true], ['b', 'T = 1 s', false], ['c', 'φ0 = 0,5 rad', false], ['d', 't = 1,5 s ở biên', true]], 'T = 2 s.'),
        toTf('b4tf2', 'Dao động điều hòa', 'x = 5cos(10πt) cm.', [['a', 'φ0 = 10π', false], ['b', 'f = 5 Hz', true], ['c', 't=0,075s => 3π/4', true], ['d', 'x = -2,5√2 cm', true]], 'φ0 = 0.'),
        toTf('b4tf3', 'Dao động điều hòa', 'Đồ thị x1, x2.', [['a', 'A1 = 20 cm', true], ['b', 'T2 = 0,8 s', true], ['c', 'φ1 = 0,5', false], ['d', 'Δφ = π', false]], 'Δφ = 0,5π.'),
        toTf('b4tf4', 'Dao động điều hòa', 'Phát biểu dao động điều hòa.', [['a', 'T đúng', true], ['b', 'φ0 mọi thời điểm', false], ['c', 'Đồ thị hình sin', true], ['d', 'A,T,f,ω cố định', true]], 'φ0 chỉ tại t = 0.')
      ],
      essay: [
        toEssay('b4s1', 'Dao động điều hòa', 'TLN 1: 90 nhịp/phút => f (Hz)?', 'Đáp án: <b>1,5 Hz</b>.', 1),
        toEssay('b4s2', 'Dao động điều hòa', 'TLN 2: T = 120 ms => f (Hz)?', 'Đáp án: <b>8,33 Hz</b>.', 1),
        toEssay('b4s3', 'Dao động điều hòa', 'TLN 3: Pha tại t = 4 s (rad)?', 'Đáp án: <b>4,71 rad</b>.', 1),
        toEssay('b4s4', 'Dao động điều hòa', 'TLN 4: x tại t = 1/3 s (cm)?', 'Đáp án: <b>3 cm</b>.', 1)
      ]
    },
    {
      id: 'ly-b5',
      tabLabel: 'Bài 5 (ĐẠT)',
      badge: 'Vật lý 11 HK1 • 11 TL',
      title: 'Bài 5: Nâng cao – ĐẠT (Bài 1–11)',
      subtitle: '11 bài tập đồ thị & năng lượng',
      durationMin: 45,
      mcq: [],
      tf: [],
      essay: [
        ['1', 'm = 1 kg, k = 50 N/m, v = 0,2 m/s, a = -√3 m/s². Tính W.', 'W = 0,05 J.'],
        ['2', 'm = 0,2 kg, k = 20 N/m, v_tb = 160/π cm/s. Tính W.', 'A = 8 cm => W = 0,064 J.'],
        ['3', 'k = 100 N/m, Wđ1 = 0,01 J tại x1 = 1 cm. Tìm x2 khi Wđ2 = 0,005 J.', 'W = 0,015 J.'],
        ['4', 'k = 20 N/m, T = 2 s. Tìm Wđ khi x = 3π cm.', 'Wđ ≈ 0,03 J.'],
        ['5', 'T = 2 s, t = 0 có Wđ = Wt lần 1. Sau bao lâu lần 2?', 'Δt = T/4 = 0,5 s.'],
        ['6', 'Hình 7.5 (Wđ - t, m = 0,4 kg): Phương trình dao động.', 'x = 5cos(2πt - π/3) cm.'],
        ['7', 'Đồ thị Wđ - t (W = 2 J): Tìm t0 khi Wđ0 = 1,6 J.', 't0 ≈ 0,648 s.'],
        ['8', 'Đồ thị Wđ - t (m = 200 g): Phương trình dao động.', 'ω = 4π rad/s.'],
        ['9', 'Đồ thị (a - v): S_min trong 2,5 s?', 'S_min = 27 cm.'],
        ['10', 'Đồ thị (v - t): Phương trình x(t).', 'v_max = 8 cm/s, ω = 65π/6 rad/s.'],
        ['11', 'Đồ thị (a - t): Phương trình v(t).', 'v = 30πcos(5πt/6 + π/3) cm/s.']
      ].map(([n, q, s]) => toEssay(`b5e-${n}`, 'Đồ thị & Nâng cao', `Bài ${n}: ${q}`, s))
    }
  ];

  chapters.forEach((ch) => window.VATLY_CHAPTERS.push(ch));

  const flashcards = [
    { id: 'vl-fc1', topic: 'Dao động điều hòa', term: 'Chu kì & Tần số', hint: 'T = 1/f', def: '<code>ω = 2πf = 2π/T</code>; <code>v_max = ωA</code>; <code>a_max = ω²A</code>.', example: 'Wđ và Wt tuần hoàn với chu kì T/2.', tip: 'a luôn ngược pha x.' },
    { id: 'vl-fc2', topic: 'Sóng cơ & Giao thoa', term: 'Hệ thức sóng', hint: 'v = λf', def: '<code>u = Acos2π(t/T - x/λ)</code>. Sóng không truyền vật chất.', example: 'Hai điểm cách nhau λ cùng pha.', tip: 'Tốc độ sóng phụ thuộc môi trường.' },
    { id: 'vl-fc3', topic: 'Sóng cơ & Giao thoa', term: 'Giao thoa Y-âng', hint: 'i = λD/a', def: 'Vân sáng: <code>x = ki</code>; Vân tối: <code>x = (k + 0,5)i</code>.', example: 'Khoảng cách sáng bậc 3 đến bậc 7 cùng phía là 4i.', tip: 'Đổi mm, μm, nm thống nhất.' }
  ];

  const mindmap = [
    {
      id: 'vl-mm1', title: 'DAO ĐỘNG ĐIỀU HÒA', subtitle: 'Bài 1 • Bài 4 • Bài 5', badgeClass: 'bg-amber-500 text-slate-950',
      branches: [
        { title: 'Phương trình & Pha', leaves: ['<b>Li độ:</b> x = Acos(ωt + φ).', '<b>Vận tốc:</b> sớm pha π/2 so với x.', '<b>Gia tốc:</b> ngược pha x.'] },
        { title: 'Năng lượng & Cộng hưởng', leaves: ['<b>Cơ năng:</b> W = 1/2 mω²A².', '<b>Cộng hưởng:</b> f = f0, biên độ cực đại.'] }
      ]
    },
    {
      id: 'vl-mm2', title: 'SÓNG CƠ & GIAO THOA', subtitle: 'Bài 2 • Bài 3', badgeClass: 'bg-orange-600 text-white',
      branches: [
        { title: 'Truyền sóng', leaves: ['<b>Công thức:</b> v = λf = λ/T.', '<b>Lệch pha:</b> Δφ = 2πd/λ.'] },
        { title: 'Giao thoa & Sóng dừng', leaves: ['<b>Cực đại:</b> d2 - d1 = kλ.', '<b>Sóng dừng:</b> bụng cách nút λ/4.'] }
      ]
    }
  ];

  const summary = [
    { title: 'Ghi chú từ bộ đề gốc', body: '<ul><li>Một số câu đồ thị ở Bài 1/Bài 4/Bài 5 cần đối chiếu hình gốc khi in.</li><li>Chú ý đổi đơn vị (cm ↔ m, ms ↔ s) trước khi bấm chấm.</li></ul>' }
  ];

  window.SUBJECT_CONTENT.vatly = {
    chapters,
    exams: chapters,
    topics: [
      { id: 'all', name: 'Tất cả chủ đề' },
      { id: 'Dao động điều hòa', name: 'Dao động điều hòa' },
      { id: 'Sóng cơ & Giao thoa', name: 'Sóng cơ & Giao thoa' },
      { id: 'Đồ thị & Nâng cao', name: 'Đồ thị & Nâng cao' }
    ],
    flashcards,
    mindmap,
    summary
  };
  window.VATLY_CONTENT = window.SUBJECT_CONTENT.vatly;
})();
