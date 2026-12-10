window.STUDY_DATA = {
  "version": 1,
  "exams": {
    "A": [
      {
        "id": "A1",
        "question": "Thay đổi chỉ mục nhưng giữ lược đồ logic minh họa tính nào?",
        "options": [
          "Độc lập dữ liệu vật lý",
          "Độc lập dữ liệu logic",
          "Toàn vẹn tham chiếu",
          "Chuẩn hóa BCNF"
        ],
        "answer": 0,
        "explanation": "Chỉ mục thuộc cách tổ chức lưu trữ, tức mức trong."
      },
      {
        "id": "A2",
        "question": "Lược đồ quan hệ và trạng thái quan hệ khác nhau chủ yếu ở đâu?",
        "options": [
          "Lược đồ là các dòng; trạng thái là các cột",
          "Lược đồ mô tả cấu trúc; trạng thái là dữ liệu tại một thời điểm",
          "Hai khái niệm đồng nhất",
          "Trạng thái chỉ mô tả khóa"
        ],
        "answer": 1,
        "explanation": "Cấu trúc là lược đồ; tập bộ tại thời điểm xét là trạng thái."
      },
      {
        "id": "A3",
        "question": "Một lớp có nhiều sinh viên; mỗi sinh viên thuộc đúng một lớp. FK MaLop thường đặt ở đâu?",
        "options": [
          "Chỉ trong LOP",
          "Trong MON",
          "Trong SV",
          "Không cần FK"
        ],
        "answer": 2,
        "explanation": "FK đặt phía N của quan hệ 1:N."
      },
      {
        "id": "A4",
        "question": "Quan hệ N:N giữa SV và MON, có điểm của mỗi cặp, nên ánh xạ thế nào?",
        "options": [
          "Đưa mọi mã môn vào một ô của SV",
          "Tạo bảng kết hợp chứa MaSV, MaMon, Diem",
          "Chỉ thêm Diem vào MON",
          "Chỉ thêm Diem vào SV"
        ],
        "answer": 1,
        "explanation": "Thuộc tính điểm thuộc cặp sinh viên - môn học."
      },
      {
        "id": "A5",
        "question": "R có khóa ứng viên A. Tập AB chắc chắn là gì?",
        "options": [
          "Một siêu khóa",
          "Một khóa ứng viên khác",
          "Một khóa ngoại",
          "Một thuộc tính nguyên tố"
        ],
        "answer": 0,
        "explanation": "Mọi tập chứa khóa là siêu khóa; AB không tối thiểu vì đã chứa A."
      },
      {
        "id": "A6",
        "question": "Khẳng định nào đúng về khóa chính trong SQL?",
        "options": [
          "Cho phép mọi giá trị NULL",
          "Chỉ được có một cột",
          "Có thể trùng nếu các cột khác khác nhau",
          "Không trùng và không chứa NULL"
        ],
        "answer": 3,
        "explanation": "Khóa chính có thể ghép nhưng phải duy nhất và không NULL."
      },
      {
        "id": "A7",
        "question": "Phép nào giữ các bộ thỏa điều kiện?",
        "options": [
          "Chiếu π",
          "Chọn σ",
          "Chia ÷",
          "Đổi tên ρ"
        ],
        "answer": 1,
        "explanation": "Phép chọn lọc bộ; phép chiếu lấy thuộc tính."
      },
      {
        "id": "A8",
        "question": "Để thực hiện R − S trong đại số quan hệ, yêu cầu nào cần có?",
        "options": [
          "R và S có cùng số bộ",
          "R và S cùng khóa chính",
          "R và S tương thích hợp",
          "S là tập con R trong mọi trường hợp"
        ],
        "answer": 2,
        "explanation": "Hai toán hạng phải có cấu trúc/miền tương thích theo quy ước."
      },
      {
        "id": "A9",
        "question": "Hai quan hệ R, S có lần lượt 3 và 4 bộ. Tích Descartes có bao nhiêu bộ?",
        "options": [
          "7",
          "4",
          "3",
          "12"
        ],
        "answer": 3,
        "explanation": "Mỗi bộ của R ghép với mọi bộ của S: 3 × 4 = 12."
      },
      {
        "id": "A10",
        "question": "π MaLop(SV) theo ngữ nghĩa tập hợp trên dữ liệu mẫu có mấy bộ?",
        "options": [
          "2",
          "3",
          "4",
          "0"
        ],
        "answer": 0,
        "explanation": "Chỉ có L1 và L2 xuất hiện trong SV; L3 chỉ có trong LOP."
      },
      {
        "id": "A11",
        "question": "Mệnh đề SQL nào lọc các nhóm sau GROUP BY?",
        "options": [
          "WHERE",
          "HAVING",
          "ORDER BY",
          "DISTINCT"
        ],
        "answer": 1,
        "explanation": "HAVING áp dụng điều kiện trên nhóm."
      },
      {
        "id": "A12",
        "question": "Trong LEFT JOIN từ LOP sang SV, muốn đếm đúng 0 cho lớp rỗng nên dùng?",
        "options": [
          "COUNT(*)",
          "SUM(1)",
          "COUNT(s.MaSV)",
          "COUNT(l.MaLop)"
        ],
        "answer": 2,
        "explanation": "Dòng mở rộng NULL không được COUNT(s.MaSV) tính vào."
      },
      {
        "id": "A13",
        "question": "Điều kiện SQL đúng để kiểm tra cột X bị thiếu giá trị là?",
        "options": [
          "X = NULL",
          "X != NULL",
          "X IN NULL",
          "X IS NULL"
        ],
        "answer": 3,
        "explanation": "NULL dùng IS NULL hoặc IS NOT NULL."
      },
      {
        "id": "A14",
        "question": "Với F={A → B, B → C}, A+ trên R(ABC) là?",
        "options": [
          "A",
          "AB",
          "ABC",
          "BC"
        ],
        "answer": 2,
        "explanation": "Từ A suy ra B, rồi từ B suy ra C."
      },
      {
        "id": "A15",
        "question": "Với R(ABCD), F={A → B, B → A, C → D}, tất cả khóa ứng viên là?",
        "options": [
          "AC và BC",
          "A và B",
          "C và D",
          "AB và CD"
        ],
        "answer": 0,
        "explanation": "C bắt buộc có; cần thêm A hoặc B để lấy đủ R."
      },
      {
        "id": "A16",
        "question": "Với F={A → BC, B → C}, FD nào dư sau khi tách vế phải?",
        "options": [
          "A → B",
          "A → C",
          "B → C",
          "Không có FD nào dư"
        ],
        "answer": 1,
        "explanation": "A → B và B → C đã suy ra A → C."
      },
      {
        "id": "A17",
        "question": "R(ABC), F={A → B, B → C}, khóa duy nhất A, R đã ở 1NF. Dạng chuẩn cao nhất là?",
        "options": [
          "1NF",
          "3NF",
          "2NF",
          "BCNF"
        ],
        "answer": 2,
        "explanation": "Không có phụ thuộc bộ phận vào khóa; B → C vi phạm 3NF."
      },
      {
        "id": "A18",
        "question": "Điều kiện cốt lõi của BCNF với FD không tầm thường X → Y là?",
        "options": [
          "Y luôn là khóa",
          "X là siêu khóa",
          "X chỉ có một thuộc tính",
          "Y không có thuộc tính khóa"
        ],
        "answer": 1,
        "explanation": "Mọi vế trái xác định không tầm thường phải là siêu khóa."
      },
      {
        "id": "A19",
        "question": "Trong TRC, ký hiệu ∃k có nghĩa gì?",
        "options": [
          "Không có k",
          "Mọi k",
          "Tồn tại k",
          "Có đúng một k"
        ],
        "answer": 2,
        "explanation": "∃ là tồn tại ít nhất một, không phải tồn tại duy nhất."
      },
      {
        "id": "A20",
        "question": "Có FK KQ.MaSV tham chiếu SV.MaSV, không khai báo xóa dây chuyền. Thao tác nào có thể gây vi phạm?",
        "options": [
          "Đổi HoTen sinh viên",
          "Xóa kết quả của sinh viên",
          "Đọc bảng SV",
          "Xóa sinh viên đang có kết quả"
        ],
        "answer": 3,
        "explanation": "Xóa bộ cha có thể để lại bộ con không còn đối tượng tham chiếu."
      }
    ],
    "B": [
      {
        "id": "B1",
        "question": "Khẳng định nào đúng về các khóa ứng viên?",
        "options": [
          "Chúng luôn có cùng số thuộc tính",
          "Chúng là siêu khóa tối thiểu theo bao hàm",
          "Chỉ khóa ngắn nhất mới là khóa ứng viên",
          "Chúng luôn là khóa chính"
        ],
        "answer": 1,
        "explanation": "Tối thiểu theo bao hàm không đồng nghĩa có số thuộc tính nhỏ nhất."
      },
      {
        "id": "B2",
        "question": "Thuộc tính nhiều số điện thoại của một sinh viên thường được chuyển thành?",
        "options": [
          "Một cột chứa danh sách phân cách dấu phẩy",
          "Ba cột điện thoại cố định",
          "Bảng riêng với mã sinh viên và số điện thoại",
          "Không cần lưu"
        ],
        "answer": 2,
        "explanation": "Bảng riêng biểu diễn thuộc tính đa trị mà không giới hạn số lượng tùy tiện."
      },
      {
        "id": "B3",
        "question": "Khóa bảng của một thực thể yếu thường gồm?",
        "options": [
          "Khóa chủ sở hữu và khóa bộ phận",
          "Chỉ tên thực thể yếu",
          "Chỉ khóa bộ phận trong mọi trường hợp",
          "Mọi thuộc tính mô tả"
        ],
        "answer": 0,
        "explanation": "Khóa bộ phận chỉ phân biệt trong phạm vi chủ sở hữu."
      },
      {
        "id": "B4",
        "question": "Quan hệ 1:1 ánh xạ bằng FK muốn chặn nhiều dòng cùng tham chiếu một đối tượng cần thêm gì?",
        "options": [
          "ORDER BY",
          "GROUP BY",
          "DEFAULT",
          "UNIQUE"
        ],
        "answer": 3,
        "explanation": "UNIQUE trên FK thể hiện phía tham chiếu có tối đa một dòng."
      },
      {
        "id": "B5",
        "question": "Phép kết tự nhiên so bằng nhau theo những cột nào?",
        "options": [
          "Chỉ khóa chính",
          "Chỉ một cột đầu tiên",
          "Mọi thuộc tính chung tên",
          "Không so cột nào"
        ],
        "answer": 2,
        "explanation": "Phải kiểm tra tất cả tên cột chung, tránh kết nhầm."
      },
      {
        "id": "B6",
        "question": "Một SELECT thông thường không có DISTINCT trong SQL có thể trả về?",
        "options": [
          "Dòng trùng",
          "Chỉ các dòng duy nhất",
          "Chỉ giá trị NULL",
          "Luôn theo thứ tự khóa chính"
        ],
        "answer": 0,
        "explanation": "SQL không tự loại trùng cho mọi SELECT."
      },
      {
        "id": "B7",
        "question": "Cách viết nào tìm sinh viên không có dòng kết quả tương ứng?",
        "options": [
          "INNER JOIN KQ",
          "WHERE COUNT(*) = 0 không nhóm",
          "NOT EXISTS với điều kiện khớp MaSV",
          "ORDER BY MaSV DESC"
        ],
        "answer": 2,
        "explanation": "Truy vấn con tương quan kiểm tra sự vắng mặt của dòng khớp."
      },
      {
        "id": "B8",
        "question": "CHECK(Diem BETWEEN 0 AND 10) nhưng không có NOT NULL có bảo đảm Diem không NULL không?",
        "options": [
          "Luôn bảo đảm",
          "Không; cần ràng buộc NOT NULL nếu bắt buộc",
          "Chỉ bảo đảm khi có ORDER BY",
          "CHECK tự tạo khóa chính"
        ],
        "answer": 1,
        "explanation": "CHECK có thể chấp nhận UNKNOWN khi Diem là NULL."
      },
      {
        "id": "B9",
        "question": "Suy diễn nào luôn đúng?",
        "options": [
          "AB → C suy ra A → C",
          "A → B suy ra B → A",
          "A → B và B → C suy ra A → C",
          "A → BC suy ra B → C"
        ],
        "answer": 2,
        "explanation": "Đây là luật bắc cầu; các suy diễn khác không đúng tổng quát."
      },
      {
        "id": "B10",
        "question": "R(ABCDE), F={AB → C, C → D, D → E}. (AB)+ là?",
        "options": [
          "AB",
          "ABCD",
          "ABCDE",
          "CDE"
        ],
        "answer": 2,
        "explanation": "AB lấy C, rồi D, rồi E."
      },
      {
        "id": "B11",
        "question": "Với F ở câu 10, khóa ứng viên duy nhất là?",
        "options": [
          "C",
          "AB",
          "D",
          "AE"
        ],
        "answer": 1,
        "explanation": "A, B không ở vế phải nên đều bắt buộc; AB đã xác định toàn bộ."
      },
      {
        "id": "B12",
        "question": "Trên R(ABCD), F={A → B, BC → D}, C+ là?",
        "options": [
          "C",
          "CD",
          "BCD",
          "ABCD"
        ],
        "answer": 0,
        "explanation": "Thiếu B nên không dùng được BC → D."
      },
      {
        "id": "B13",
        "question": "FD tầm thường là FD nào?",
        "options": [
          "A → B khi A khác B",
          "AB → A",
          "A → BC bất kỳ",
          "A → D bất kỳ"
        ],
        "answer": 1,
        "explanation": "Vế phải A nằm trong vế trái AB."
      },
      {
        "id": "B14",
        "question": "R(ABC), F={AB → C, C → B}; các khóa AB, AC. R ở 1NF. Kết luận đúng là?",
        "options": [
          "BCNF",
          "Không đạt 2NF",
          "Đạt 3NF nhưng không BCNF",
          "Không thể có hai khóa"
        ],
        "answer": 2,
        "explanation": "B là thuộc tính khóa nên C → B không vi phạm 3NF, nhưng C không là siêu khóa."
      },
      {
        "id": "B15",
        "question": "Tách R thành R1, R2. Điều kiện đủ và cần theo FD để không mất thông tin là?",
        "options": [
          "Giao hai lược đồ rỗng",
          "R1 và R2 có số cột bằng nhau",
          "Giao xác định R1 hoặc R2 theo F",
          "Hai bảng có cùng số bộ"
        ],
        "answer": 2,
        "explanation": "Điều kiện dùng bao đóng của tập thuộc tính giao."
      },
      {
        "id": "B16",
        "question": "BCNF luôn bảo đảm điều nào sau đây cho mọi phép tách?",
        "options": [
          "Bảo toàn mọi FD",
          "Không có khóa ghép",
          "Không có FK",
          "Không khẳng định bảo toàn FD chỉ từ BCNF"
        ],
        "answer": 3,
        "explanation": "BCNF là tính chất của lược đồ; phép tách BCNF có thể mất bảo toàn phụ thuộc."
      },
      {
        "id": "B17",
        "question": "Cách diễn tả “sinh viên đạt mọi môn bắt buộc” bằng phủ định là?",
        "options": [
          "Không tồn tại môn bắt buộc mà sinh viên không đạt",
          "Tồn tại một môn đã đạt",
          "Không tồn tại sinh viên",
          "Có một môn không đạt"
        ],
        "answer": 0,
        "explanation": "∀m P(m) tương đương ¬∃m ¬P(m), trong đúng miền xét."
      },
      {
        "id": "B18",
        "question": "Nếu MON không có môn 3 tín chỉ, truy vấn NOT EXISTS lồng nhau ở trang 12 trả về?",
        "options": [
          "Không sinh viên nào",
          "Tất cả sinh viên",
          "Chỉ sinh viên đã có điểm",
          "Báo lỗi SQL"
        ],
        "answer": 1,
        "explanation": "Không có phản ví dụ trong tập môn rỗng nên mọi sinh viên thỏa."
      },
      {
        "id": "B19",
        "question": "Đổi SV.MaSV đang được KQ tham chiếu có thể ảnh hưởng ràng buộc nào?",
        "options": [
          "Chỉ miền của HoTen",
          "Chỉ thứ tự hiển thị",
          "Tham chiếu KQ → SV",
          "Không có ràng buộc nào"
        ],
        "answer": 2,
        "explanation": "Sửa khóa được tham chiếu có thể làm FK cũ không còn khớp."
      },
      {
        "id": "B20",
        "question": "Đại số quan hệ và phép tính quan hệ khác nhau chủ yếu ở cách mô tả nào?",
        "options": [
          "Cả hai chỉ dùng SQL",
          "Đại số dùng phép toán; phép tính dùng điều kiện logic",
          "Phép tính chỉ cho dữ liệu số",
          "Đại số không có phép kết"
        ],
        "answer": 1,
        "explanation": "Một bên tổ hợp phép toán, một bên công thức xác định bộ cần lấy."
      }
    ]
  },
  "chapters": [
    {
      "id": 1,
      "title": "Tổng quan về CSDL",
      "short": "Tổng quan",
      "description": "Phân biệt CSDL, hệ quản trị, lược đồ và các mức biểu diễn.",
      "points": [
        "CSDL là tập dữ liệu có liên quan, được tổ chức để lưu trữ và khai thác. Hệ quản trị CSDL là phần mềm tạo, truy vấn, cập nhật và quản lý CSDL.",
        "Lược đồ là cấu trúc; trạng thái là dữ liệu tại một thời điểm. Thêm một dòng không đồng nghĩa thay đổi lược đồ.",
        "Ba mức: ngoài (góc nhìn từng nhóm người dùng), khái niệm (logic chung), trong (lưu trữ vật lý).",
        "Độc lập vật lý: đổi cách lưu trữ mà không phải đổi lược đồ khái niệm. Độc lập logic: đổi mức khái niệm nhưng duy trì được các góc nhìn ngoài nhờ ánh xạ phù hợp."
      ],
      "exampleTitle": "Nhận diện mức thay đổi",
      "example": "Tạo chỉ mục để tăng tốc tra cứu MaSV, không thay đổi cấu trúc bảng SV. Đây là thay đổi mức trong; minh họa độc lập dữ liệu vật lý.",
      "code": "Mức ngoài:       Sinh viên xem điểm của mình\nMức khái niệm:   SV, MON, KQ và các ràng buộc\nMức trong:       Tệp dữ liệu, trang, chỉ mục",
      "mistake": "Giảm dư thừa không có nghĩa loại bỏ mọi giá trị lặp. Một MaLop xuất hiện ở nhiều sinh viên là bình thường.",
      "check": "Một bảng được thêm cột Email làm thay đổi lược đồ hay chỉ trạng thái?",
      "checkAnswer": "Thay đổi lược đồ vì cấu trúc bảng có thêm thuộc tính. Ngược lại, thêm một sinh viên với các cột sẵn có là thay đổi trạng thái."
    },
    {
      "id": 2,
      "title": "Mô hình thực thể - kết hợp",
      "short": "ER và ánh xạ",
      "description": "Tìm thực thể, quan hệ, bản số; chuyển ER thành bảng đúng khóa.",
      "points": [
        "Đọc đối tượng cần quản lý để xác định thực thể. Xác định thuộc tính và khóa trước khi nối quan hệ.",
        "Hỏi cả hai chiều: một A liên quan tối đa bao nhiêu B, và ngược lại. Bản số 1:1, 1:N, N:N khác với tham gia bắt buộc hay tùy chọn.",
        "1:N: thường đưa khóa phía 1 sang làm FK ở phía N. N:N: tạo bảng kết hợp, chứa khóa của hai bên và thuộc tính quan hệ.",
        "Thuộc tính đa trị thường thành bảng riêng. Khóa thực thể yếu thường gồm khóa chủ sở hữu và khóa bộ phận."
      ],
      "exampleTitle": "Một sinh viên học nhiều môn",
      "example": "SV và MON có quan hệ N:N. Điểm thuộc cặp sinh viên - môn, nên nằm trong KQ. Giả định mỗi cặp có một kết quả. Nếu lưu nhiều lần thi, cần thêm LanThi hoặc định danh sự kiện phù hợp.",
      "code": "LOP(MaLop PK, TenLop)\nSV(MaSV PK, HoTen, MaLop FK NOT NULL)\nMON(MaMon PK, TenMon, SoTC)\nKQ(MaSV FK, MaMon FK, Diem)\nPK của KQ: (MaSV, MaMon)\n\nSDT_SV(MaSV FK, SoDT)\nPK của SDT_SV: (MaSV, SoDT)",
      "mistake": "Không tự suy ra 1:N chỉ từ câu “nhân viên làm dự án”. Bản số phải đến từ yêu cầu, hoặc giả định được nêu rõ.",
      "check": "Khóa (MaSV, MaMon) có đủ nếu một sinh viên thi lại cùng môn nhiều lần không?",
      "checkAnswer": "Không đủ để phân biệt từng lần thi. Có thể dùng (MaSV, MaMon, LanThi) nếu LanThi được xác định trong phạm vi cặp sinh viên - môn."
    },
    {
      "id": 3,
      "title": "Mô hình dữ liệu quan hệ",
      "short": "Quan hệ và khóa",
      "description": "Khóa ứng viên, siêu khóa, PK, FK và ngữ nghĩa tập hợp.",
      "points": [
        "Bộ là dòng; thuộc tính là cột; miền là tập giá trị cho phép. Bậc là số thuộc tính; lực lượng là số bộ.",
        "Siêu khóa xác định toàn bộ thuộc tính. Khóa ứng viên là siêu khóa tối thiểu theo bao hàm: không bỏ bớt được thuộc tính nào.",
        "Khóa chính là một khóa ứng viên được chọn. Thuộc tính khóa nằm trong ít nhất một khóa ứng viên.",
        "Khóa ngoại tham chiếu một khóa phù hợp ở bảng khác hoặc cùng bảng. Một FK thông thường không tự bảo đảm tính duy nhất ở bảng con."
      ],
      "exampleTitle": "Khóa và siêu khóa",
      "example": "Nếu MaSV là khóa của SV, thì {MaSV, HoTen} là siêu khóa. Nó không phải khóa ứng viên, vì bỏ HoTen vẫn nhận diện được sinh viên.",
      "code": "SV(MaSV, HoTen, MaLop)\nKhóa ứng viên: {MaSV}\nSiêu khóa:     {MaSV}, {MaSV, HoTen}, ...\nKhóa ngoại:    SV.MaLop tham chiếu LOP.MaLop",
      "mistake": "Tối thiểu theo bao hàm không có nghĩa ít thuộc tính nhất trong mọi khóa. Hai khóa ứng viên có thể có độ dài khác nhau.",
      "check": "SQL SELECT có tự loại dòng trùng như phép chiếu trong đại số quan hệ không?",
      "checkAnswer": "Không. SELECT thông thường có thể giữ dòng trùng. Khi cần loại trùng, dùng DISTINCT. Không có ORDER BY thì không bảo đảm thứ tự kết quả."
    },
    {
      "id": 4,
      "title": "Đại số quan hệ",
      "short": "Đại số quan hệ",
      "description": "Chọn, chiếu, kết, hiệu và phép chia cho yêu cầu “mọi”.",
      "points": [
        "Chọn σ lọc dòng theo điều kiện. Chiếu π giữ cột, loại bộ trùng theo ngữ nghĩa tập hợp.",
        "Hợp, giao và hiệu cần hai quan hệ tương thích hợp: cấu trúc, miền và tên được căn chỉnh theo quy ước.",
        "Kết tự nhiên ⋈ so bằng nhau trên mọi cột chung tên. Kết điều kiện cho phép chỉ rõ điều kiện liên kết.",
        "“Chưa từng” thường dùng tập ứng viên trừ tập đã có. “Tất cả” thường dùng chia hoặc loại các ứng viên còn thiếu một trường hợp."
      ],
      "exampleTitle": "Sinh viên đạt CSDL từ 8 trở lên",
      "example": "Lọc KQ theo mã môn và điểm, kết SV qua MaSV, rồi chiếu mã và tên. Chỉ chiếu sau khi đã giữ đủ thuộc tính cần để lọc và kết.",
      "code": "T ← σ MaMon='CSDL' ∧ Diem≥8 (KQ)\nKẾTQUẢ ← π MaSV,HoTen (SV ⋈ T)\n\nĐÃCÓ ← π MaSV (σ MaMon='CSDL' (KQ))\nCHƯACÓ ← π MaSV (SV) − ĐÃCÓ\n\nBẮTBUỘC ← π MaMon (σ SoTC=3 (MON))\nĐẠT ← π MaSV,MaMon (σ Diem≥5 (KQ))\nKẾTQUẢ_MÃ ← ĐẠT ÷ BẮTBUỘC",
      "mistake": "Phép chia chuẩn lấy tập ứng viên từ quan hệ bị chia. Nếu tập môn rỗng, kết quả có thể khác cách xét toàn bộ SV bằng “không tồn tại phản ví dụ”. Nêu rõ tập ứng viên khi đề xét trường hợp này.",
      "check": "R có 3 bộ, S có 4 bộ. Tích Descartes có bao nhiêu bộ?",
      "checkAnswer": "3 × 4 = 12 bộ. Mỗi bộ của R kết hợp với từng bộ của S."
    },
    {
      "id": 5,
      "title": "Ngôn ngữ truy vấn SQL",
      "short": "Truy vấn SQL",
      "description": "JOIN, nhóm, NULL, truy vấn con và “không tồn tại phản ví dụ”.",
      "points": [
        "Thứ tự xử lý logic rút gọn: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. Không phải thứ tự thực thi vật lý bắt buộc.",
        "WHERE lọc dòng trước nhóm; HAVING lọc nhóm. Muốn giữ bên trái không có dòng khớp, dùng LEFT JOIN và đặt điều kiện đúng ở ON.",
        "COUNT(*) đếm dòng; COUNT(cột) bỏ NULL. Sau LEFT JOIN, đếm PK phía phải để nhận đúng 0 cho nhóm rỗng.",
        "Dùng IS NULL, không dùng = NULL. NOT IN có bẫy khi tập con chứa NULL; NOT EXISTS biểu diễn trực tiếp việc không có dòng khớp."
      ],
      "exampleTitle": "Đếm sinh viên mỗi lớp và lấy sinh viên đạt mọi môn 3 tín chỉ",
      "example": "Truy vấn 1 giữ cả lớp chưa có sinh viên. Truy vấn 2 đọc là “không có môn 3 tín chỉ nào mà sinh viên thiếu một kết quả đạt”. Nếu không có môn 3 tín chỉ, mọi SV đều thỏa truy vấn 2.",
      "code": "SELECT l.MaLop, COUNT(s.MaSV) AS SoSV\nFROM LOP l\nLEFT JOIN SV s ON s.MaLop = l.MaLop\nGROUP BY l.MaLop;\n\nSELECT s.MaSV, s.HoTen FROM SV s\nWHERE NOT EXISTS (\n  SELECT 1 FROM MON m\n  WHERE m.SoTC = 3 AND NOT EXISTS (\n    SELECT 1 FROM KQ k\n    WHERE k.MaSV = s.MaSV\n      AND k.MaMon = m.MaMon\n      AND k.Diem >= 5\n  )\n);",
      "mistake": "Đặt điều kiện k.MaMon trong WHERE sau LEFT JOIN có thể loại mất các dòng chưa có kết quả. CHECK(Diem BETWEEN 0 AND 10) không thay thế NOT NULL nếu điểm bắt buộc có giá trị.",
      "check": "Phòng/lớp không có dòng con, COUNT(*) sau LEFT JOIN trả về 0 hay 1?",
      "checkAnswer": "Thông thường có một dòng mở rộng NULL, nên COUNT(*) trả về 1. COUNT(PK của bảng con) trả về 0."
    },
    {
      "id": 6,
      "title": "Phép tính quan hệ",
      "short": "Phép tính quan hệ",
      "description": "Biến bộ, biến miền, lượng từ và biểu thức an toàn.",
      "points": [
        "Đại số mô tả chuỗi phép toán; phép tính quan hệ mô tả tính chất logic của kết quả.",
        "TRC dùng biến bộ; DRC dùng biến miền. ∃ là tồn tại ít nhất một; ∀ là mọi phần tử trong miền xét.",
        "P ⇒ Q tương đương ¬P ∨ Q. “Mọi” có thể viết thành “không tồn tại phản ví dụ”.",
        "Kết quả cần được giới hạn bởi dữ liệu trong quan hệ hoặc hằng số liên quan; tránh công thức trả ra phần bù không bị chặn."
      ],
      "exampleTitle": "Sinh viên có ít nhất một kết quả đạt",
      "example": "Biến s phải thuộc SV. Biến k thuộc KQ, liên kết cùng MaSV và điểm từ 5. Nếu thiếu điều kiện k.MaSV = s.MaSV, một kết quả đạt của người khác có thể làm sai toàn bộ truy vấn.",
      "code": "{ s | SV(s) ∧ ∃k (KQ(k)\n      ∧ k.MaSV = s.MaSV ∧ k.Diem ≥ 5) }\n\nDRC: mã, tên sinh viên lớp L1\n{ <ma, ten> | ∃lop\n  (SV(ma, ten, lop) ∧ lop = 'L1') }",
      "mistake": "∃ không có nghĩa “tồn tại đúng một”. Ký pháp và quy tắc an toàn có thể được trình bày khác nhau theo giáo trình; cần giữ đúng miền và điều kiện liên kết.",
      "check": "Có sinh viên không có kết quả nào. Người đó có thỏa “tồn tại kết quả đạt” không?",
      "checkAnswer": "Không. Không có k nào thỏa các điều kiện. Điều này khác với các mệnh đề dùng “mọi” trên tập rỗng."
    },
    {
      "id": 7,
      "title": "Ràng buộc toàn vẹn",
      "short": "Ràng buộc toàn vẹn",
      "description": "Miền, thực thể, tham chiếu và thao tác có thể gây vi phạm.",
      "points": [
        "Miền: Diem trong [0,10], SoTC nguyên dương. Thực thể: PK duy nhất và không NULL. Tham chiếu: FK phải có đối tượng được tham chiếu phù hợp.",
        "Với FK KQ.MaSV → SV.MaSV, thêm/sửa MaSV ở KQ có thể vi phạm. Xóa/sửa khóa MaSV ở SV cũng có thể gây vi phạm.",
        "Xóa ở bảng con không tự gây mồ côi theo FK đó. Sửa HoTen không đổi khóa nên không ảnh hưởng chính FK này.",
        "Hành vi khi xóa/sửa bộ cha phụ thuộc RESTRICT/NO ACTION/CASCADE/SET NULL và ràng buộc đi kèm. Không tự mặc định xóa dây chuyền."
      ],
      "exampleTitle": "Thêm điểm cho sinh viên chưa tồn tại",
      "example": "KQ(S99, CSDL, 7) có điểm hợp lệ nhưng vi phạm tham chiếu nếu SV không có S99. Phải kiểm tra độc lập từng ràng buộc.",
      "code": "CONSTRAINT PK_KQ PRIMARY KEY (MaSV, MaMon)\nCONSTRAINT FK_KQ_SV FOREIGN KEY (MaSV)\n  REFERENCES SV(MaSV)\nDiem DECIMAL(4,2) NOT NULL\nCONSTRAINT CK_DIEM CHECK (Diem BETWEEN 0 AND 10)",
      "mistake": "Ví dụ ở trên là các mảnh khai báo minh họa; xem câu CREATE TABLE hoàn chỉnh trong PDF. Một CHECK đơn giản trên dòng thường không đủ diễn tả ràng buộc liên nhiều bảng.",
      "check": "Xóa sinh viên đang có dòng KQ có chắc luôn xóa được không?",
      "checkAnswer": "Không. Phải xem chính sách FK và các ràng buộc khác. Nếu không có hành động xử lý phù hợp, hệ quản trị thường từ chối thao tác làm mất tham chiếu."
    },
    {
      "id": 8,
      "title": "Phụ thuộc hàm và chuẩn hóa",
      "short": "FD, khóa, chuẩn hóa",
      "description": "Bao đóng, khóa ứng viên, phủ tối thiểu và phép tách.",
      "points": [
        "X → Y: hai bộ bằng nhau trên X phải bằng nhau trên Y trong mọi trạng thái hợp lệ. Không suy ngược Y → X khi đề không cho.",
        "Tính X⁺: bắt đầu T=X; nếu U⊆T với U→V thì thêm V; lặp đến khi không đổi. X là siêu khóa khi X⁺ chứa mọi thuộc tính.",
        "Tìm tất cả khóa: thuộc tính không ở vế phải bắt buộc có; thử thêm thuộc tính còn lại và kiểm tra tối thiểu. Không chỉ tìm một khóa rồi dừng.",
        "Phủ tối thiểu: tách vế phải, rút thuộc tính dư ở vế trái, loại FD dư. Khi thử bỏ FD, tính bao đóng trên tập đã loại FD đó.",
        "3NF: mọi FD không tầm thường X→A có X là siêu khóa hoặc A là thuộc tính khóa. BCNF yêu cầu X là siêu khóa.",
        "Không mất thông tin khác bảo toàn FD. Với tách hai bảng: giao xác định toàn bộ ít nhất một bảng theo F là điều kiện không mất thông tin."
      ],
      "exampleTitle": "Bao đóng, khóa và dạng chuẩn",
      "example": "R(ABCD), F={A→B, B→C, A→D}. A⁺=ABCD. A bắt buộc vì không ở vế phải, nên khóa duy nhất A. R ở 1NF thì đạt 2NF, nhưng B→C vi phạm 3NF. Tách BC và ABD: không mất thông tin do giao B xác định BC; bảo toàn FD; hai bảng đều BCNF.",
      "code": "A⁺: {A} → {A,B} → {A,B,C} → {A,B,C,D}\n\nVí dụ nhiều khóa:\nR(ABCD), F={A→B, B→A, C→D}\nC bắt buộc. AC⁺=ABCD, BC⁺=ABCD.\nTất cả khóa: AC và BC.\n\n3NF nhưng không BCNF:\nR(ABC), F={AB→C, C→B}\nKhóa: AB, AC. C→B vi phạm BCNF.\nTách CB, AC: không mất thông tin,\nnhưng không bảo toàn AB→C.",
      "mistake": "AB→C cần cả A và B, không tách vế trái thành A→C, B→C. Có thể tách vế phải A→BC thành A→B, A→C. Tìm mọi khóa trước khi xác định thuộc tính khóa và dạng chuẩn.",
      "check": "Nếu X⁺=R, đã đủ kết luận X là khóa ứng viên chưa?",
      "checkAnswer": "Chưa. Chỉ kết luận X là siêu khóa. Cần chứng minh không có tập con thực sự nào của X vẫn xác định toàn bộ R."
    }
  ]
};
