/* Nội dung môn Sinh học 11 – Đã tích hợp 5 chuyên đề (419 câu hỏi)
 * Gồm: 330 Trắc nghiệm • 39 Đúng–Sai (156 ý) • 50 Trả lời ngắn
 */
window.SUBJECT_CONTENT = window.SUBJECT_CONTENT || {};

(function () {
  const chapters = window.SINH_CHAPTERS || [];

  const flashcards = [
    { id: 'sh-fc-1', topic: 'Quang hợp TV', term: 'Bào quan quang hợp & hệ sắc tố', hint: 'Nơi diễn ra quang hợp', def: '<b>Lục lạp</b> (màng thylakoid chứa hệ sắc tố gồm <b>diệp lục và carotenoid</b>).', example: 'Pha sáng: thylakoid | Pha tối: chất nền (stroma).', tip: '💡 Đỏ và xanh tím là 2 miền ánh sáng quang hợp mạnh nhất.' },
    { id: 'sh-fc-2', topic: 'Quang hợp TV', term: 'Pha sáng vs Pha tối', hint: 'Nguyên liệu và sản phẩm', def: '<b>Pha sáng:</b> cần H<sub>2</sub>O, ADP, P<sub>i</sub>, NADP<sup>+</sup> → tạo <b>ATP, NADPH, O<sub>2</sub></b> (từ quang phân li nước).<br><b>Pha tối:</b> dùng ATP, NADPH, CO<sub>2</sub> → tạo chất hữu cơ (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>).', example: 'Chu trình Calvin: Cố định CO<sub>2</sub> → Khử 3-PGA thành G3P → Tái sinh RuBP.', tip: '💡 Chất nhận CO<sub>2</sub>: C<sub>3</sub> là RuBP | C<sub>4</sub> & CAM là PEP.' },
    { id: 'sh-fc-3', topic: 'Quang hợp TV', term: 'Thực vật C₃, C₄ và CAM', hint: 'Phân biệt nhanh để làm Đ/S', def: '<b>C₃:</b> lúa, khoai, sắn, đậu (chỉ Calvin).<br><b>C₄:</b> mía, ngô, rau dền, kê, cao lương (C₄ ở mô giậu, Calvin ở bao bó mạch).<br><b>CAM:</b> dứa, xương rồng, thuốc bỏng (cố định CO<sub>2</sub> ban đêm, Calvin ban ngày).', example: 'Khí khổng thực vật CAM đóng ban ngày, mở ban đêm.', tip: '💡 Cả 3 nhóm đều diễn ra chu trình Calvin!' },
    { id: 'sh-fc-4', topic: 'Hô hấp TV', term: '3 giai đoạn hô hấp hiếu khí', hint: 'Thứ tự và nơi diễn ra', def: '1. <b>Đường phân</b> (tế bào chất → 2 pyruvate, 2 ATP, 2 NADH).<br>2. <b>Chu trình Krebs</b> (ti thể → CO<sub>2</sub>, ATP, NADH, FADH<sub>2</sub>).<br>3. <b>Chuỗi truyền electron</b> (màng trong ti thể → nhiều ATP nhất + H<sub>2</sub>O).', example: 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> + 6H<sub>2</sub>O → 6CO<sub>2</sub> + 12H<sub>2</sub>O + (30–32 ATP) + Nhiệt.', tip: '💡 Thí nghiệm nhận biết CO<sub>2</sub> dùng nước vôi trong Ca(OH)<sub>2</sub>.' },
    { id: 'sh-fc-5', topic: 'Tiêu hóa ĐV', term: '3 nhóm hình thức tiêu hóa', hint: 'Tiến hóa hệ tiêu hóa', def: '<b>Chưa có cơ quan:</b> bọt biển (tiêu hóa nội bào).<br><b>Túi tiêu hóa:</b> thủy tức (ngoại bào + nội bào).<br><b>Ống tiêu hóa:</b> giun, côn trùng, động vật có xương sống (chủ yếu ngoại bào).', example: 'Trâu bò: tiêu hóa sinh học ở dạ cỏ, hóa học ở dạ múi khế. Thỏ: sinh học ở manh tràng.', tip: '💡 Ruột non là nơi hấp thụ chất dinh dưỡng chủ yếu!' },
    { id: 'sh-fc-6', topic: 'Hô hấp ĐV', term: '4 hình thức trao đổi khí', hint: 'Đại diện từng nhóm', def: '<b>Qua bề mặt cơ thể:</b> giun đất, ruột khoang.<br><b>Hệ thống ống khí:</b> côn trùng (châu chấu).<br><b>Mang:</b> cá, tôm, cua, trai, ốc.<br><b>Phổi:</b> lưỡng cư, bò sát, chim (phổi + túi khí), thú (phế nang).', example: 'Cá xương lấy >80% O<sub>2</sub> nhờ dòng nước và máu chảy song song, ngược chiều.', tip: '💡 Chim có hiệu suất trao đổi khí trên cạn cao nhất!' },
    { id: 'sh-fc-7', topic: 'Tuần hoàn ĐV', term: 'Hệ tuần hoàn hở vs kín', hint: 'Phân biệt nhanh', def: '<b>Hở:</b> thân mềm, chân khớp (không có mao mạch, áp lực thấp, tốc độ chậm).<br><b>Kín:</b> mực ống, bạch tuộc, giun đốt, ĐVCXS (lưu thông kín, áp lực cao/TB, tốc độ nhanh).', example: 'Tim: cá 2 ngăn • lưỡng cư 3 ngăn • bò sát (trừ cá sấu) 3 ngăn có vách hụt • chim/thú/cá sấu 4 ngăn.', tip: '💡 Chu kì tim người: 0,8s = nhĩ co 0,1s + thất co 0,3s + dãn chung 0,4s.' },
    { id: 'sh-fc-8', topic: 'Tuần hoàn ĐV', term: 'Huyết áp & vận tốc máu', hint: 'Rất hay ra câu Đ/S', def: '<b>Huyết áp giảm dần:</b> động mạch → mao mạch → tĩnh mạch (110–120 / 70–80 mmHg).<br><b>Vận tốc máu giảm dần:</b> động mạch → tĩnh mạch → mao mạch (tổng tiết diện mao mạch lớn nhất!).', example: 'Hệ dẫn truyền tim: nút xoang nhĩ → nút nhĩ thất → bó His → mạng Purkinje.', tip: '💡 Giao cảm: tăng nhịp tim | Đối giao cảm: giảm nhịp tim.' },
  ];

  const summaries = [
    {
      id: 'sh-sum-1',
      title: '1. Quang hợp ở thực vật',
      subtitle: '69 Trắc nghiệm • 7 Đúng–Sai • 10 Trả lời ngắn',
      sections: [
        { heading: 'Khái quát & Phương trình', items: ['Bào quan: <b>Lục lạp</b> (hệ sắc tố diệp lục & carotenoid nằm trên màng thylakoid).', 'PT: <code>6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O</code> (O<sub>2</sub> sinh ra từ quang phân li nước).'] },
        { heading: 'Pha sáng & Pha tối', items: ['<b>Pha sáng</b> (thylakoid): H<sub>2</sub>O, ADP, P<sub>i</sub>, NADP<sup>+</sup> → ATP, NADPH, O<sub>2</sub>.', '<b>Pha tối</b> (stroma): Calvin gồm Cố định CO<sub>2</sub> → Khử 3-PGA thành G3P → Tái sinh RuBP.', '<b>C₃</b> (RuBP/3-PGA) • <b>C₄</b> (PEP/OAA, 2 loại lục lạp) • <b>CAM</b> (cố định CO<sub>2</sub> ban đêm).'] },
      ],
    },
    {
      id: 'sh-sum-2',
      title: '2. Hô hấp ở thực vật',
      subtitle: '54 Trắc nghiệm • 6 Đúng–Sai • 7 Trả lời ngắn',
      sections: [
        { heading: 'Con đường phân giải', items: ['<b>Đường phân</b> (tế bào chất): glucose → 2 pyruvate + 2 ATP + 2 NADH.', '<b>Hiếu khí</b> (ti thể): chu trình Krebs + chuỗi chuyền electron (tạo nhiều ATP nhất).', '<b>Lên men</b> (thiếu O<sub>2</sub>): tạo ethanol hoặc lactate, ít năng lượng.'] },
        { heading: 'Bảo quản & Thí nghiệm', items: ['Giảm hô hấp bằng: <b>phơi khô</b> (hạt giống), <b>bảo quản lạnh</b> & tăng CO<sub>2</sub> thích hợp (quả tươi).', 'Phát hiện thải CO<sub>2</sub> bằng <code>Ca(OH)₂</code> hoặc <code>Ba(OH)₂</code> bị vẩn đục.'] },
      ],
    },
    {
      id: 'sh-sum-3',
      title: '3. Dinh dưỡng & tiêu hóa ở động vật',
      subtitle: '55 Trắc nghiệm • 5 Đúng–Sai • 8 Trả lời ngắn',
      sections: [
        { heading: 'Enzyme & Trình tự dinh dưỡng', items: ['Lấy thức ăn → Tiêu hóa → Hấp thụ (chủ yếu ở <b>ruột non</b>) → Đồng hóa & sử dụng.', '<b>Amylase</b> (tinh bột → đường đơn) • <b>Pepsin/Trypsin</b> (protein → amino acid) • <b>Lipase</b> (lipid → glycerol + acid béo).'] },
        { heading: 'Hệ tiêu hóa các nhóm', items: ['Chưa có (bọt biển) → Túi (thủy tức) → Ống tiêu hóa (động vật có xương sống).', 'Động vật nhai lại: tiêu hóa sinh học ở <b>dạ cỏ</b>, hóa học ở <b>dạ múi khế</b>.'] },
      ],
    },
    {
      id: 'sh-sum-4',
      title: '4. Hô hấp ở động vật',
      subtitle: '62 Trắc nghiệm • 9 Đúng–Sai • 13 Trả lời ngắn',
      sections: [
        { heading: '4 hình thức trao đổi khí', items: ['Bề mặt cơ thể (giun đất) • Ống khí (côn trùng) • Mang (cá, tôm, cua) • Phổi (lưỡng cư, bò sát, chim, thú).', 'Chim: khí quản → túi khí sau → phổi → túi khí trước → khí quản → ngoài.'] },
      ],
    },
    {
      id: 'sh-sum-5',
      title: '5. Tuần hoàn ở động vật',
      subtitle: '90 Trắc nghiệm • 12 Đúng–Sai • 12 Trả lời ngắn',
      sections: [
        { heading: 'Tim & Hệ dẫn truyền', items: ['Chu kì tim: <code>0,8s</code> (nhĩ co 0,1s • thất co 0,3s • dãn chung 0,4s), ~75 nhịp/phút.', 'Dẫn truyền: Nút xoang nhĩ → Nút nhĩ thất → Bó His → Mạng Purkinje.'] },
        { heading: 'Huyết áp & Vận tốc máu', items: ['<b>Huyết áp</b> giảm: động mạch → mao mạch → tĩnh mạch.', '<b>Vận tốc</b> giảm: động mạch → tĩnh mạch → mao mạch (chậm nhất tại mao mạch).', 'Điều hòa: Giao cảm / adrenaline tăng nhịp tim; Đối giao cảm giảm nhịp tim.'] },
      ],
    },
  ];

  window.SUBJECT_CONTENT.sinhhoc = {
    exams: chapters.map(ch => ({
      id: ch.id,
      tabLabel: ch.tabLabel,
      title: ch.title,
      subtitle: ch.subtitle,
      mcq: ch.mcq,
      tf: ch.tf,
      sa: ch.sa,
    })),
    flashcards,
    summaries,
    customTabs: [
      {
        id: 'full-sinh11',
        label: '🚀 Bản đầy đủ Sinh 11',
        src: 'sinh_hoc_11.html',
      },
    ],
  };
})();
