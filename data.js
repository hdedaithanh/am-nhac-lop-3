/**
 * Âm Nhạc Lớp 3 - Ngân hàng câu hỏi chuẩn SGK (GDPT 2018)
 * Bao gồm Học kỳ 1, Học kỳ 2, Đề ôn thi HK1, 3 mức độ (Dễ, Bình thường, Khó) và 4 đáp án A, B, C, D.
 */

window.AmNhacLop3Data = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  const recentKeys = new Set();
  function rememberKey(key) {
    recentKeys.add(key);
    if (recentKeys.size > 60) {
      const first = recentKeys.values().next().value;
      recentKeys.delete(first);
    }
  }

  function buildShuffledQuestion(raw) {
    const correctStr = raw.options[raw.correctIndex];
    const shuffled = shuffle(raw.options);
    return {
      ...raw,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctStr),
    };
  }

  const NOTES = [
    { name: "Đô (C)", short: "Đô", freq: 261.63, y: 100, ledger: true },
    { name: "Rê (D)", short: "Rê", freq: 293.66, y: 92, ledger: false },
    { name: "Mi (E)", short: "Mi", freq: 329.63, y: 84, ledger: false },
    { name: "Pha (F)", short: "Pha", freq: 349.23, y: 76, ledger: false },
    { name: "Son (G)", short: "Son", freq: 392.0, y: 68, ledger: false },
    { name: "La (A)", short: "La", freq: 440.0, y: 60, ledger: false },
    { name: "Si (B)", short: "Si", freq: 493.88, y: 52, ledger: false },
    { name: "Đô cao (C')", short: "Đô'", freq: 523.25, y: 44, ledger: false },
  ];

  function renderStaffSVG(noteObj) {
    const lines = [20, 36, 52, 68, 84]
      .map((y) => `<line x1="20" y1="${y}" x2="280" y2="${y}" stroke="#334155" stroke-width="2"/>`)
      .join("");
    const ledger = noteObj.ledger
      ? `<line x1="142" y1="${noteObj.y}" x2="188" y2="${noteObj.y}" stroke="#334155" stroke-width="2.5"/>`
      : "";
    return `
      <svg viewBox="0 0 300 120" width="280" height="112" role="img" aria-label="Khuông nhạc">
        <rect x="4" y="4" width="292" height="112" rx="12" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
        ${lines}
        <text x="32" y="78" font-size="62" fill="#7C3AED">𝄞</text>
        ${ledger}
        <ellipse cx="165" cy="${noteObj.y}" rx="12" ry="8.5" transform="rotate(-15 165 ${noteObj.y})" fill="#1D4ED8"/>
        <line x1="176" y1="${noteObj.y}" x2="176" y2="${noteObj.y - 42}" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderThemeCardSVG(emoji, title, subtitle, bg, border, textColor) {
    return `
      <svg viewBox="0 0 320 88" width="300" height="82" role="img" aria-label="${title}">
        <rect x="6" y="8" width="308" height="72" rx="14" fill="${bg}" stroke="${border}" stroke-width="2"/>
        <text x="38" y="54" text-anchor="middle" font-size="32">${emoji}</text>
        <text x="72" y="38" font-size="14" font-weight="800" fill="${textColor}">${title}</text>
        <text x="72" y="60" font-size="13" font-weight="600" fill="#475569">${subtitle}</text>
      </svg>
    `;
  }

  function genDynamicNoteStaff() {
    const idx = Math.floor(Math.random() * NOTES.length);
    const note = NOTES[idx];
    const others = shuffle(NOTES.filter((_, i) => i !== idx)).slice(0, 3);
    const posDesc = [
      "nằm ở dòng kẻ phụ thứ nhất dưới khuông nhạc",
      "nằm ở khe dưới dòng kẻ thứ nhất",
      "nằm trên dòng kẻ thứ nhất",
      "nằm ở khe thứ nhất",
      "nằm trên dòng kẻ thứ hai",
      "nằm ở khe thứ hai",
      "nằm trên dòng kẻ thứ ba",
      "nằm ở khe thứ ba",
    ];
    return buildShuffledQuestion({
      prompt: "Quan sát khuông nhạc bên dưới, đây là nốt nhạc nào?",
      svg: renderStaffSVG(note),
      playNotes: [note.freq],
      options: [note.name, others[0].name, others[1].name, others[2].name],
      correctIndex: 0,
      explanation: `Nốt ${note.name} ${posDesc[idx]}.`,
    });
  }

  // ===== 1. HK1 - KHUÔNG NHẠC, NỐT NHẠC & NHỊP ĐIỆU =====
  const TOPIC1_BANK = {
    easy: [
      {
        prompt: "Nốt Đô cao (Đô') trên khuông nhạc khóa Sol nằm ở vị trí nào?",
        svg: renderStaffSVG(NOTES[7]),
        playNotes: [NOTES[7].freq],
        options: ["Khe thứ ba (từ dưới lên)", "Dòng kẻ thứ nhất", "Khe thứ nhất", "Dòng kẻ phụ dưới"],
        correctIndex: 0,
        explanation: "Nốt Đô cao (Đô') nằm ở khe thứ ba của khuông nhạc khóa Sol.",
      },
      {
        prompt: "Trong một ô nhịp 2/4 có tổng cộng mấy phách?",
        options: ["2 phách", "3 phách", "4 phách", "1 phách"],
        correctIndex: 0,
        explanation: "Nhịp 2/4 có 2 phách trong mỗi ô nhịp, mỗi phách ứng với 1 nốt đen.",
      },
      {
        prompt: "Nốt trắng (2 phách) cộng với nốt đen (1 phách) có tổng độ dài bằng mấy phách?",
        options: ["3 phách", "2 phách", "4 phách", "5 phách"],
        correctIndex: 0,
        explanation: "2 phách + 1 phách = 3 phách.",
      },
    ],
    normal: [
      {
        prompt: "Ký hiệu \"4 nốt móc đơn\" ghép thành 2 chùm đơn có tổng độ dài bằng mấy nốt đen?",
        options: ["2 nốt đen", "1 nốt đen", "3 nốt đen", "4 nốt đen"],
        correctIndex: 0,
        explanation: "Mỗi 2 nốt móc đơn bằng 1 nốt đen, vậy 4 nốt móc đơn bằng 2 nốt đen.",
      },
      {
        prompt: "Trong bài đọc nhạc lớp 3, nốt nào nằm trên dòng kẻ thứ hai (nơi bắt đầu của khóa Sol)?",
        svg: renderStaffSVG(NOTES[4]),
        playNotes: [NOTES[4].freq],
        options: ["Nốt Son", "Nốt Pha", "Nốt La", "Nốt Si"],
        correctIndex: 0,
        explanation: "Dòng kẻ thứ hai là vị trí của nốt Son.",
      },
      {
        prompt: "Cặp nốt nào sau đây đứng ở hai KHE liên tiếp nhau (Khe 1 và Khe 2)?",
        options: ["Pha và La", "Mi và Son", "Đô và Rê", "Son và Si"],
        correctIndex: 0,
        explanation: "Khe 1 là nốt Pha, Khe 2 là nốt La.",
      },
    ],
    hard: [
      {
        prompt: "Trong một ô nhịp 3/4, nhóm hình nốt nào dưới đây có tổng độ dài ĐÚNG bằng 3 phách?",
        options: [
          "1 nốt trắng + 2 nốt móc đơn",
          "1 nốt tròn",
          "2 nốt trắng",
          "2 nốt đen",
        ],
        correctIndex: 0,
        explanation: "1 nốt trắng (2 phách) + 2 nốt móc đơn (1 phách) = 3 phách.",
      },
      {
        prompt: "Nghe chuỗi 4 nốt đi lên theo gam Đô trưởng (Đô - Mi - Son - Đô'):",
        playNotes: [261.63, 329.63, 392.0, 523.25],
        options: [
          "Đô - Mi - Son - Đô'",
          "Đô - Rê - Mi - Pha",
          "Đô' - Son - Mi - Đô",
          "Rê - Pha - La - Đô'",
        ],
        correctIndex: 0,
        explanation: "Đây là hợp âm rải Đô trưởng đi lên: Đô - Mi - Son - Đô'.",
      },
      {
        prompt: "Tên chữ cái quốc tế của 4 nốt \"Pha - Son - La - Si\" lần lượt là:",
        options: ["F - G - A - B", "C - D - E - F", "G - A - B - C", "D - E - F - G"],
        correctIndex: 0,
        explanation: "F = Pha, G = Son, A = La, B = Si.",
      },
    ],
  };

  // ===== 2. HK1 - BÀI HÁT & NGHE NHẠC (HỌC KỲ 1) =====
  const TOPIC2_BANK = {
    easy: [
      {
        prompt: "Bài hát \"Múa lân\" (Chủ đề 1 - Lễ hội âm thanh) mang không khí như thế nào?",
        svg: renderThemeCardSVG("🦁", "Âm nhạc Lớp 3 - HK1", "Múa lân • Quốc ca • Vui đến trường • Khúc nhạc trên nương xa", "#FEF2F2", "#FCA5A5", "#991B1B"),
        options: ["Rộn ràng, vui tươi như ngày hội Trung thu", "Buồn bã, chậm rãi", "Êm dịu như hát ru", "U buồn, trầm lắng"],
        correctIndex: 0,
        explanation: "\"Múa lân\" có tiết tấu rộn ràng, gợi không khí lễ hội rước đèn, múa lân.",
      },
      {
        prompt: "Bài hát \"Quốc ca Việt Nam\" (Chủ đề 2 - Em yêu Tổ quốc Việt Nam) do nhạc sĩ nào sáng tác?",
        options: ["Văn Cao", "Phạm Tuyên", "Hoàng Vân", "Nguyễn Ngọc Thiện"],
        correctIndex: 0,
        explanation: "Nhạc sĩ Văn Cao sáng tác bài \"Tiến quân ca\" (Quốc ca Việt Nam).",
      },
      {
        prompt: "Bài hát \"Vui đến trường\" (Chủ đề 3) thể hiện tình cảm gì của các bạn nhỏ?",
        options: [
          "Niềm vui phấn khởi khi được đi học gặp thầy cô, bạn bè",
          "Nỗi buồn khi phải chia tay trường",
          "Cảnh đi tắm biển mùa hè",
          "Niềm vui ngày Tết Nguyên đán",
        ],
        correctIndex: 0,
        explanation: "\"Vui đến trường\" ca ngợi niềm vui háo hức mỗi ngày tới lớp.",
      },
    ],
    normal: [
      {
        prompt: "Bài hát \"Đi học\" (nhạc Bùi Đình Thảo, thơ Minh Chính) được nghe trong Chủ đề 3 có câu mở đầu quen thuộc nào?",
        options: [
          "Hôm qua em tới trường, mẹ dắt tay từng bước...",
          "Em yêu trường em với bao bạn thân...",
          "Cùng nhau múa xung quanh vòng...",
          "Mùa xuân ơi, mùa xuân đã về...",
        ],
        correctIndex: 0,
        explanation: "\"Hôm qua em tới trường...\" là câu hát mở đầu nổi tiếng của bài \"Đi học\".",
      },
      {
        prompt: "Bài hát \"Khúc nhạc trên nương xa\" (Chủ đề 4) mang âm hưởng của vùng nào?",
        options: ["Âm hưởng dân ca miền núi phía Bắc", "Nhạc đồng quê châu Âu", "Nhạc hành khúc quân đội", "Nhạc điện tử hiện đại"],
        correctIndex: 0,
        explanation: "Bài hát có giai điệu mang âm hưởng dân ca vùng núi Tây Bắc/miền núi.",
      },
      {
        prompt: "Tác phẩm \"Ca ngợi Tổ quốc\" được nghe trong Chủ đề 2 là sáng tác của nhạc sĩ nào?",
        options: ["Hồ Bắc", "Văn Cao", "Lưu Hữu Phước", "Trịnh Công Sơn"],
        correctIndex: 0,
        explanation: "Nhạc sĩ Hồ Bắc là tác giả bài hát nổi tiếng \"Ca ngợi Tổ quốc\".",
      },
    ],
    hard: [
      {
        prompt: "Trong Chủ đề 4 (Em yêu làn điệu dân ca), tác phẩm \"Suối đàn t'rưng\" được biểu diễn chủ yếu bằng nhạc cụ nào?",
        options: ["Đàn T'rưng (Tây Nguyên)", "Đàn Pi-a-nô", "Kèn Sắc-xô-phôn", "Đàn Vi-ô-lông"],
        correctIndex: 0,
        explanation: "\"Suối đàn t'rưng\" là tác phẩm hòa tấu/độc tấu nổi tiếng tôn vinh tiếng đàn T'rưng.",
      },
      {
        prompt: "Đặc điểm chung của \"Những khúc hát ru\" trong âm nhạc dân tộc Việt Nam là gì?",
        options: [
          "Nhịp điệu chậm rãi, giai điệu êm ái, nhẹ nhàng đầy tình yêu thương của mẹ",
          "Tiết tấu thật nhanh và mạnh mẽ",
          "Hát thật to như hành khúc",
          "Chỉ dùng trống lớn đệm theo",
        ],
        correctIndex: 0,
        explanation: "Hát ru có giai điệu ngọt ngào, nhẹ nhàng đưa em bé vào giấc ngủ.",
      },
      {
        prompt: "Khi hát Quốc ca Việt Nam, điều nào sau đây là SAI?",
        options: [
          "Vừa hát vừa đùa nghịch với bạn bên cạnh",
          "Đứng nghiêm trang, mắt hướng về Quốc kỳ",
          "Hát rõ lời, đúng giai điệu và sắc thái trang nghiêm",
          "Giữ trật tự trong suốt lễ chào cờ",
        ],
        correctIndex: 0,
        explanation: "Hát Quốc ca cần tuyệt đối nghiêm trang, tôn kính.",
      },
    ],
  };

  // ===== 3. HK1 - NHẠC CỤ & THƯỜNG THỨC ÂM NHẠC =====
  const TOPIC3_BANK = {
    easy: [
      {
        prompt: "Nhạc cụ \"Ma-ra-cát\" (Maracas) trong Chủ đề 2 tạo ra âm thanh bằng cách nào?",
        svg: renderThemeCardSVG("🪇", "Nhạc cụ lớp 3 - HK1", "Ma-ra-cát (Maracas) • Dàn trống dân tộc • Đàn T'rưng", "#FFFBEB", "#FCD34D", "#B45309"),
        options: [
          "Cầm tay lắc để các hạt bên trong va vào thành vỏ kêu rào rào",
          "Thổi hơi vào ống",
          "Gảy dây đàn",
          "Bấm phím đàn",
        ],
        correctIndex: 0,
        explanation: "Ma-ra-cát là nhạc cụ gõ lắc tay, bên trong có các hạt nhỏ tạo tiếng rào rào vui tai.",
      },
      {
        prompt: "\"Dàn trống dân tộc\" thường xuất hiện trong các dịp nào?",
        options: [
          "Lễ hội truyền thống, múa lân, rước đèn, chèo, tuồng",
          "Trong phòng ngủ buổi tối",
          "Khi đọc sách ở thư viện",
          "Trong giờ ngủ trưa",
        ],
        correctIndex: 0,
        explanation: "Dàn trống dân tộc tạo không khí tưng bừng trong các lễ hội và sân khấu truyền thống.",
      },
      {
        prompt: "Nhạc cụ nào dưới đây KHÔNG thuộc bộ gõ?",
        options: ["Sáo trúc", "Trống cái", "Ma-ra-cát", "Thanh phách"],
        correctIndex: 0,
        explanation: "Sáo trúc thuộc bộ hơi (thổi); trống, ma-ra-cát, thanh phách thuộc bộ gõ.",
      },
    ],
    normal: [
      {
        prompt: "Trong dàn trống dân tộc, chiếc trống có kích thước lớn nhất, tiếng vang trầm hùng gọi là gì?",
        options: ["Trống cái", "Trống cơm", "Trống bỏi", "Song loan"],
        correctIndex: 0,
        explanation: "Trống cái có mặt trống lớn, tạo âm thanh trầm vang giữ nhịp cho cả dàn nhạc.",
      },
      {
        prompt: "Khi dùng Ma-ra-cát đệm cho bài hát nhịp 2/4, ta thường lắc nhạc cụ như thế nào?",
        options: [
          "Lắc đều đặn theo phách hoặc theo hình tiết tấu của bài",
          "Lắc liên tục thật nhanh không theo nhịp",
          "Chỉ giữ yên không lắc",
          "Gõ mạnh xuống đất",
        ],
        correctIndex: 0,
        explanation: "Gõ đệm phải đúng phách hoặc đúng tiết tấu để hòa quyện với giai điệu.",
      },
      {
        prompt: "Nhạc cụ Ma-ra-cát thường có hình dáng như thế nào?",
        options: [
          "Hình quả bầu tròn có tay cầm (thường dùng thành một cặp)",
          "Hình chữ nhật có nhiều phím đen trắng",
          "Ống tre dài có nhiều lỗ bấm",
          "Khung gỗ căng 6 sợi dây",
        ],
        correctIndex: 0,
        explanation: "Ma-ra-cát có bầu rỗng chứa hạt nhỏ và tay cầm, thường cầm mỗi tay một chiếc.",
      },
    ],
    hard: [
      {
        prompt: "Điểm giống nhau giữa Thanh phách, Song loan và Ma-ra-cát là gì?",
        options: [
          "Đều là nhạc cụ gõ tiết tấu (không chơi được giai điệu cao thấp như đàn piano)",
          "Đều làm từ kim loại",
          "Đều phải thổi hơi mới kêu",
          "Đều có 6 dây đàn",
        ],
        correctIndex: 0,
        explanation: "Cả ba đều là nhạc cụ gõ dùng để giữ nhịp và gõ đệm tiết tấu.",
      },
      {
        prompt: "Vì sao âm thanh của đàn T'rưng gợi cảm giác giống tiếng suối chảy trong rừng?",
        options: [
          "Vì âm sắc trong trẻo, thánh thót của các ống tre nứa gõ vào nhau",
          "Vì đàn làm bằng sắt",
          "Vì đàn có tiếng trầm rất nặng",
          "Vì đàn phải đổ nước vào bên trong",
        ],
        correctIndex: 0,
        explanation: "Các ống tre nứa tạo âm thanh mộc mạc, trong trẻo như tiếng suối róc rách.",
      },
      {
        prompt: "Trong các loại nhạc cụ sau, nhạc cụ nào cần dùng cả hai tay với một cây vĩ để kéo trên dây?",
        options: ["Đàn Vi-ô-lông (Violon)", "Đàn Ghi-ta", "Ma-ra-cát", "Sáo trúc"],
        correctIndex: 0,
        explanation: "Đàn Vi-ô-lông thuộc họ dây kéo vĩ.",
      },
    ],
  };

  // ===== 4. HK2 - ĐỌC NHẠC, TIẾT TẤU & DẤU NỐI / DẤU LUYẾN =====
  const TOPIC4_BANK = {
    easy: [
      {
        prompt: "Nhịp 3/4 có mấy phách trong mỗi ô nhịp?",
        options: ["3 phách", "2 phách", "4 phách", "1 phách"],
        correctIndex: 0,
        explanation: "Số 3 ở trên trong nhịp 3/4 cho biết mỗi ô nhịp có 3 phách.",
      },
      {
        prompt: "Dấu nối trong bản nhạc dùng để nối hai nốt nhạc như thế nào?",
        options: [
          "Hai nốt nhạc CÙNG CAO ĐỘ (cộng độ dài ngân của hai nốt lại)",
          "Hai nốt nhạc khác cao độ",
          "Hai ô nhịp bất kỳ",
          "Nối lời bài hát với tên tác giả",
        ],
        correctIndex: 0,
        explanation: "Dấu nối nối hai nốt cùng tên (cùng cao độ) để ngân liền thành một âm dài hơn.",
      },
      {
        prompt: "Dấu luyến dùng để nối các nốt nhạc như thế nào?",
        options: [
          "Các nốt nhạc KHÁC CAO ĐỘ (hát/đàn liền tiếng, mềm mại)",
          "Các nốt nhạc giống hệt nhau",
          "Chỉ dùng ở cuối bài",
          "Báo hiệu dừng hát",
        ],
        correctIndex: 0,
        explanation: "Dấu luyến nối hai hay nhiều nốt khác cao độ để thể hiện mượt mà, liền giọng.",
      },
    ],
    normal: [
      {
        prompt: "Trong nhịp 3/4, tính chất mạnh - nhẹ của 3 phách trong mỗi ô nhịp là:",
        options: [
          "Phách 1 mạnh, phách 2 nhẹ, phách 3 nhẹ",
          "Phách 1 nhẹ, phách 2 mạnh, phách 3 mạnh",
          "Cả 3 phách đều mạnh",
          "Phách 1 mạnh, phách 2 mạnh, phách 3 nhẹ",
        ],
        correctIndex: 0,
        explanation: "Nhịp 3/4 (nhịp điệu Van-xơ) gồm: 1 mạnh - 2 nhẹ - 3 nhẹ.",
      },
      {
        prompt: "Nếu nối 1 nốt trắng (2 phách) với 1 nốt đen (1 phách) cùng cao độ bằng dấu nối, tổng độ dài ngân là:",
        options: ["3 phách", "2 phách", "1 phách", "4 phách"],
        correctIndex: 0,
        explanation: "2 phách + 1 phách = 3 phách (bằng nốt trắng chấm dôi).",
      },
      {
        prompt: "Điệu nhảy nào nổi tiếng gắn liền với nhịp 3/4 uyển chuyển?",
        options: ["Điệu Van-xơ (Waltz)", "Nhạc hành khúc quân đội", "Điệu nhảy sạp nhanh", "Hát đồng dao"],
        correctIndex: 0,
        explanation: "Điệu Van-xơ (như bản \"Van-xơ Pha-vô-rít\" lớp 3) viết ở nhịp 3/4 uyển chuyển.",
      },
    ],
    hard: [
      {
        prompt: "Sự khác nhau giữa Dấu nối và Dấu luyến (cùng có hình vòng cung) là gì?",
        options: [
          "Dấu nối nối 2 nốt CÙNG cao độ; Dấu luyến nối các nốt KHÁC cao độ",
          "Dấu nối hình vuông, dấu luyến hình tròn",
          "Dấu nối chỉ dùng ở đầu bài, dấu luyến ở cuối bài",
          "Hai dấu giống hệt nhau về tác dụng",
        ],
        correctIndex: 0,
        explanation: "Cùng hình vòng cung nhưng dấu nối nối nốt cùng cao độ (cộng trường độ), dấu luyến nối nốt khác cao độ.",
      },
      {
        prompt: "Ô nhịp nào sau đây viết ĐÚNG số phách của nhịp 3/4?",
        options: [
          "1 nốt trắng + 1 nốt đen",
          "1 nốt trắng + 1 nốt trắng",
          "1 nốt đen + 2 nốt móc đơn",
          "1 nốt tròn",
        ],
        correctIndex: 0,
        explanation: "1 nốt trắng (2 phách) + 1 nốt đen (1 phách) = 3 phách.",
      },
      {
        prompt: "Khi đọc nhạc kết hợp đánh nhịp 3/4, tay đánh theo hình gì?",
        options: ["Hình tam giác (xuống - sang phải - lên)", "Hình tròn", "Đánh lên xuống 2 nhịp", "Khoanh tay"],
        correctIndex: 0,
        explanation: "Sơ đồ đánh nhịp 3/4 có 3 phách tạo thành hình tam giác.",
      },
    ],
  };

  // ===== 5. HK2 - BÀI HÁT & ÂM NHẠC NƯỚC NGOÀI (HK2) =====
  const TOPIC5_BANK = {
    easy: [
      {
        prompt: "Bài hát \"Đón xuân về\" (Chủ đề 5) có nội dung ca ngợi mùa nào trong năm?",
        options: ["Mùa xuân tươi đẹp, ấm áp", "Mùa hè oi bức", "Mùa thu lá rụng", "Mùa đông giá rét"],
        correctIndex: 0,
        explanation: "Bài hát chào đón mùa xuân về với hoa nở và niềm vui rộn ràng.",
      },
      {
        prompt: "Bài hát \"Con chim non\" trong Chủ đề 7 (Âm nhạc nước ngoài) là dân ca của nước nào?",
        options: ["Dân ca Pháp", "Dân ca Việt Nam", "Dân ca Nhật Bản", "Dân ca Nga"],
        correctIndex: 0,
        explanation: "\"Con chim non\" là bài dân ca Pháp quen thuộc với giai điệu trong sáng.",
      },
      {
        prompt: "Bài hát \"Hè về vui quá\" (Chủ đề 8) diễn tả cảm xúc của học sinh vào dịp nào?",
        options: ["Khi kết thúc năm học, đón kỳ nghỉ hè vui tươi", "Ngày đầu tiên vào lớp 1", "Ngày Tết Trung thu", "Đêm giao thừa"],
        correctIndex: 0,
        explanation: "Bài hát thể hiện niềm háo hức khi mùa hè đến.",
      },
    ],
    normal: [
      {
        prompt: "Bài hát \"Mùa xuân ơi\" được nghe trong Chủ đề 5 là sáng tác của nhạc sĩ nào?",
        options: ["Nguyễn Ngọc Thiện", "Văn Cao", "Hoàng Vân", "Phạm Tuyên"],
        correctIndex: 0,
        explanation: "Nhạc sĩ Nguyễn Ngọc Thiện sáng tác bài hát nổi tiếng \"Mùa xuân ơi\".",
      },
      {
        prompt: "Bản nhạc không lời \"Van-xơ Pha-vô-rít\" (Chủ đề 7) có tính chất như thế nào?",
        options: ["Nhịp nhàng, uyển chuyển, duyên dáng theo nhịp 3/4", "Mạnh mẽ như tiếng trống trận", "Buồn thương, bi lụy", "Hỗn loạn, ồn ào"],
        correctIndex: 0,
        explanation: "Điệu Van-xơ (Waltz) có nhịp 3/4 uyển chuyển, nhẹ nhàng.",
      },
      {
        prompt: "Bài hát \"Đẹp mãi tuổi thơ\" (Chủ đề 6) nhắc nhở các bạn nhỏ điều gì?",
        options: [
          "Trân trọng những kỷ niệm đẹp của tuổi thơ bên thầy cô, bạn bè",
          "Quên hết bạn bè cũ",
          "Không cần đi học",
          "Chỉ thích làm người lớn ngay",
        ],
        correctIndex: 0,
        explanation: "Bài hát ca ngợi tuổi thơ trong sáng, đáng nhớ.",
      },
    ],
    hard: [
      {
        prompt: "Âm nhạc nước ngoài được đưa vào chương trình Âm nhạc lớp 3 giúp học sinh điều gì?",
        options: [
          "Mở rộng hiểu biết về văn hóa âm nhạc các nước trên thế giới",
          "Quên đi dân ca Việt Nam",
          "Chỉ học hát bằng tiếng nước ngoài",
          "Không cần học nhạc lý",
        ],
        correctIndex: 0,
        explanation: "Giúp học sinh làm quen với nhiều màu sắc âm nhạc phong phú trên thế giới.",
      },
      {
        prompt: "So sánh nhịp điệu giữa bài \"Quốc ca Việt Nam\" (HK1) và bản \"Van-xơ Pha-vô-rít\" (HK2):",
        options: [
          "Quốc ca trang nghiêm, hùng tráng; Van-xơ uyển chuyển, nhẹ nhàng",
          "Cả hai đều có nhịp điệu buồn bã",
          "Cả hai đều hát ru em bé ngủ",
          "Van-xơ mạnh mẽ hơn Quốc ca",
        ],
        correctIndex: 0,
        explanation: "Quốc ca là hành khúc trang nghiêm, còn Van-xơ là vũ điệu 3/4 uyển chuyển.",
      },
      {
        prompt: "Ca khúc \"Ước mơ hồng\" được nghe trong Chủ đề 6 nói về điều gì?",
        options: [
          "Những ước mơ đẹp đẽ, trong sáng của tuổi học trò",
          "Cảnh đánh bắt cá ngoài khơi",
          "Lễ hội đua thuyền",
          "Mùa gặt lúa chín",
        ],
        correctIndex: 0,
        explanation: "Bài hát mang giai điệu tươi sáng về ước mơ của thiếu nhi.",
      },
    ],
  };

  // ===== 6. HK2 - ĐÀN VI-Ô-LÔNG & THƯỜNG THỨC ÂM NHẠC (HK2) =====
  const TOPIC6_BANK = {
    easy: [
      {
        prompt: "Đàn Vi-ô-lông (Violon / Vĩ cầm) trong Chủ đề 5 có mấy dây đàn?",
        svg: renderThemeCardSVG("🎻", "Đàn Vi-ô-lông (Violon)", "Nhạc cụ dây kéo vĩ • Âm thanh du dương, truyền cảm", "#EFF6FF", "#93C5FD", "#1D4ED8"),
        options: ["4 dây", "6 dây", "1 dây", "10 dây"],
        correctIndex: 0,
        explanation: "Đàn Vi-ô-lông có 4 dây đàn và được chơi bằng cách kéo cây vĩ (cung vĩ).",
      },
      {
        prompt: "Khi chơi đàn Vi-ô-lông, người nghệ sĩ đặt đàn ở vị trí nào?",
        options: [
          "Kẹp đàn giữa vai trái và cằm",
          "Đặt đàn trên sàn nhà",
          "Thổi vào miệng đàn",
          "Đeo đàn trước bụng bằng dây lưng",
        ],
        correctIndex: 0,
        explanation: "Nghệ sĩ giữ đàn Vi-ô-lông bằng vai và cằm bên trái, tay phải cầm vĩ kéo dây.",
      },
      {
        prompt: "Câu chuyện thường thức âm nhạc \"Cá heo với âm nhạc\" (Chủ đề 8) cho thấy điều gì?",
        options: [
          "Âm nhạc có sức lan tỏa kỳ diệu, gắn kết con người với thế giới loài vật",
          "Cá heo sợ tiếng đàn",
          "Chỉ con người mới nghe được âm thanh",
          "Âm nhạc làm nước biển đóng băng",
        ],
        correctIndex: 0,
        explanation: "Câu chuyện cho thấy cá heo rất nhạy cảm và bị thu hút bởi giai điệu âm nhạc êm dịu.",
      },
    ],
    normal: [
      {
        prompt: "Âm thanh của đàn Vi-ô-lông thường có đặc điểm như thế nào?",
        options: [
          "Trong trẻo, mượt mà, da diết và giàu biểu cảm",
          "Trầm đục như tiếng trống cái",
          "Rào rào như tiếng lắc hạt",
          "Khô khan, ngắn gọn",
        ],
        correctIndex: 0,
        explanation: "Vi-ô-lông nổi tiếng với âm thanh du dương, truyền cảm rất gần với giọng hát.",
      },
      {
        prompt: "Đàn Vi-ô-lông khác đàn Ghi-ta ở điểm nào rõ nhất?",
        options: [
          "Vi-ô-lông dùng cây vĩ kéo trên 4 dây; Ghi-ta dùng tay/phím gảy trên 6 dây",
          "Vi-ô-lông có phím bấm như Piano",
          "Ghi-ta đặt trên vai để thổi",
          "Vi-ô-lông thuộc bộ gõ",
        ],
        correctIndex: 0,
        explanation: "Vi-ô-lông là nhạc cụ dây kéo vĩ (4 dây), còn Ghi-ta là nhạc cụ dây gảy (6 dây).",
      },
    ],
    hard: [
      {
        prompt: "Trong câu chuyện \"Cá heo với âm nhạc\", nhờ đâu người ta đã giải cứu được đàn cá heo bị mắc kẹt trong băng?",
        options: [
          "Nhờ bật những bản nhạc êm dịu thu hút đàn cá heo bơi theo tàu phá băng ra biển lớn",
          "Nhờ đánh trống thật to đuổi cá heo đi",
          "Nhờ dùng lưới kéo từng con",
          "Nhờ trời tự tan băng",
        ],
        correctIndex: 0,
        explanation: "Tiếng nhạc cổ điển êm dịu đã dẫn đường cho đàn cá heo bơi theo tàu ra vùng biển an toàn.",
      },
      {
        prompt: "Trong dàn nhạc giao hưởng, đàn Vi-ô-lông giữ vai trò như thế nào?",
        options: [
          "Là nhạc cụ nòng cốt, thường chơi những giai điệu chính bay bổng",
          "Chỉ dùng để gõ giữ nhịp ở cuối bản nhạc",
          "Không có trong dàn nhạc giao hưởng",
          "Chỉ chơi 1 nốt duy nhất",
        ],
        correctIndex: 0,
        explanation: "Nhóm Vi-ô-lông chiếm số lượng lớn nhất và thường đảm nhận giai điệu chính.",
      },
    ],
  };

  function pickFromBank(bank, diff, topicId) {
    if (topicId === "hk1-khuong-nhac" && Math.random() < 0.55) {
      return genDynamicNoteStaff();
    }
    const all = [
      ...(bank[diff] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const fresh = all.filter((it) => !recentKeys.has(it.prompt + "|" + (it.svg || "")));
    const pool = fresh.length > 0 ? fresh : bank[diff] || bank.normal;
    const chosen = pick(pool);
    rememberKey(chosen.prompt + "|" + (chosen.svg || ""));
    return buildShuffledQuestion(chosen);
  }

  const TOPICS = [
    {
      id: "hk1-khuong-nhac",
      semester: 1,
      icon: "🎼",
      color: "#7C3AED",
      title: "Khuông nhạc, Nốt nhạc & Nhịp 2/4",
      desc: "Đọc nốt Đô đến Đô' trên khuông nhạc khóa Sol, cao độ và trường độ (có nghe nốt).",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-khuong-nhac"),
    },
    {
      id: "hk1-bai-hat",
      semester: 1,
      icon: "🎤",
      color: "#059669",
      title: "Bài hát & Nghe nhạc (Học kỳ 1)",
      desc: "Múa lân, Quốc ca, Ca ngợi Tổ quốc, Vui đến trường, Đi học, Khúc nhạc trên nương xa.",
      generate: (d) => pickFromBank(TOPIC2_BANK, d, "hk1-bai-hat"),
    },
    {
      id: "hk1-nhac-cu",
      semester: 1,
      icon: "🪇",
      color: "#D97706",
      title: "Nhạc cụ & Thường thức âm nhạc (HK1)",
      desc: "Ma-ra-cát (Maracas), Dàn trống dân tộc, Đàn T'rưng và Những khúc hát ru.",
      generate: (d) => pickFromBank(TOPIC3_BANK, d, "hk1-nhac-cu"),
    },
    {
      id: "hk1-on-thi",
      semester: 1,
      icon: "🎯",
      color: "#EA580C",
      title: "Đề ôn thi Học kỳ 1 (Tổng hợp)",
      desc: "Tổng hợp đầy đủ kiến thức HK1 lớp 3: đọc nốt, nhịp điệu, bài hát và nhạc cụ.",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-khuong-nhac"),
    },
    {
      id: "hk2-tiet-tau",
      semester: 2,
      icon: "🥁",
      color: "#2563EB",
      title: "Nhịp 3/4, Dấu nối & Dấu luyến",
      desc: "Phân biệt nhịp 3/4, dấu nối, dấu luyến và sơ đồ đánh nhịp.",
      generate: (d) => pickFromBank(TOPIC4_BANK, d, "hk2-tiet-tau"),
    },
    {
      id: "hk2-bai-hat",
      semester: 2,
      icon: "🎶",
      color: "#DC2626",
      title: "Bài hát & Âm nhạc nước ngoài (HK2)",
      desc: "Đón xuân về, Mùa xuân ơi, Đẹp mãi tuổi thơ, Con chim non, Van-xơ Pha-vô-rít, Hè về vui quá.",
      generate: (d) => pickFromBank(TOPIC5_BANK, d, "hk2-bai-hat"),
    },
    {
      id: "hk2-violon",
      semester: 2,
      icon: "🎻",
      color: "#0F766E",
      title: "Đàn Vi-ô-lông & Cá heo với âm nhạc",
      desc: "Tìm hiểu đàn Vi-ô-lông (4 dây kéo vĩ) và câu chuyện Cá heo với âm nhạc.",
      generate: (d) => pickFromBank(TOPIC6_BANK, d, "hk2-violon"),
    },
  ];

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id);
  }

  function generatePracticeSet(topicId, count = 10, difficulty = "normal") {
    if (topicId === "hk1-on-thi") {
      return generateExamSet(1, difficulty);
    }
    const topic = getTopicById(topicId);
    if (!topic) return [];
    const bankMap = {
      "hk1-khuong-nhac": TOPIC1_BANK,
      "hk1-bai-hat": TOPIC2_BANK,
      "hk1-nhac-cu": TOPIC3_BANK,
      "hk2-tiet-tau": TOPIC4_BANK,
      "hk2-bai-hat": TOPIC5_BANK,
      "hk2-violon": TOPIC6_BANK,
    };
    const bank = bankMap[topicId];
    const seen = new Set();
    const result = [];

    if (topicId === "hk1-khuong-nhac") {
      for (let i = 0; i < 4; i++) {
        const dq = genDynamicNoteStaff();
        const key = dq.prompt + "|" + (dq.svg || "");
        if (!seen.has(key)) {
          seen.add(key);
          result.push({ ...dq, topicTitle: topic.title });
        }
      }
    }

    const allPool = [
      ...(bank[difficulty] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const unseen = shuffle(allPool.filter((it) => !recentKeys.has(it.prompt + "|" + (it.svg || ""))));
    const seenBefore = shuffle(allPool.filter((it) => recentKeys.has(it.prompt + "|" + (it.svg || ""))));

    for (const item of [...unseen, ...seenBefore]) {
      const key = item.prompt + "|" + (item.svg || "");
      if (!seen.has(key)) {
        seen.add(key);
        rememberKey(key);
        result.push({
          ...buildShuffledQuestion(item),
          topicTitle: topic.title,
        });
        if (result.length >= count) break;
      }
    }
    return shuffle(result);
  }

  function generateExamSet(semester, difficulty = "normal") {
    const plan =
      semester === 1
        ? [
            "hk1-khuong-nhac",
            "hk1-khuong-nhac",
            "hk1-khuong-nhac",
            "hk1-khuong-nhac",
            "hk1-bai-hat",
            "hk1-bai-hat",
            "hk1-bai-hat",
            "hk1-nhac-cu",
            "hk1-nhac-cu",
            "hk1-nhac-cu",
          ]
        : [
            "hk2-tiet-tau",
            "hk2-tiet-tau",
            "hk2-tiet-tau",
            "hk2-bai-hat",
            "hk2-bai-hat",
            "hk2-bai-hat",
            "hk2-violon",
            "hk2-violon",
            "hk1-khuong-nhac",
            "hk1-nhac-cu",
          ];

    const seen = new Set();
    const questions = [];
    for (const tid of plan) {
      const topic = getTopicById(tid);
      let q = topic.generate(difficulty);
      let tries = 0;
      while (seen.has(q.prompt + "|" + (q.svg || "")) && tries < 25) {
        q = topic.generate(difficulty);
        tries++;
      }
      seen.add(q.prompt + "|" + (q.svg || ""));
      questions.push({
        ...q,
        topicTitle: topic.title,
      });
    }
    return questions;
  }

  return {
    TOPICS,
    getTopicById,
    generatePracticeSet,
    generateExamSet,
  };
})();
