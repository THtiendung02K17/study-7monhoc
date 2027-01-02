/* Nội dung môn Vật lý 11 HK1
 * Mỗi dòng là một câu. Thêm câu: copy một dòng cùng loại, đổi id, nhớ dấu phẩy.
 * Trắc nghiệm: answer 0 = A, 1 = B, 2 = C, 3 = D. Đúng–Sai: true / false.
 */
window.SUBJECT_CONTENT = window.SUBJECT_CONTENT || {};
window.SUBJECT_CONTENT.vatly = {
  exams: [
    {
      id: 'ly-bai1', tabLabel: 'Bài 1', title: 'Bài 1 – Đề cương Dao động', subtitle: '45 trắc nghiệm • 8 tự luận',
      mcq: [
        {"id":"b1-nb-I.1","q":"Chu kì dao động là","options":["thời gian chuyển động của vật.","thời gian vật thực hiện một dao động toàn phần.","số dao động toàn phần mà vật thực hiện được.","số dao động toàn phần mà vật thực hiện trong một giây."],"answer":1,"explain":"T = Δt / N; f = N / Δt.<br><b>Bẫy:</b> D là tần số f."},
        {"id":"b1-nb-I.2","q":"Theo định nghĩa. Dao động điều hòa là","options":["chuyển động mà trạng thái chuyển động của vật được lặp lại như cũ sau những khoảng thời gian bằng nhau.","chuyển động của một vật dưới tác dụng của một lực không đổi.","hình chiếu của chuyển động tròn đều lên một đường thẳng nằm trong mặt phẳng quỹ đạo.","chuyển động có phương trình mô tả bởi hình sin hoặc cosin theo thời gian."],"answer":3,"explain":"x = Acos(ωt + φ).<br><b>Bẫy:</b> C là mô tả hình học; A là chuyển động tuần hoàn."},
        {"id":"b1-nb-I.3","q":"Đồ thị li độ theo thời gian của dao động điều hòa là một","options":["đoạn thẳng","đường thẳng","đường hình sin","đường tròn."],"answer":2,"explain":"Hàm cos/sin cho đồ thị hình sin.<br><b>Bẫy:</b> Đồ thị x-t không phải quỹ đạo."},
        {"id":"b1-nb-I.4","q":"Dao động tự do là dao động mà chu kì:","options":["không phụ thuộc vào các đặc tính của hệ.","chỉ phụ thuộc vào các đặc tính của hệ không phụ thuộc vào các yếu tố bên ngoài.","chỉ phụ thuộc vào các đặc tính của hệ.","không phụ thuộc vào các yếu tố bên ngoài."],"answer":1,"explain":"Chu kì riêng chỉ phụ thuộc hệ (m, k hoặc l, g).<br><b>Bẫy:</b> C/D thiếu ý đối lập."},
        {"id":"b1-nb-I.5","q":"Dao động là chuyển động có","options":["giới hạn trong không gian lập đi lập lại nhiều lần quanh một VTCB.","trạng thái chuyển động được lập lại như cũ sau những khoảng thời gian bằng nhau.","lặp đi lặp lại nhiều lần có giới hạn trong không gian.","qua lại hai bên VTCB và không giới hạn không gian."],"answer":0,"explain":"Đặc trưng dao động cơ: có giới hạn quanh VTCB.<br><b>Bẫy:</b> B là tuần hoàn."},
        {"id":"b1-nb-I.6","q":"Một vật dao động điều hòa với chu kì T thì tần số f của vật là","options":["1/T","2T","T/2","2πT"],"answer":0,"explain":"f = 1/T.<br><b>Bẫy:</b> Bẫy lỗi in ấn ở bản gốc: luôn nhớ f = 1/T."},
        {"id":"b1-nb-I.7","q":"Một vật dao động điều hòa với chu kì T thì tần số góc ω của dao động là","options":["ω = 2πT.","ω = πT.","ω = 2π/T.","ω = T/π."],"answer":2,"explain":"ω = 2π/T = 2πf.<br><b>Bẫy:</b> Đảo T lên tử là sai."},
        {"id":"b1-nb-I.8","q":"Một vật dao động điều hòa với tần số f thì tần số góc ω của dao động là","options":["ω = 2π/f.","ω = 2πf.","ω = f/2π.","ω = 1/f."],"answer":1,"explain":"ω = 2πf.<br><b>Bẫy:</b> A nhầm chia f."},
        {"id":"b1-nb-I.9","q":"Độ lệch pha của 2 dao động có cùng chu kì được tính theo công thức","options":["Δφ = 2π/T.","Δφ = 2πf.","Δφ = 2πΔt/T.","Δφ = 2πT/Δt"],"answer":2,"explain":"Δφ = ωΔt = 2πΔt/T.<br><b>Bẫy:</b> D đảo phân số."},
        {"id":"b1-nb-I.10","q":"Một vật dao động điều hòa với tần số góc ω, có pha ban đầu φ0. Pha dao động của vật ở thời điểm t là","options":["φ = 2π(ωt + φ0).","φ = ωt + φ0.","φ = ω + φ0t.","φ = ω + φ0/t."],"answer":1,"explain":"Pha tại thời điểm t là (ωt + φ0).<br><b>Bẫy:</b> C, D sai vị trí t."},
        {"id":"b1-nb-I.11","q":"Một vật dao động điều hoà theo phương trình x = 2cos(5πt + π/3) cm. Biên độ dao động và tần số góc của vật là","options":["A = 2 cm và ω = π/3 (rad/s).","A = 2 cm và ω = 5 (rad/s).","A = – 2 cm và ω = 5π (rad/s).","A = 2 cm và ω = 5π (rad/s)."],"answer":3,"explain":"So với Acos(ωt+φ): A = 2 cm, ω = 5π rad/s.<br><b>Bẫy:</b> C có biên độ âm."},
        {"id":"b1-nb-I.12","q":"Một vật dao động điều hòa theo phương trình x = 4cos(2πt + π/2). Tần số góc của dao động là","options":["2π.","π/2.","π.","4."],"answer":0,"explain":"Hệ số nhân với t là ω = 2π rad/s.<br><b>Bẫy:</b> 4 là A."},
        {"id":"b1-nb-I.13","q":"Biểu thức li độ của vật dao động điều hòa có dạng, vận tốc của vật có giá trị cực đại là","options":["v_max = ωA","v_max = A/ω","v_max = ω²A","v_max = ωA²"],"answer":0,"explain":"v_max = ωA.<br><b>Bẫy:</b> Bẫy mũ ω² là của a_max."},
        {"id":"b1-nb-I.14","q":"Trong dao động điều hòa, vận tốc tức thời của vật dao động tại một thời điểm t luôn","options":["sớm pha so với li độ dao động.","cùng pha với li độ dao động.","lệch pha π/2 so với li độ dao động.","ngược pha với li độ dao động."],"answer":0,"explain":"v sớm pha hơn x góc π/2.<br><b>Bẫy:</b> a ngược pha x."},
        {"id":"b1-nb-I.15","q":"Một vật dao động điều hòa trên trục Ox quanh vị trí cân bằng O. Biểu thức li độ theo thời gian t là","options":["x = Acos(ωt + φ).","x = ωcos(tφ + A).","x = tcos(φA + ω).","x = φcos(Aω + t)."],"answer":0,"explain":"Phương trình chuẩn x = Acos(ωt + φ).<br><b>Bẫy:</b> B, C, D đảo tham số."},
        {"id":"b1-nb-I.16","q":"Một vật nhỏ khối lượng m dao động điều hòa theo phương trình x = Acosωt. Thế năng của vật tại thời điểm t là","options":["mA²ω²cos²ωt","mA²ω²sin²ωt","1/2 mω²A²cos²ωt","2mω²A²sin²ωt"],"answer":2,"explain":"Wt = 1/2 kx² = 1/2 mω²A²cos²ωt.<br><b>Bẫy:</b> Bẫy bản gốc ghi nhầm Wđ và thiếu 1/2."},
        {"id":"b1-nb-I.17","q":"Một vật nhỏ dao động điều hòa theo phương trình x = Acos(ωt + φ). Vận tốc có biểu thức là","options":["v = ωAcos(ωt + φ).","v = −ωAsin(ωt + φ).","v = −Asin(ωt + φ).","v = ωAsin(ωt + φ)."],"answer":1,"explain":"v = x'(t) = -ωAsin(ωt + φ).<br><b>Bẫy:</b> Thiếu dấu trừ hoặc ω."},
        {"id":"b1-nb-I.18","q":"Một vật nhỏ khối lượng m dao động điều hòa theo x = Acosωt. Động năng tại thời điểm t là","options":["mA²ω²cos²ωt","1/2 mω²A²sin²ωt","mω²A²sin²ωt","2mω²A²sin²ωt"],"answer":1,"explain":"Wđ = 1/2 mv² = 1/2 mω²A²sin²ωt.<br><b>Bẫy:</b> Bẫy thiếu hệ số 1/2."},
        {"id":"b1-nb-I.19","q":"Dao động tắt dần","options":["luôn có hại.","có biên độ không đổi theo thời gian.","có biên độ giảm dần theo thời gian.","luôn có lợi."],"answer":2,"explain":"Ma sát/lực cản làm cơ năng giảm -> biên độ giảm dần.<br><b>Bẫy:</b> A, D sai vì có ứng dụng (giảm xóc)."},
        {"id":"b1-nb-I.20","q":"Hệ thức đúng giữa gia tốc a và li độ x trong dao động điều hòa là:","options":["a = -ω²x","a = ω²x","a = -ωx","a = ωx²"],"answer":0,"explain":"a = -ω²x (luôn ngược dấu x).<br><b>Bẫy:</b> Bẫy thiếu dấu trừ."},
        {"id":"b1-nb-I.21","q":"Tập hợp ba đại lượng không thay đổi theo thời gian trong dao động điều hòa là","options":["Vận tốc, lực, năng lượng toàn phần.","Biên độ, tần số, gia tốc.","Biên độ, tần số, năng lượng toàn phần.","Gia tốc, chu kỳ, lực."],"answer":2,"explain":"A, f (hoặc T), W không đổi.<br><b>Bẫy:</b> v, a, F biến thiên điều hòa."},
        {"id":"b1-nb-I.22","q":"Chọn câu đúng. Động năng của dao động điều hoà","options":["Biến đổi theo hàm cosin theo t","Biến đổi tuần hoàn với chu kì T","Luôn luôn không đổi","Biến đổi tuần hoàn với chu kì T/2"],"answer":3,"explain":"Wđ và Wt tuần hoàn với chu kì T/2.<br><b>Bẫy:</b> Bẫy chu kì T."},
        {"id":"b1-nb-I.23","q":"Hiện tượng cộng hưởng chỉ xảy ra đối với dao động:","options":["Cưỡng bức.","Điều hòa.","Tắt dần.","Riêng."],"answer":0,"explain":"Cần ngoại lực cưỡng bức có f = f0.<br><b>Bẫy:</b> Bẫy nhầm dao động riêng."},
        {"id":"b1-nb-I.24","q":"Phát biểu nào sau đây về dao động duy trì là đúng?","options":["Làm mất lực cản của môi trường.","Tác dụng ngoại lực biến đổi điều hòa theo thời gian.","Tác dụng ngoại lực cùng chiều trong một phần của từng chu kì (bù đúng phần mất mát).","Kích thích lại sau khi tắt hẳn."],"answer":2,"explain":"Ngoại lực giữ biên độ không đổi mà không làm đổi chu kì riêng.<br><b>Bẫy:</b> B là cưỡng bức."},
        {"id":"b1-nb-I.25","q":"Khi xảy ra hiện tượng cộng hưởng thì vật tiếp tục dao động","options":["với tần số bằng tần số dao động riêng.","với tần số nhỏ hơn tần số dao động riêng.","với tần số lớn hơn tần số dao động riêng.","mà không chịu ngoại lực tác dụng."],"answer":0,"explain":"f_cb = f_0, biên độ cực đại.<br><b>Bẫy:</b> B, C sai."},
        {"id":"b1-th-II.1","q":"Phương trình x = Acos(ωt + φ). Độ dài quỹ đạo của dao động là","options":["A.","2A","4A","A/2."],"answer":1,"explain":"Quỹ đạo dài L = 2A.<br><b>Bẫy:</b> 4A là quãng đường 1 chu kì."},
        {"id":"b1-th-II.2","q":"Chất điểm dao động điều hòa với T = 0,5π s và A = 2 cm. Vận tốc tại VTCB có độ lớn bằng","options":["3 cm/s.","4 cm/s.","8 cm/s.","0,5 cm/s."],"answer":2,"explain":"ω = 2π/(0,5π) = 4 rad/s => v_max = 4·2 = 8 cm/s.<br><b>Bẫy:</b> B quên nhân 2."},
        {"id":"b1-th-II.3","q":"Biểu thức nào sau đây là biểu thức tính gia tốc của một vật dao động điều hòa?","options":["a = 4x","a = 4x²","a = – 4x²","a = – 4x"],"answer":3,"explain":"a = -ω²x (với ω = 2 rad/s).<br><b>Bẫy:</b> Bẫy x² và dấu +."},
        {"id":"b1-th-II.4","q":"x = 2cos(4πt + π/3) cm. Li độ ở thời điểm t = 1s là","options":["x = 1 cm","x = -2 cm.","x = 2cm.","x = -0,5 cm."],"answer":0,"explain":"x = 2cos(4π + π/3) = 2·(1/2) = 1 cm.<br><b>Bẫy:</b> Bẫy cos(π/3) = 0,5."},
        {"id":"b1-th-II.5","q":"Chuyển động của vật từ vị trí cân bằng ra biên là chuyển động","options":["nhanh dần đều.","chậm dần đều.","nhanh dần.","chậm dần"],"answer":3,"explain":"|v| giảm dần về 0 ở biên.<br><b>Bẫy:</b> Không phải đều."},
        {"id":"b1-th-II.6","q":"x = 2cos(4πt) cm. Li độ và vận tốc ở t = 0,25 s là","options":["x = –1 cm; v = 4π cm/s.","x = –2 cm; v = 0 cm/s.","x = 1 cm; v = 4π cm/s.","x = 2 cm; v = 0 cm/s."],"answer":1,"explain":"cos(π) = -1 nên x = -2 cm; v = -8πsin(π) = 0.<br><b>Bẫy:</b> Nhầm dấu cos(π)."},
        {"id":"b1-th-II.7","q":"A = 4 cm, T = 0,5s, t = 0 qua VTCB theo chiều dương. Phương trình là","options":["x = 4cos(4πt - π/2) cm","x = 4cos(4πt + π/2) cm","x = 4cos(2πt - π/2) cm","x = 4cos(4πt) cm"],"answer":0,"explain":"ω = 2π/0,5 = 4π; x0 = 0, v0 > 0 => φ = -π/2.<br><b>Bẫy:</b> Bẫy dấu φ = -π/2."},
        {"id":"b1-th-II.8","q":"Đọc thời điểm t = 0 từ phương trình dao động <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["Qua vị trí x = A/2, chiều âm","Qua vị trí x = A/2, chiều dương","Qua biên dương","Qua VTCB"],"answer":1,"explain":"Kiểm tra dấu v = -ωAsinφ khi đọc từ đồ thị/phương trình.<br><b>Bẫy:</b> Cần đối chiếu hình gốc khi in."},
        {"id":"b1-th-II.9","q":"Khi chu kì tăng 2 lần thì năng lượng của vật sẽ","options":["Tăng 2 lần.","Giảm 4 lần.","Tăng 4 lần.","Giảm 8 lần."],"answer":1,"explain":"W = 1/2 m (2π/T)² A² ~ 1/T² => T tăng 2 => W giảm 4.<br><b>Bẫy:</b> Bẫy tăng 4 lần."},
        {"id":"b1-th-II.10","q":"x = 5cos(ωt + φ) cm. Quãng đường trong 1 chu kì bằng","options":["20 m.","20cm.","5cm.","10cm."],"answer":1,"explain":"S = 4A = 4·5 = 20 cm.<br><b>Bẫy:</b> A sai đơn vị m."},
        {"id":"b1-th-II.11","q":"ω = 2π rad/s. Tại x = 5 cm thì v = 10√3π cm/s. Biên độ là","options":["10 cm.","20 cm.","15 cm.","25 cm."],"answer":0,"explain":"A = √(x² + v²/ω²) = √(25 + 75) = 10 cm.<br><b>Bẫy:</b> Bẫy lỗi gõ 10√3π thành 103π."},
        {"id":"b1-th-II.12","q":"Khi qua vị trí cân bằng:","options":["Vận tốc có độ lớn cực đại, gia tốc bằng không","Vận tốc và gia tốc cực đại","Vận tốc bằng không, gia tốc cực đại","Cả hai bằng không"],"answer":0,"explain":"Tại x = 0: |v| = ωA, a = 0.<br><b>Bẫy:</b> Bẫy đảo VTCB và biên."},
        {"id":"b1-th-II.13","q":"A = 4 cm, ω = 2π rad/s. Qua VTCB theo chiều dương, v là","options":["v = 2/π cm/s.","v = 8π cm/s.","v = 16π² cm/s.","v = 8π² cm/s."],"answer":1,"explain":"v = ωA = 2π·4 = 8π cm/s.<br><b>Bẫy:</b> C, D là gia tốc."},
        {"id":"b1-th-II.14","q":"A = 10 cm, ω = π rad/s, π² = 10. Độ lớn gia tốc tại biên là","options":["10π cm/s².","20 cm/s².","100 cm/s.","1 m/s²."],"answer":3,"explain":"a_max = ω²A = 10·0,1 = 1 m/s² = 100 cm/s².<br><b>Bẫy:</b> C sai đơn vị cm/s."},
        {"id":"b1-th-II.15","q":"Thời gian ngắn nhất đi từ biên đến x = A/2 là","options":["T/6","T/4","T/8","T/12"],"answer":0,"explain":"Góc quét π/3 => t = T/6.<br><b>Bẫy:</b> Từ VTCB đến A/2 là T/12."},
        {"id":"b1-th-II.16","q":"m = 0,2 kg, A = 8 cm, ω = 10π rad/s, π² = 10. Năng lượng dao động là","options":["W = 0,64 J.","W = 3,2 J.","W = 8 J.","W = 1,28 J."],"answer":0,"explain":"W = ½mω²A² = 0,5·0,2·1000·0,08² = 0,64 J.<br><b>Bẫy:</b> Bẫy đổi cm sang m."},
        {"id":"b1-th-II.17","q":"Khi động năng bằng 3 lần thế năng thì chất điểm ở vị trí","options":["|x| = A/√2","|x| = A√3/2","|x| = A/2","|x| = A/3"],"answer":2,"explain":"Wđ = 3Wt => |x| = A/2.<br><b>Bẫy:</b> Bẫy tỉ số nghịch."},
        {"id":"b1-th-II.18","q":"m = 0,2 kg, x = 4cos(5πt + π/3) cm. Thế năng ở t = 2s là","options":["0,1 J.","0,01 J.","0,2 J.","2,5 J."],"answer":1,"explain":"Tính theo W = 1/2 mω²A²cos²(5πt+π/3) ≈ 0,01 J (lấy π²≈10).<br><b>Bẫy:</b> Kiểm tra lại làm tròn."},
        {"id":"b1-th-II.19","q":"m = 0,10 kg, x = 8cos(10t) (cm, s). Động năng cực đại là","options":["32 mJ.","16 mJ.","64 mJ.","28 mJ."],"answer":0,"explain":"Wđ_max = 0,5·0,1·100·0,08² = 0,032 J = 32 mJ.<br><b>Bẫy:</b> Bẫy thiếu bình phương A."},
        {"id":"b1-th-II.20","q":"Tần số riêng 4 Hz, ngoại lực f = F0cos(8t + π/3). Nhận định đúng:","options":["Dao động cưỡng bức với tần số 4/π Hz","Cộng hưởng biên độ cực đại","Ngừng dao động","Tắt dần rất nhanh"],"answer":0,"explain":"Dao động cưỡng bức có tần số bằng tần số ngoại lực.<br><b>Bẫy:</b> Cẩn thận phân biệt ω và f."}
      ],
      essay: [
        {"id":"b1-vd-1","q":"Đồ thị (1) và (2) (Hình 1.6): Biên độ, T, f và độ lệch pha. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> A ≈ 15 cm, T ≈ 60 ms = 0,06 s, f ≈ 16,67 Hz; (1) sớm pha (2) góc π/2 (90°).","maxScore":1},
        {"id":"b1-vd-2","q":"Đồ thị x-t (A = 10 cm, đỉnh 1/6 s, đáy 11/12 s, t=0 ở 5 cm đi lên): T và phương trình.","answerHtml":"<b>Lời giải:</b> T = 1,5 s => ω = 4π/3 rad/s; φ = -π/3 => x = 10cos(4πt/3 - π/3) cm.","maxScore":1},
        {"id":"b1-vd-3","q":"Hình 1.19 (v-t, W = 0,64 J): Khối lượng m, biên độ A, li độ tại t = 1,5 s. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> v_max = 0,4 m/s, T = 4 s => m = 8 kg; A ≈ 0,255 m.","maxScore":1},
        {"id":"b1-vd-4","q":"Hình 1P.1 (2 dao động): A, T, ω, Δφ, x/v/a và năng lượng tại t = 0,06 s. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> A1 = 8 cm, A2 = 6 cm; thay t = 0,06 s vào công thức từng dao động.","maxScore":1},
        {"id":"b1-vd-5","q":"A = 4 cm, f = 2 Hz, t=0 biên dương. Tìm v, a tại t = 1 s.","answerHtml":"<b>Lời giải:</b> v = 0 cm/s; a = -ω²A = -64π² cm/s².","maxScore":1},
        {"id":"b1-vd-6","q":"a = 12π²cos(2πt + π/2) cm/s²: A, ω, T, f, phương trình x, v và vẽ đồ thị 1,5 s.","answerHtml":"<b>Lời giải:</b> A = a_max/ω² = 12π²/(2π)² = 3 cm, ω = 2π rad/s, T = 1 s, f = 1 Hz; x = 3cos(2πt - π/2) cm.","maxScore":1},
        {"id":"b1-vd-7","q":"Thời điểm Wđ = Wt và Wđ = 3Wt; tính x theo A, T.","answerHtml":"<b>Lời giải:</b> Wđ = Wt => |x| = A/√2 (t = T/8 + kT/4); Wđ = 3Wt => |x| = A/2.","maxScore":1},
        {"id":"b1-vd-8","q":"m = 200 g, T = 2 s, A = 8 cm. Đồ thị Wđ, Wt trong 3 s và giao điểm.","answerHtml":"<b>Lời giải:</b> W = 6,4 mJ, T' = 1 s; có 6 giao điểm Wđ = Wt trong 3 s.","maxScore":1}
      ]
    },
    {
      id: 'ly-bai2', tabLabel: 'Bài 2', title: 'Bài 2 – Sóng cơ – Đề ôn', subtitle: '40 trắc nghiệm • 6 đúng–sai • 6 trả lời ngắn',
      mcq: [
        {"id":"b2-b-B.1","q":"Hệ thức đúng của sóng cơ là","options":["v = λf","v = f/λ","v = λ/f","v = 2πfλ"],"answer":0,"explain":"v = λf = λ/T."},
        {"id":"b2-b-B.2","q":"Phát biểu SAI khi nói về quá trình truyền sóng?","options":["Truyền dao động trong môi trường đàn hồi","Truyền năng lượng","Truyền pha dao động","Truyền các phần tử vật chất"],"answer":3,"explain":"Sóng không truyền vật chất."},
        {"id":"b2-b-B.3","q":"Phát biểu KHÔNG đúng về sóng cơ?","options":["T = T_nguồn","f = f_nguồn","Tốc độ sóng = tốc độ dao động phần tử","λ = vT"],"answer":2,"explain":"v_sóng khác v_dao động u'(t)."},
        {"id":"b2-b-B.4","q":"Tốc độ truyền sóng phụ thuộc vào","options":["năng lượng sóng","tần số","môi trường truyền sóng","bước sóng"],"answer":2,"explain":"Bản chất môi trường quyết định v."},
        {"id":"b2-b-B.5","q":"Biểu thức chu kì sóng là","options":["T = v/λ","T = vλ","T = λ/v","T = 2πv/λ"],"answer":2,"explain":"T = λ/v."},
        {"id":"b2-b-B.6","q":"Tìm phát biểu SAI:","options":["λ là khoảng cách 2 điểm cùng pha gần nhất","Cách (2k+1)λ/2 ngược pha","λ = vT","Cách k(λ/2) luôn cùng pha"],"answer":3,"explain":"k lẻ lần λ/2 là ngược pha."},
        {"id":"b2-b-B.7","q":"Phương trình sóng có dạng","options":["x = Acos(ωt+φ)","u = Acosω(t - x/v)","u = Acos2π(t/T - x/λ)","u = Acosω(t/T + φ)"],"answer":2,"explain":"Chuẩn: 2π(t/T - x/λ)."},
        {"id":"b2-b-B.8","q":"f = 120 Hz, v = 60 m/s. Bước sóng λ là","options":["1,0 m","2,0 m","0,5 m","0,25 m"],"answer":2,"explain":"λ = 60/120 = 0,5 m."},
        {"id":"b2-b-B.9","q":"v không đổi, f tăng 2 lần thì λ","options":["tăng 2 lần","tăng 1,5 lần","không đổi","giảm 2 lần"],"answer":3,"explain":"λ tỉ lệ nghịch với f."},
        {"id":"b2-b-B.10","q":"T = 2 s, v = 1 m/s. Khoảng cách 2 điểm ngược pha gần nhất là","options":["0,5 m","1,0 m","2,0 m","2,5 m"],"answer":1,"explain":"d = λ/2 = vT/2 = 1 m."},
        {"id":"b2-b-B.11","q":"Phát biểu SAI về sóng ngắn?","options":["Phản xạ tốt tầng điện li","Không truyền được trong chân không","Phản xạ tốt mặt đất","Mang năng lượng"],"answer":1,"explain":"Sóng điện từ truyền được trong chân không."},
        {"id":"b2-b-B.12","q":"Ánh sáng đơn sắc λ = 0,75 μm ứng với màu","options":["Lục","Đỏ","Tím","Chàm"],"answer":1,"explain":"0,75 μm là vùng đỏ."},
        {"id":"b2-b-B.13","q":"Sóng điện từ tần số 10^18 Hz là","options":["tia X","tia hồng ngoại","sóng viba","ánh sáng nhìn thấy"],"answer":0,"explain":"Vùng tia X."},
        {"id":"b2-b-B.14","q":"Hai nguồn cùng pha, điều kiện cực đại giao thoa là","options":["d2 - d1 = kλ/2","d2 - d1 = (2k+1)λ/2","d2 - d1 = kλ","d2 - d1 = (2k+1)λ/4"],"answer":2,"explain":"Hiệu đường đi = kλ."},
        {"id":"b2-b-B.15","q":"Giao thoa ánh sáng chứng tỏ ánh sáng","options":["là sóng siêu âm","có tính chất sóng","là sóng dọc","có tính chất hạt"],"answer":1,"explain":"Bằng chứng tính sóng."},
        {"id":"b2-h-H.1","q":"u = 2cos(20πt - 2πx) cm. Tần số f là","options":["15 Hz","10 Hz","5 Hz","20 Hz"],"answer":1,"explain":"f = 20π/(2π) = 10 Hz."},
        {"id":"b2-h-H.2","q":"u = 2cos(40πt - 2πx) mm. Biên độ là","options":["2 mm","4 mm","π mm","40 mm"],"answer":0,"explain":"A = 2 mm."},
        {"id":"b2-h-H.3","q":"Đồ thị Hình 8.1: Biên độ và bước sóng là <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["5 cm; 50 cm","6 cm; 50 cm","5 cm; 30 cm","6 cm; 30 cm"],"answer":0,"explain":"Đọc từ đồ thị: A = 5 cm, λ = 50 cm."},
        {"id":"b2-h-H.4","q":"Khoảng cách ngắn nhất ngược pha 0,4 m => λ là","options":["0,4 m","0,8 m","0,4 cm","0,8 cm"],"answer":1,"explain":"λ = 2·0,4 = 0,8 m."},
        {"id":"b2-h-H.5","q":"u = 6cos(100πt - 4πx) cm. Khoảng cùng pha & ngược pha gần nhất là","options":["1,00 cm và 0,50 cm","0,50 cm và 0,25 cm","0,25 cm và 0,50 cm","100 cm và 4 cm"],"answer":1,"explain":"λ = 0,5 cm => λ/2 = 0,25 cm."},
        {"id":"b2-h-H.6","q":"v = 120 m/s, ngược pha gần nhất 1,2 m => f là","options":["220 Hz","150 Hz","100 Hz","50 Hz"],"answer":3,"explain":"λ = 2,4 m => f = 50 Hz."},
        {"id":"b2-h-H.7","q":"u = Acos(4πt - 0,02πx) cm. Tốc độ v là","options":["100 cm/s","150 cm/s","200 cm/s","50 cm/s"],"answer":2,"explain":"λ = 100 cm, f = 2 Hz => v = 200 cm/s."},
        {"id":"b2-h-H.8","q":"Bước sóng nào thuộc tia hồng ngoại?","options":["7·10^-2 m","7·10^-6 m","7·10^-7 m","7·10^-12 m"],"answer":1,"explain":"Hồng ngoại ~ 10^-6 m."},
        {"id":"b2-h-H.9","q":"f = 100 Hz, 2 cực tiểu liên tiếp cách 4 mm => v là","options":["0,2 m/s","0,4 m/s","0,6 m/s","0,8 m/s"],"answer":3,"explain":"λ = 8 mm => v = 0,8 m/s."},
        {"id":"b2-h-H.10","q":"S1S2 = 9,6 cm, f = 100 Hz, v = 1,2 m/s. Số cực đại trên S1S2 là","options":["17","14","15","8"],"answer":2,"explain":"λ = 1,2 cm => -8 < k < 8 => 15 cực đại."},
        {"id":"b2-h-H.11","q":"Y-âng: a giảm 2, D tăng 2 => i","options":["giảm 4 lần","không đổi","tăng 2 lần","tăng 4 lần"],"answer":3,"explain":"i = λD/a tăng 4 lần."},
        {"id":"b2-h-H.12","q":"Khoảng cách từ vân sáng bậc 3 đến bậc 7 cùng phía là","options":["3i","4i","5i","10i"],"answer":1,"explain":"7i - 3i = 4i."},
        {"id":"b2-h-H.13","q":"a = 5 mm, D = 2 m, 6 vân sáng liên tiếp cách 1,5 mm => λ là","options":["0,625 μm","0,71 μm","0,75 μm","0,69 μm"],"answer":2,"explain":"5i = 1,5 => i = 0,3 mm => λ = 0,75 μm."},
        {"id":"b2-h-H.14","q":"λ1 = 0,4 μm, λ2 = 0,6 μm. Vân sáng bậc 3 của 1 trùng bậc mấy của 2?","options":["bậc 3","bậc 5","bậc 2","bậc 4"],"answer":2,"explain":"3·0,4 = k2·0,6 => k2 = 2."},
        {"id":"b2-h-H.15","q":"Dây 21 cm (1 cố định, 1 tự do), v = 2,8 m/s, 8 bụng => f là","options":["40 Hz","50 Hz","60 Hz","20 Hz"],"answer":1,"explain":"Theo HDG gốc: đáp án B (50 Hz)."},
        {"id":"b2-vd-VD.1","q":"2 đỉnh liên tiếp cách 8,5 m, T = 3,0 s. Tốc độ sóng gần bằng","options":["2,8 m/s","1,41 m/s","25,5 m/s","0,35 m/s"],"answer":0,"explain":"v = 8,5/3 ≈ 2,83 m/s."},
        {"id":"b2-vd-VD.2","q":"80 giọt/phút, 4 gợn liên tiếp cách 13,5 cm => v là","options":["6 cm/s","45 cm/s","350 cm/s","60 cm/s"],"answer":0,"explain":"3λ = 13,5 => λ = 4,5; f = 4/3 => v = 6 cm/s."},
        {"id":"b2-vd-VD.3","q":"v = 2 m/s, M, N ngược pha gần nhất cách 40 cm => f là","options":["0,4 Hz","1,5 Hz","2 Hz","2,5 Hz"],"answer":3,"explain":"λ = 0,8 m => f = 2,5 Hz."},
        {"id":"b2-vd-VD.4","q":"Y-âng: λ = 0,5 μm, a = 1 mm, D = 3 m, bề rộng 12,75 mm. Số vân sáng là","options":["8","9","12","10"],"answer":1,"explain":"i = 1,5 mm; -4,25 ≤ k ≤ 4,25 => 9 vân."},
        {"id":"b2-vd-VD.5","q":"a = 2 mm, D = 1,2 m, λ1 = 500 nm, λ2 = 660 nm. Khoảng cách trùng gần nhất là","options":["9,9 mm","19,8 mm","29,7 mm","4,9 mm"],"answer":0,"explain":"k1/k2 = 33/25 => x = 33·0,3 = 9,9 mm."},
        {"id":"b2-vd-VD.6","q":"Ánh sáng trắng 0,4–0,76 μm, a = 1 mm, D = 1 m, x = 2 mm. Vân tối có λ","options":["0,6; 0,76 μm","0,57; 0,6 μm","0,4; 0,44 μm","0,44; 0,57 μm"],"answer":3,"explain":"k = 3, 4 => ≈ 0,57 μm và 0,44 μm."},
        {"id":"b2-vd-VD.7","q":"Sóng dừng: khoảng cách từ B đến nút thứ 3 là 5 cm => λ là","options":["4 cm","5 cm","8 cm","10 cm"],"answer":0,"explain":"5λ/4 = 5 => λ = 4 cm."},
        {"id":"b2-vd-VD.8","q":"Dây AB = 20 cm (2 nút), f = 20 Hz, v = 100 cm/s. Số bụng và nút là","options":["8 bụng, 9 nút","8 bụng, 8 nút","7 bụng, 8 nút","9 bụng, 8 nút"],"answer":0,"explain":"λ = 5 cm => k = 8 bụng, 9 nút."},
        {"id":"b2-vd-VD.9","q":"S1S2 = 10 cm, T = 0,2 s, v = 25 cm/s. Số cực đại giữa S1, S2 là","options":["4","3","5","7"],"answer":1,"explain":"λ = 5 cm => -2 < k < 2 => 3 cực đại."},
        {"id":"b2-vd-VD.10","q":"O1O2 = 8,5 cm, f = 25 Hz, v = 10 cm/s. Số gợn sóng trên O1O2 là","options":["51","31","21","43"],"answer":3,"explain":"λ = 0,4 cm => 2·21 + 1 = 43."}
      ],
      tf: [
        {"id":"b2-tf-1","stem":"Thuyền 24 dao động/40 s, cao 12 cm, tới bờ 10 m sau 5 s.","items":[{"label":"a","text":"Chu kì dao động của thuyền là 0,6 s","answer":false},{"label":"b","text":"Tốc độ lan truyền của sóng là 6 m/s","answer":false},{"label":"c","text":"Bước sóng là 10/3 m","answer":true},{"label":"d","text":"Biên độ sóng là 12 cm","answer":true}],"explain":"<br>T = 40/24 = 5/3 s; v = 10/5 = 2 m/s; λ = 10/3 m."},
        {"id":"b2-tf-2","stem":"u = 10cos(2πt + 0,01πx) cm.","items":[{"label":"a","text":"Chu kì 1 s","answer":true},{"label":"b","text":"Biên độ 10 m","answer":false},{"label":"c","text":"Bước sóng 2 m","answer":true},{"label":"d","text":"Tại x = 50 cm, t = 4 s thì u = 10 cm","answer":false}],"explain":"<br>A = 10 cm; λ = 200 cm = 2 m; u(50,4) = 0."},
        {"id":"b2-tf-3","stem":"Đồ thị Hình 14.2. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","items":[{"label":"a","text":"Bước sóng 50 cm","answer":true},{"label":"b","text":"T = 1 s => f = 1 Hz","answer":true},{"label":"c","text":"T = 1 s => v = 50 m/s","answer":false},{"label":"d","text":"f' = 5 Hz => λ' = 25 cm","answer":false}],"explain":"<br>v = 50 cm/s; λ' = 10 cm."},
        {"id":"b2-tf-4","stem":"Dây A = 3,6 cm, f = 1 Hz, 6 m/6 s, đầu O từ VTCB chiều dương.","items":[{"label":"a","text":"v = 1 m/s","answer":true},{"label":"b","text":"λ = 1 m","answer":true},{"label":"c","text":"u0 = 3,6cos(2πt + π/2) cm","answer":false},{"label":"d","text":"uM(2,5 m; 2 s) = 3,6 cm","answer":false}],"explain":"<br>φ0 = -π/2; uM = 0."},
        {"id":"b2-tf-5","stem":"12 dao động/20 s, cao 15 cm, 12 m/6 s.","items":[{"label":"a","text":"Chu kì ≈ 1,7 s","answer":true},{"label":"b","text":"v = 2 m/s","answer":true},{"label":"c","text":"λ = 4 m","answer":false},{"label":"d","text":"Biên độ 15 m","answer":false}],"explain":"<br>λ = 10/3 ≈ 3,3 m; A = 15 cm."},
        {"id":"b2-tf-6","stem":"u = 6cos(4πt - 0,02πx) cm.","items":[{"label":"a","text":"A = 6 cm","answer":true},{"label":"b","text":"λ = 100 cm","answer":true},{"label":"c","text":"v = 200 cm/s","answer":true},{"label":"d","text":"x = 25 cm, t = 4 s => u = 6 cm","answer":false}],"explain":"<br>u = 0."}
      ],
      sa: [
        {"id":"b2-s-1","q":"f = 100 Hz, 2 cực tiểu liên tiếp cách 4 mm. Bước sóng λ (mm)?","answer":"8","unit":"mm","explain":"λ = 2·4 = 8 mm."},
        {"id":"b2-s-2","q":"Cho f = 100 Hz, 2 cực tiểu liên tiếp cách 4 mm. Tốc độ sóng (m/s) ở dữ liệu Câu 1?","answer":"0,8","unit":"m/s","explain":"v = 0,008·100 = 0,8 m/s."},
        {"id":"b2-s-3","q":"f = 10 Hz, v = 40 cm/s. Bước sóng λ (cm)?","answer":"4","unit":"cm","explain":"λ = 40/10 = 4 cm."},
        {"id":"b2-s-4","q":"Cho f = 10 Hz, v = 40 cm/s. Khoảng cách AB cùng pha có 2 điểm ngược pha giữa chúng (m)?","answer":"0,08","unit":"m","explain":"2λ = 8 cm = 0,08 m."},
        {"id":"b2-s-5","q":"a = 5 mm, D = 2 m, 6 vân sáng liên tiếp 1,5 mm. Khoảng vân i (mm)?","answer":"0,3","unit":"mm","explain":"5i = 1,5 => 0,3 mm."},
        {"id":"b2-s-6","q":"Cho a = 5 mm, D = 2 m, 6 vân sáng liên tiếp cách nhau 1,5 mm. Bước sóng λ (μm) ở dữ liệu Câu 5?","answer":"0,75","unit":"μm","explain":"λ = 5·0,3/2 = 0,75 μm."}
      ]
    },
    {
      id: 'ly-bai3', tabLabel: 'Bài 3', title: 'Bài 3 – Sóng cơ – Đề 02', subtitle: '18 trắc nghiệm • 4 đúng–sai • 6 trả lời ngắn',
      mcq: [
        {"id":"b3-i-I.1","q":"Tốc độ truyền sóng phụ thuộc vào","options":["năng lượng sóng","tần số","môi trường truyền sóng","bước sóng"],"answer":2,"explain":"Bản chất môi trường."},
        {"id":"b3-i-I.2","q":"Phương trình sóng có dạng","options":["x = Acos(ωt+φ)","u = Acosω(t - x/v)","u = Acos2π(t/T - x/λ)","u = Acosω(t/T + φ)"],"answer":2,"explain":"Chuẩn 2π(t/T - x/λ)."},
        {"id":"b3-i-I.3","q":"f = 120 Hz, v = 60 m/s => λ","options":["1,0 m","2,0 m","0,5 m","0,25 m"],"answer":2,"explain":"λ = 0,5 m."},
        {"id":"b3-i-I.4","q":"Khoảng cách vân sáng bậc 4 đến bậc 10 cùng phía","options":["6,5i","6i","10i","4i"],"answer":1,"explain":"6i."},
        {"id":"b3-i-I.5","q":"u = 4cos(240t - 80x) cm => v","options":["6 cm/s","4,0 cm/s","0,33 m/s","3,0 cm/s"],"answer":3,"explain":"v = 3,0 cm/s."},
        {"id":"b3-i-I.6","q":"v = 200 m/s, λ = 4 m => T","options":["0,02 s","50 s","1,25 s","0,2 s"],"answer":0,"explain":"T = 0,02 s."},
        {"id":"b3-i-I.7","q":"f = 100 Hz, 7 gợn lồi liên tiếp cách 3 cm => v","options":["50 cm/s","50 m/s","5 cm/s","0,5 cm/s"],"answer":0,"explain":"6λ = 3 => λ = 0,5 cm => v = 50 cm/s."},
        {"id":"b3-i-I.8","q":"Hai điểm cách nhau 1 bước sóng dao động","options":["ngược pha","cùng pha","lệch π/2","lệch π/4"],"answer":1,"explain":"Cùng pha."},
        {"id":"b3-i-I.9","q":"T = 2 s, v = 1 m/s => ngược pha gần nhất","options":["0,5 m","1,0 m","2,0 m","2,5 m"],"answer":1,"explain":"1,0 m."},
        {"id":"b3-i-I.10","q":"T = 2 s, v = 1 m/s => cùng pha gần nhất","options":["0,5 m","1,0 m","2,0 m","2,5 m"],"answer":2,"explain":"2,0 m."},
        {"id":"b3-i-I.11","q":"T = 10 s, v = 0,2 m/s => vuông pha gần nhất","options":["1 m","1,5 m","2 m","0,5 m"],"answer":3,"explain":"λ/4 = 0,5 m."},
        {"id":"b3-i-I.12","q":"u = u0cos(20πt - πx/10) cm => v","options":["2 m/s","4 m/s","1 m/s","3 m/s"],"answer":0,"explain":"2 m/s."},
        {"id":"b3-i-I.13","q":"AB = 47 cm, λ = 3 cm, cùng pha. Số điểm đứng yên","options":["32","30","16","15"],"answer":0,"explain":"32 điểm."},
        {"id":"b3-i-I.14","q":"AB = 7 cm, ngược pha, f = 40 Hz, v = 60 cm/s. Số cực đại","options":["7","8","10","9"],"answer":2,"explain":"10 điểm."},
        {"id":"b3-i-I.15","q":"Giao thoa ánh sáng cần hai nguồn","options":["đơn sắc","cùng màu","kết hợp","cùng cường độ"],"answer":2,"explain":"Nguồn kết hợp."},
        {"id":"b3-i-I.16","q":"Tăng cường lẫn nhau khi hiệu đường đi bằng","options":["(k-0,5)λ","0","(k+0,25)λ","kλ"],"answer":3,"explain":"d2 - d1 = kλ."},
        {"id":"b3-i-I.17","q":"Vân tối khi hiệu pha bằng","options":["chẵn π/2","lẻ π/2","chẵn π","lẻ π"],"answer":3,"explain":"Số lẻ lần π."},
        {"id":"b3-i-I.18","q":"Giữa P (sáng) và Q (tối) cách 9 mm có 5 vân sáng. Vân tối thứ 2 cách tâm","options":["0,5·10^-3 m","5·10^-3 m","3·10^-3 m","0,3·10^-3 m"],"answer":2,"explain":"4,5i = 9 => i = 2 mm => 1,5i = 3 mm."}
      ],
      tf: [
        {"id":"b3-tf-1","stem":"Sóng truyền M→O→N, v = 18 m/s, MN = 3 m, u0 = 5cos(4πt - π/6) cm.","items":[{"label":"a","text":"f = 2 Hz","answer":true},{"label":"b","text":"A = 5 cm","answer":true},{"label":"c","text":"λ = 10 m","answer":false},{"label":"d","text":"uM = 5cos(4πt + π/6) cm","answer":true}],"explain":"<br>λ = 9 m."},
        {"id":"b3-tf-2","stem":"Dây AB = 100 cm, f = 20 Hz, v = 20 m/s, 2 nút đầu.","items":[{"label":"a","text":"T = 0,05 s","answer":true},{"label":"b","text":"λ = 1 cm","answer":false},{"label":"c","text":"Kể cả A, B có 5 nút","answer":false},{"label":"d","text":"Kể cả A, B có 2 bụng","answer":true}],"explain":"<br>λ = 1 m; k = 2."},
        {"id":"b3-tf-3","stem":"Dây 2 đầu cố định, 5 bụng, f = 50 Hz, v = 16 m/s.","items":[{"label":"a","text":"T = 0,02 s","answer":true},{"label":"b","text":"λ = 800 cm","answer":false},{"label":"c","text":"Có 5 nút sóng","answer":false},{"label":"d","text":"l = 0,8 m","answer":true}],"explain":"<br>λ = 0,32 m; 6 nút."},
        {"id":"b3-tf-4","stem":"Lá nhô 9 lần/2 s, 2 đỉnh cách 24 cm.","items":[{"label":"a","text":"T = 4,5 s","answer":false},{"label":"b","text":"λ = 24 cm","answer":true},{"label":"c","text":"f = 4,5 Hz","answer":true},{"label":"d","text":"v = 108 cm/s","answer":true}],"explain":"<br>T = 2/9 s; f = 4,5 Hz; v = 108 cm/s."}
      ],
      sa: [
        {"id":"b3-s-1","q":"f = 100 Hz, 5 nút liên tiếp cách 1 m. Bước sóng λ (m)?","answer":"0,5","unit":"m","explain":"4(λ/2) = 1 => λ = 0,5 m."},
        {"id":"b3-s-2","q":"Cho f = 100 Hz, 5 nút liên tiếp cách 1 m. Tốc độ v (m/s)?","answer":"50","unit":"m/s","explain":"v = 0,5·100 = 50 m/s."},
        {"id":"b3-s-3","q":"T = 0,5 s, 2 gợn cách 20 cm. Bước sóng (m)?","answer":"0,2","unit":"m","explain":"0,2 m."},
        {"id":"b3-s-4","q":"Cho T = 0,5 s, 2 gợn liên tiếp cách 20 cm. Tốc độ v (m/s)?","answer":"0,4","unit":"m/s","explain":"0,2/0,5 = 0,4 m/s."},
        {"id":"b3-s-5","q":"AB = 20 cm, u = 2cos(50πt), v = 1,5 m/s. Số cực đại trên AB?","answer":"7","unit":"","explain":"λ = 6 cm => -3,3 < k < 3,3 => 7."},
        {"id":"b3-s-6","q":"Cho AB = 20 cm, u = 2cos(50πt), v = 1,5 m/s. Số điểm đứng yên trên AB?","answer":"6","unit":"","explain":"6 điểm."}
      ]
    },
    {
      id: 'ly-bai4', tabLabel: 'Bài 4', title: 'Bài 4 – Đề 1 – Dao động', subtitle: '18 trắc nghiệm • 4 đúng–sai • 4 trả lời ngắn',
      mcq: [
        {"id":"b4-i-I.1","q":"Thứ nguyên của ω là","options":["A","rad/s","ωt+φ","T"],"answer":1,"explain":"rad/s."},
        {"id":"b4-i-I.2","q":"Đại lượng không có giá trị âm","options":["Pha","Pha ban đầu","Li độ","Biên độ"],"answer":3,"explain":"A > 0."},
        {"id":"b4-i-I.3","q":"x = 6cos(4πt) cm => A","options":["4 cm","6 cm","-6 cm","12 m"],"answer":1,"explain":"6 cm."},
        {"id":"b4-i-I.4","q":"x = 5cos(2πt) cm => T","options":["1 s","2 s","0,5 s","1,5 s"],"answer":0,"explain":"1 s."},
        {"id":"b4-i-I.5","q":"Đồ thị Hình 1.3: Biên độ <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["-5 cm","5 cm","10 cm","-10 cm"],"answer":1,"explain":"5 cm."},
        {"id":"b4-i-I.6","q":"Đồ thị Hình 1.3: Pha ban đầu <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["0,5π","-0,5π","0,25π","π"],"answer":1,"explain":"-0,5π rad."},
        {"id":"b4-i-I.7","q":"Đồ thị Hình 1.3: Tần số <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["0,2 Hz","0,1 Hz","5 Hz","10 Hz"],"answer":1,"explain":"T = 10 s => f = 0,1 Hz."},
        {"id":"b4-i-I.8","q":"20 dao động trong 20 s => f","options":["0,5 Hz","0,05 Hz","2 Hz","1 Hz"],"answer":3,"explain":"1 Hz."},
        {"id":"b4-i-I.9","q":"x = 5cos(8πt - π/4) cm => φ0","options":["-π/4","π/4","8π","8πt - π/4"],"answer":0,"explain":"-π/4."},
        {"id":"b4-i-I.10","q":"(ωt + φ) gọi là","options":["biên độ","tần số góc","pha dao động","chu kì"],"answer":2,"explain":"Pha dao động."},
        {"id":"b4-i-I.11","q":"x = Acos(20t), t = 2 s => pha","options":["10 rad","40 rad","5 rad","20 rad"],"answer":1,"explain":"40 rad."},
        {"id":"b4-i-I.12","q":"x = 6cos(4πt) cm => f","options":["6 Hz","4 Hz","2 Hz","0,5 Hz"],"answer":2,"explain":"2 Hz."},
        {"id":"b4-i-I.13","q":"x = 2cos(2πt - π/6) cm, t = 0,25 s => x","options":["1 cm","1,5 cm","0,5 cm","-1 cm"],"answer":0,"explain":"2cos(π/3) = 1 cm."},
        {"id":"b4-i-I.14","q":"x = 3cos(πt + π/2), t = 1 s => pha","options":["π","2π","1,5π","0,5π"],"answer":2,"explain":"1,5π rad."},
        {"id":"b4-i-I.15","q":"Đồ thị x-t (0,2 s nửa chu kì): phương trình <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["4cos(5πt - π/2)","8cos(10πt + π/2)","4cos(5πt + π/2)","8cos(10πt - π/2)"],"answer":0,"explain":"T = 0,4 s => ω = 5π, φ = -π/2."},
        {"id":"b4-i-I.16","q":"Hình 1.3 (câu 16): Biên độ <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["-5 cm","5 cm","10 cm","-10 cm"],"answer":2,"explain":"10 cm."},
        {"id":"b4-i-I.17","q":"Hình 1.3 (câu 17): Pha ban đầu <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["0,5π","-0,5π","0,25π","π"],"answer":1,"explain":"-0,5π rad."},
        {"id":"b4-i-I.18","q":"Hình 1.3 (câu 18): Tần số <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","options":["0,2 Hz","0,5 Hz","1 Hz","2 Hz"],"answer":1,"explain":"T = 2 s => f = 0,5 Hz."}
      ],
      tf: [
        {"id":"b4-tf-1","stem":"Đồ thị x-t (A = 10 cm, nửa chu kì 1 s). <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","items":[{"label":"a","text":"A = 10 cm","answer":true},{"label":"b","text":"T = 1 s","answer":false},{"label":"c","text":"φ0 = 0,5 rad","answer":false},{"label":"d","text":"t = 1,5 s ở biên","answer":true}],"explain":"<br>T = 2 s; φ0 = -0,5π rad."},
        {"id":"b4-tf-2","stem":"x = 5cos(10πt) cm.","items":[{"label":"a","text":"φ0 = 10π rad","answer":false},{"label":"b","text":"f = 5 Hz","answer":true},{"label":"c","text":"t = 0,075 s => pha 3π/4 rad","answer":true},{"label":"d","text":"t = 0,075 s => x = -2,5√2 cm","answer":true}],"explain":"<br>φ0 = 0."},
        {"id":"b4-tf-3","stem":"Đồ thị x1, x2. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","items":[{"label":"a","text":"A1 = 20 cm","answer":true},{"label":"b","text":"T2 = 0,8 s","answer":true},{"label":"c","text":"φ1 = 0,5 rad","answer":false},{"label":"d","text":"Δφ = π rad","answer":false}],"explain":"<br>Δφ = 0,5π rad."},
        {"id":"b4-tf-4","stem":"Phát biểu về dao động điều hòa.","items":[{"label":"a","text":"T là thời gian 1 dao động","answer":true},{"label":"b","text":"φ0 cho biết trạng thái ở mọi thời điểm","answer":false},{"label":"c","text":"Đồ thị là đường hình sin","answer":true},{"label":"d","text":"A, T, f, ω không phụ thuộc thời điểm","answer":true}],"explain":"<br>φ0 chỉ cho biết tại t = 0."}
      ],
      sa: [
        {"id":"b4-s-1","q":"Nhịp tim 90 nhịp/phút. Tần số (Hz)?","answer":"1,5","unit":"Hz","explain":"90/60 = 1,5 Hz."},
        {"id":"b4-s-2","q":"T = 120 ms. Tần số (Hz, làm tròn 2 số thập phân)?","answer":"8,33","unit":"Hz","explain":"1/0,12 ≈ 8,33 Hz."},
        {"id":"b4-s-3","q":"x = 2cos(πt/2 - π/2) cm, t = 4 s. Pha dao động (rad, làm tròn 2 số)?","answer":"4,71","unit":"rad","explain":"3π/2 ≈ 4,71 rad."},
        {"id":"b4-s-4","q":"x = 6cos(4πt + π/3) cm, t = 1/3 s. Li độ (cm)?","answer":"3","unit":"cm","explain":"6·(1/2) = 3 cm."}
      ]
    },
    {
      id: 'ly-bai5', tabLabel: 'Bài 5', title: 'Bài 5 – Nâng cao', subtitle: '11 tự luận',
      essay: [
        {"id":"b5-1","q":"m = 1 kg, k = 50 N/m, v = 0,2 m/s, a = -√3 m/s². Tính cơ năng W.","answerHtml":"<b>Lời giải:</b> W = (ma)²/(2k) + mv²/2 = 0,05 J.","maxScore":1},
        {"id":"b5-2","q":"m = 0,2 kg, k = 20 N/m, v_tb 1 chu kì = 160/π cm/s. Tính W.","answerHtml":"<b>Lời giải:</b> A = 8 cm => W = 0,064 J.","maxScore":1},
        {"id":"b5-3","q":"k = 100 N/m, Wđ1 = 0,01 J tại x1 = 1 cm. Tìm x2 khi Wđ2 = 0,005 J.","answerHtml":"<b>Lời giải:</b> W = 0,015 J => x2² = (W - Wđ2)·2/k. Suy ra x2 = ±√2 cm ≈ ±1,41 cm.","maxScore":1},
        {"id":"b5-4","q":"k = 20 N/m, T = 2 s, π² = 10. Tìm Wđ khi x = 3π cm.","answerHtml":"<b>Lời giải:</b> Wđ = W - Wt (theo dữ liệu gốc Wđ ≈ 0,03 J).","maxScore":1},
        {"id":"b5-5","q":"T = 2 s, t = 0 có Wđ = Wt lần 1. Sau bao lâu Wđ = Wt lần 2?","answerHtml":"<b>Lời giải:</b> Δt = T/4 = 0,5 s.","maxScore":1},
        {"id":"b5-6","q":"Hình 7.5 (Wđ - t, m = 0,4 kg, π² = 10): Viết phương trình dao động. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> T = 1 s, A = 5 cm, φ = -π/3 => x = 5cos(2πt - π/3) cm.","maxScore":1},
        {"id":"b5-7","q":"Đồ thị Wđ - t (W = 2 J, t = 0,25 s => Wđ = 1 J): Tìm t0 khi Wđ0 = 1,6 J. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> T = 2 s, x0 = -A/√5 => t0 ≈ 0,648 s.","maxScore":1},
        {"id":"b5-8","q":"Đồ thị Wđ - t (m = 200 g, π² = 10): Phương trình dao động. <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> A = 4 hoặc 5 cm tùy gốc đồ thị; ω = 4π rad/s.","maxScore":1},
        {"id":"b5-9","q":"Đồ thị (a - v): v_max = 6π cm/s, a_max = 4π² cm/s². S_min trong 2,5 s?","answerHtml":"<b>Lời giải:</b> S_min = 27 cm.","maxScore":1},
        {"id":"b5-10","q":"Đồ thị (v - t): Viết phương trình li độ x(t). <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> v_max = 8 cm/s, ω = 65π/6 rad/s.","maxScore":1},
        {"id":"b5-11","q":"Đồ thị (a - t): a_max = 25π² cm/s², T/2 = 1,2 s. Viết phương trình v(t). <i>(⚠️ Cần hình/dữ kiện gốc, chưa có trong file)</i>","answerHtml":"<b>Lời giải:</b> ω = 5π/6 rad/s; v = 30πcos(5πt/6 + π/3) cm/s.","maxScore":1}
      ]
    }
  ],
  flashcards: [],
  summaries: [],
  customTabs: []
};

