'use strict';
const slides = [
 ['1','32–39','Mô hình dữ liệu'],
 ['2','8–25, 27–42','Thực thể, thuộc tính, khóa, mối kết hợp và bản số'],
 ['3','13–28, 30–34','Mô hình quan hệ, các loại khóa và chuyển đổi ER'],
 ['4','17–30, 44–52','Phép chọn, chiếu và kết'],
 ['5','15–19, 42, 61–62','Khai báo ràng buộc, DISTINCT và ORDER BY'],
 ['5','73–95, 97–110','Truy vấn lồng, thống kê, GROUP BY và HAVING'],
 ['5','119–121, 133–141','Kết nối, DELETE và UPDATE'],
 ['7','11–18','Các loại ràng buộc toàn vẹn']
];
const scenario = 'Mỗi lớp có mã và tên, có thể chưa có sinh viên. Mỗi sinh viên có mã, họ tên và thuộc đúng một lớp. Mỗi môn có mã, tên và số tín chỉ. Một sinh viên có thể đăng ký nhiều môn, một môn có thể chưa có ai hoặc có nhiều người đăng ký. Mỗi cặp sinh viên và môn chỉ được đăng ký một lần. Ngày đăng ký bắt buộc. Điểm từ 0 đến 10. Khi chưa chấm, điểm để NULL.';
const schema = [
 ['LOP','MaLop','TenLop'],['SV','MaSV','HoTen, MaLop'],['MON','MaMon','TenMon, SoTC'],['DK','MaSV, MaMon','NgayDK, Diem']
];
const refs='SV.MaLop → LOP.MaLop bắt buộc NOT NULL. DK.MaSV → SV.MaSV và DK.MaMon → MON.MaMon đều không được NULL vì nằm trong khóa chính ghép.';
const sample='L1 có An (S1), Bình (S2). L2 có Chi (S3). L3 chưa có sinh viên. Các mã CSDL, CTDL ứng với môn 3 tín chỉ, MMT có 2. An đăng ký CSDL được 8 và CTDL được 6. Bình đăng ký CSDL được 4 và CTDL chưa có điểm. Chi chưa đăng ký môn nào.';
const sql=[
 ['Lọc và sắp xếp','Lấy mã sinh viên cùng điểm CSDL từ 5 đến 10. Điểm cao trước, trùng điểm thì mã tăng dần.',
 `SELECT MaSV, Diem
FROM DK
WHERE MaMon = 'CSDL' AND Diem BETWEEN 5 AND 10
ORDER BY Diem DESC, MaSV ASC;`,
 'BETWEEN lấy cả hai đầu mút. Chỉ S1 đạt điều kiện với điểm 8. Nếu lọc hai môn, viết (MaMon = \'CSDL\' OR MaMon = \'CTDL\') AND Diem >= 5 để tránh sai do thứ tự ưu tiên.'],
 ['Loại trùng','Liệt kê mã sinh viên đã đăng ký ít nhất một môn, mỗi mã xuất hiện một lần.',
 `SELECT DISTINCT MaSV FROM DK;`,'Kết quả gồm S1 và S2. DISTINCT xét cả tổ hợp cột được chọn. Thêm MaMon sẽ làm thay đổi ý nghĩa.'],
 ['Kết nhiều bảng','Liệt kê họ tên và tên các môn 3 tín chỉ mà sinh viên lớp L1 đã đăng ký.',
 `SELECT s.HoTen, m.TenMon
FROM SV s INNER JOIN DK d ON d.MaSV = s.MaSV
INNER JOIN MON m ON m.MaMon = d.MaMon
WHERE s.MaLop = 'L1' AND m.SoTC = 3;`,
 'Đi qua DK vì SV và MON không nối trực tiếp với nhau. Có bốn lượt đăng ký thỏa mãn, kể cả lượt chưa có điểm.'],
 ['Giữ nhóm rỗng','Đếm sinh viên từng lớp, kể cả lớp chưa có sinh viên.',
 `SELECT l.MaLop, l.TenLop, COUNT(s.MaSV) AS SiSo
FROM LOP l LEFT JOIN SV s ON s.MaLop = l.MaLop
GROUP BY l.MaLop, l.TenLop;`,
 'L1 có 2, L2 có 1, L3 có 0. COUNT(*) sẽ đếm cả dòng có các cột bên phải là NULL của L3. Nếu chỉ đếm SV thỏa điều kiện, đặt điều kiện phía SV trong ON để giữ lớp rỗng.'],
 ['Thống kê có điều kiện','Với môn có ít nhất hai điểm đã chấm, xuất số điểm, tổng, trung bình, thấp nhất và cao nhất.',
 `SELECT MaMon, COUNT(Diem) AS SoDiem, SUM(Diem) AS Tong,
       AVG(Diem) AS TB, MIN(Diem) AS Thap, MAX(Diem) AS Cao
FROM DK
GROUP BY MaMon
HAVING COUNT(Diem) >= 2;`,
 'Chỉ CSDL thỏa với 2 điểm, tổng 12, trung bình 6, thấp nhất 4 và cao nhất 8. COUNT(Diem) bỏ NULL. WHERE lọc từng dòng trước khi nhóm, HAVING lọc các nhóm.'],
 ['So sánh với trung bình','Tìm sinh viên có điểm CSDL cao hơn trung bình của chính môn CSDL.',
 `SELECT MaSV, Diem FROM DK
WHERE MaMon = 'CSDL'
  AND Diem > (SELECT AVG(Diem) FROM DK
              WHERE MaMon = 'CSDL');`,
 'Trung bình là 6 nên lấy S1. Truy vấn con phải lọc cùng môn. Không viết AVG trực tiếp trong WHERE của cùng cấp truy vấn.'],
 ['Kiểm tra tồn tại','Tìm sinh viên có ít nhất một môn đạt 8 điểm trở lên.',
 `SELECT s.MaSV, s.HoTen FROM SV s
WHERE EXISTS (SELECT 1 FROM DK d
              WHERE d.MaSV = s.MaSV AND d.Diem >= 8);`,
 'Chỉ An thỏa. d.MaSV = s.MaSV liên kết truy vấn con với từng sinh viên đang xét.'],
 ['Tìm đối tượng chưa có liên hệ','Lấy sinh viên chưa từng đăng ký CSDL.',
 `SELECT s.MaSV, s.HoTen FROM SV s
WHERE NOT EXISTS (SELECT 1 FROM DK d
                  WHERE d.MaSV = s.MaSV AND d.MaMon = 'CSDL');`,
 'Chỉ Chi thỏa. Lọc một dòng có MaMon khác CSDL có thể lấy nhầm người học cả hai môn và bỏ sót người chưa đăng ký gì.'],
 ['Cập nhật đúng dòng','Ghi 7 điểm cho lượt đăng ký CTDL chưa chấm của S2.',
 `UPDATE DK SET Diem = 7
WHERE MaSV = 'S2' AND MaMon = 'CTDL' AND Diem IS NULL;`,
 'Lọc đủ hai cột của khóa ghép và giữ điều kiện chưa chấm. Nếu đã có điểm, câu lệnh không sửa dòng nào.'],
 ['Xóa có điều kiện','Hủy đăng ký CTDL của S2 nếu chưa có điểm. Xét độc lập với câu cập nhật.',
 `DELETE FROM DK
WHERE MaSV = 'S2' AND MaMon = 'CTDL' AND Diem IS NULL;`,
 'Chỉ xóa quan hệ đăng ký. Trên giấy, thử thay DELETE bằng SELECT * và giữ WHERE để hình dung đúng các dòng bị tác động.'],
 ['Khai báo ràng buộc','Tạo bảng DK. Các mã tham chiếu đã là khóa chính kiểu VARCHAR(12). Ngày đăng ký bắt buộc, điểm có thể trống.',
 `CREATE TABLE DK (
  MaSV VARCHAR(12) NOT NULL,
  MaMon VARCHAR(12) NOT NULL,
  NgayDK DATE NOT NULL,
  Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10),
  PRIMARY KEY (MaSV, MaMon),
  FOREIGN KEY (MaSV) REFERENCES SV(MaSV),
  FOREIGN KEY (MaMon) REFERENCES MON(MaMon)
);`,
 'Mỗi cặp chỉ xuất hiện một lần. Nếu đề bắt buộc điểm, phải thêm NOT NULL. CHECK cho phép kết quả UNKNOWN khi Diem là NULL.']
];
const lessons=[
 {n:1,title:'Mô hình dữ liệu',intro:'Phân biệt ba mức mô hình và giải thích vai trò trong thiết kế.',blocks:[
 ['Mô hình dữ liệu gồm những gì?','Mô hình dữ liệu là hệ khái niệm dùng để mô tả cấu trúc dữ liệu, các ràng buộc và thao tác trên dữ liệu. Ví dụ với quản lý lớp, ta mô tả sinh viên và lớp, quy định mỗi sinh viên thuộc đúng một lớp, rồi xác định thao tác như tra cứu sĩ số.'],
 ['Ba mức trong cùng một bài toán',[
 'Mức quan niệm diễn tả nghiệp vụ bằng thực thể, thuộc tính và mối kết hợp. Ví dụ SINHVIEN thuộc LOP. Người thiết kế dùng mô hình này để kiểm tra yêu cầu với người dùng.',
 'Mức cài đặt biểu diễn dữ liệu theo mô hình mà hệ quản trị hỗ trợ. Ví dụ dùng bảng SV với cột MaLop tham chiếu bảng LOP để hiện thực liên kết.',
 'Mức vật lý mô tả cách lưu và truy xuất dữ liệu. Ví dụ tổ chức tệp và lập chỉ mục cho MaLop để hỗ trợ tra cứu theo lớp.']],
 ['Cách viết câu phân biệt','Nêu khái niệm, chọn một tiêu chí phân biệt rồi minh họa bằng cùng một ví dụ ở từng mức. Đề cương hỏi ba mức của mô hình dữ liệu. Hãy dùng đúng các tên quan niệm, cài đặt và vật lý.']
 ],drills:[['Một cửa hàng quản lý khách hàng và đơn hàng. Minh họa ba mức mô hình dữ liệu.','Quan niệm mô tả khách hàng đặt đơn. Cài đặt có KH(MaKH, TenKH) và DON(MaDon, MaKH) với khóa ngoại MaKH. Vật lý có thể tạo chỉ mục DON.MaKH để hỗ trợ tra cứu đơn theo khách.'],['“Mỗi sinh viên thuộc đúng một lớp” thuộc thành phần nào?','Đó là ràng buộc nghiệp vụ. Hai tập thực thể và mối kết hợp mô tả cấu trúc. Việc thêm sinh viên là thao tác.']]},
 {n:2,title:'Thực thể và mối kết hợp',intro:'Đọc bản số (min, max), tìm thuộc tính và vẽ sơ đồ ER.',blocks:[
 ['Từ đối tượng cụ thể đến tập thực thể','An có mã S1 là một thực thể. SV là tập các thực thể sinh viên cùng loại. HoTen mô tả sinh viên, MaSV là khóa phân biệt từng người. Đăng ký là mối kết hợp nối sinh viên với môn.'],
 ['Hai cách phân loại thuộc tính',['Đơn và phức hợp xét khả năng chia nhỏ có ý nghĩa. MaSV là đơn. Địa chỉ có thể tách thành số nhà, đường và phường nên là phức hợp khi cần quản lý từng phần.','Đơn trị và đa trị xét số giá trị trên mỗi thực thể. Một ngày sinh là đơn trị. Danh sách số điện thoại có thể đa trị. Một thuộc tính phức hợp vẫn có thể đơn trị.']],
 ['Đọc bản số ở từng đầu','Cặp (min, max) sát thực thể X cho biết một X tham gia ít nhất và nhiều nhất bao nhiêu lần. Min 0 là tùy chọn, min 1 là bắt buộc. Max ở hai đầu cho biết 1–1, 1–N hay N–N. Ví dụ mỗi người có tối đa một thẻ và mỗi thẻ thuộc đúng một người là 1–1, với (0,1) ở người và (1,1) ở thẻ.'],
 ['Bài toán xuyên suốt',scenario],['Sơ đồ ER mẫu','ER'],
 ['Cách kiểm tra hình','Đọc từ SV sang LOP rồi đọc ngược lại. Một SV thuộc đúng một lớp, một lớp có từ 0 đến nhiều SV. Hai đầu Đăng ký đều (0,N). NgayDK và Diem phụ thuộc vào cặp SV và MON, nên nối với mối kết hợp Đăng ký.']
 ],drills:[['Nếu mọi môn đều phải có ít nhất một người đăng ký thì đầu nào thay đổi?','Ở mối kết hợp Đăng ký, phía MON chuyển từ (0,N) thành (1,N). Phía SV không đổi.'],['Nếu một người thi nhiều lần thì điểm còn là thuộc tính duy nhất của cặp SV và MON không?','Không. Cần phân biệt từng lần thi, chẳng hạn thêm thực thể lần thi và dùng số lần trong định danh.']]},
 {n:3,title:'Quan hệ và chuyển đổi ER',intro:'Xác định khóa, đích tham chiếu và khóa ngoại bắt buộc.',blocks:[
 ['Lược đồ và thể hiện','Quan hệ là tập các bộ trên một tập thuộc tính. Mỗi thuộc tính có miền giá trị cho phép. SV(MaSV, HoTen, MaLop) là lược đồ. Tập các dòng sinh viên ở thời điểm đang xét là thể hiện. Một bộ cụ thể là (S1, An, L1).'],
 ['Đặc trưng cần nêu','Các bộ phân biệt, thứ tự bộ và cách sắp xếp cột không làm thay đổi nghĩa khi nhận diện theo tên thuộc tính. Mỗi thuộc tính có tên phân biệt trong lược đồ. Mỗi ô mang một giá trị nguyên tử thuộc miền tương ứng trong mô hình quan hệ cơ bản.'],
 ['Phân biệt năm loại khóa',['Siêu khóa xác định duy nhất mỗi bộ. Nếu MaSV duy nhất thì (MaSV, HoTen) là siêu khóa.','Khóa ứng viên là siêu khóa tối thiểu theo bao hàm. Bỏ bất kỳ thuộc tính nào của nó đều mất tính duy nhất. MaSV là một ví dụ.','Khóa chính là một khóa ứng viên được chọn. Khóa chính ghép gồm nhiều thuộc tính, ví dụ (MaSV, MaMon) của DK. Từng cột trong cặp có thể lặp, cả cặp không được trùng.','Khóa ngoại dùng để tham chiếu một khóa phù hợp ở bảng đích và có thể lặp. Một cột có thể vừa là thành phần của khóa chính vừa là khóa ngoại.']],
 ['Ba bước chuyển sơ đồ bài 2',['Mỗi tập thực thể thành một quan hệ. Chọn định danh làm khóa chính.','Với 1–N, đưa khóa phía 1 sang phía N. Nếu mỗi thực thể phía N phải gắn với đúng một thực thể phía 1, khai báo FK đó NOT NULL.','Với N–N, tạo bảng nối có hai FK cùng thuộc tính mối kết hợp. Chọn cặp FK làm khóa nếu mỗi cặp chỉ xuất hiện một lần.']],
 ['Bài giải với khóa chính gạch chân','SCHEMA'],['Quy ước trình bày','Gạch chân nét liền các cột khóa chính. Khóa ngoại có thể ghi bằng mũi tên, gạch chân nét đứt hoặc ghi chú. Luôn ghi rõ đích tham chiếu và giữ cùng cách viết suốt bài.']
 ],drills:[['Lớp có thể trống có làm cho SV.MaLop được NULL không?','Không. SV.MaLop bắt buộc do mỗi sinh viên phải thuộc đúng một lớp. Lớp chưa có sinh viên chỉ có nghĩa là không có dòng SV tham chiếu lớp đó.'],['Có thể lấy HoTen làm khóa vì dữ liệu mẫu không trùng tên không?','Không đủ căn cứ. Cần một quy tắc duy nhất áp dụng cho mọi thể hiện hợp lệ.']]},
 {n:4,title:'Đại số quan hệ',intro:'Viết biểu thức chọn, chiếu và kết với đúng cột đầu ra.',blocks:[
 ['Dữ kiện dùng chung','SCHEMA'],['Thử kết quả bằng dữ liệu nhỏ',sample],
 ['Đọc yêu cầu theo ba câu hỏi',['Cần lấy dòng nào? Dùng σ để chọn bộ thỏa điều kiện.','Cần những bảng nào? Dùng ⋈ với điều kiện so khớp khóa. Kết tự nhiên so bằng nhau trên tất cả cột cùng tên.','Đề đòi cột nào? Dùng π lấy đúng các thuộc tính ấy. Kết quả theo ngữ nghĩa tập hợp sẽ bỏ bộ trùng.']],
 ['Một bảng · lấy mã và tên sinh viên lớp L1',{code:"π[MaSV, HoTen] (σ[MaLop = 'L1'] (SV))",note:'Chọn trước, chiếu sau. Giữ MaLop để lọc. Được (S1, An) và (S2, Bình). Ngoặc vuông chỉ phần chỉ số.'}],
 ['Nhiều bảng · lấy mã và tên người có điểm CSDL từ 5',{code:"T ← σ[MaMon = 'CSDL' ∧ Diem ≥ 5] (DK)\nU ← SV ⋈[SV.MaSV = T.MaSV] T\nKQ ← π[SV.MaSV, HoTen] (U)",note:'Giữ MaSV để nối hai bảng. Kết quả chỉ có (S1, An). Nếu dùng kết tự nhiên, SV và T ở đây chỉ trùng tên cột MaSV.'}],
 ['Ba bảng · tên môn mà sinh viên L1 đã đăng ký',{code:"A ← σ[MaLop = 'L1'] (SV)\nB ← A ⋈[A.MaSV = DK.MaSV] DK\nC ← B ⋈[B.MaMon = MON.MaMon] MON\nKQ ← π[TenMon] (C)",note:'DK là bảng nối. Chiếu đúng TenMon, dù có nhiều sinh viên đăng ký cùng môn. B.MaMon đến từ DK.'}]
 ],drills:[['Viết biểu thức lấy tên các môn có đúng 3 tín chỉ.','π[TenMon] (σ[SoTC = 3] (MON)). Không chiếu thêm MaMon nếu đề chỉ yêu cầu tên.'],['Vì sao không chiếu mỗi HoTen trước khi kết SV với DK?','Sẽ mất MaSV dùng để kết.']]},
 {n:5,title:'Truy vấn SQL',intro:'Luyện 11 nhóm kiến thức từ SELECT đến khai báo ràng buộc.',blocks:[
 ['Lược đồ dùng chung','SCHEMA'],['Dữ liệu để tự đối chiếu',sample],
 ['Nhận dạng yêu cầu',['Cần các dòng khớp ở cả hai bảng thì dùng INNER JOIN. Cần giữ cả đối tượng chưa có dữ liệu liên quan thì bắt đầu từ bảng chứa mọi đối tượng rồi LEFT JOIN.','Lọc từng dòng bằng WHERE. Lọc theo COUNT, SUM, AVG, MIN hoặc MAX của nhóm bằng HAVING. Nhóm theo mã và các cột mô tả cần xuất, tránh gộp nhầm người trùng tên.','“Chưa từng” thường dùng NOT EXISTS. “Cao hơn trung bình” dùng truy vấn con lấy AVG với đúng phạm vi.','Đối chiếu đủ 11 nhóm trong đề cương gồm truy vấn cơ bản, điều kiện, loại trùng, sắp xếp, kết bảng, hàm thống kê, gom nhóm, truy vấn lồng, cập nhật, xóa và khai báo ràng buộc.']],
 ['Luyện viết SQL','SQL']
 ],drills:[['Dùng WHERE COUNT(*) >= 2 được không?','Không ở cùng cấp nhóm. Dùng GROUP BY rồi HAVING COUNT(*) >= 2. WHERE chạy ở bước lọc dòng trước khi nhóm.'],['Đếm số lượt đăng ký và số lượt đã có điểm khác nhau thế nào?','Trong DK, COUNT(*) đếm mọi lượt, COUNT(Diem) chỉ đếm lượt có điểm. Trong ví dụ lần lượt là 4 và 3.']]},
 {n:7,title:'Ràng buộc toàn vẹn',intro:'Tìm quy tắc bị vi phạm, nêu hậu quả và đề xuất cách xử lý.',blocks:[
 ['Lược đồ đang xét','SCHEMA'],['Dữ liệu mẫu',sample],
 ['Bốn nhóm ràng buộc',['Miền giá trị giới hạn kiểu và khoảng hợp lệ, ví dụ điểm từ 0 đến 10. CHECK (Diem BETWEEN 0 AND 10) kiểm tra khoảng.','Khóa chính phân biệt từng bộ. Các cột của khóa chính không được NULL và không được trùng cả tổ hợp.','Toàn vẹn tham chiếu đòi hỏi mã tham chiếu khác NULL phải khớp một khóa ở bảng đích.','NOT NULL bắt buộc có giá trị. Một khóa ngoại đơn được phép bỏ trống hay không phụ thuộc vào nghiệp vụ và ràng buộc đi kèm.']],
 ['Thêm một đăng ký cho S9 chưa có trong SV','Vi phạm FK DK.MaSV. Nếu chấp nhận sẽ có đăng ký không xác định được sinh viên. Từ chối dòng, sửa về mã hợp lệ hoặc tạo sinh viên hợp lệ trước khi thêm DK.'],
 ['Sửa điểm của S1 môn CSDL thành 12','Vi phạm miền giá trị. Kết quả sai sẽ ảnh hưởng thống kê. Dùng CHECK giới hạn điểm và từ chối cập nhật. Đặt Diem thành NULL được phép trong bài này vì có thể chưa chấm.'],
 ['Xóa lớp L1 hoặc đổi mã lớp khi SV còn dùng L1','Vi phạm tham chiếu nếu giữ nguyên các dòng SV. Có thể từ chối thao tác hoặc chuyển sinh viên sang lớp hợp lệ trước. Không tự giả định xóa dây chuyền. SET NULL không phù hợp với SV.MaLop bắt buộc.'],
 ['Sửa mã sinh viên trong DK dẫn đến trùng cặp','Đổi (S2, CSDL) thành (S1, CSDL) trùng với dòng sẵn có dù S1 tồn tại. Khóa chính ghép bị vi phạm. Giữ nguyên dữ liệu, kiểm tra lại đúng lượt cần sửa.']
 ],drills:[['Đổi ngày đăng ký thành NULL có hợp lệ không?','Không. NgayDK được khai báo NOT NULL. Mất ngày đăng ký sẽ thiếu thông tin bắt buộc nên hệ quản trị cần từ chối.'],['Xóa một dòng DK có làm hỏng FK từ DK sang SV không?','Bản thân thao tác xóa dòng con không gây mồ côi theo FK này. Nếu có quy tắc khác, phải xét riêng.']]}
];
const exams=[
 {id:'A',name:'Quản lý bán hàng',desc:'Khách hàng, đơn hàng và sản phẩm',story:'Khách hàng có mã và tên, có thể chưa đặt đơn nào. Mỗi đơn có mã, ngày đặt và thuộc đúng một khách. Sản phẩm có mã, tên và đơn giá, có thể chưa được bán. Mỗi đơn gồm ít nhất một sản phẩm. Mỗi sản phẩm xuất hiện tối đa một dòng trong cùng đơn. Cần lưu số lượng mua ở từng dòng. Giả sử đơn giá ổn định, số lượng là số nguyên dương và bắt buộc có giá trị.',
 schema:[['KH','MaKH','TenKH'],['DON','MaDon','NgayDat, MaKH'],['SP','MaSP','TenSP, DonGia'],['CT','MaDon, MaSP','SoLuong']],
 refs:'DON.MaKH → KH.MaKH bắt buộc NOT NULL. CT.MaDon → DON.MaDon và CT.MaSP → SP.MaSP đều không được NULL vì thuộc khóa chính ghép. CT.SoLuong cũng bắt buộc NOT NULL.',
 parts:[
 ['Lý thuyết','Phân biệt siêu khóa, khóa ứng viên và khóa chính. Dùng bảng sản phẩm để minh họa.','Siêu khóa xác định duy nhất mỗi bộ. Khóa ứng viên là siêu khóa tối thiểu theo bao hàm. Khóa chính là khóa ứng viên được chọn. MaSP là khóa ứng viên được chọn làm khóa chính. (MaSP, TenSP) là siêu khóa nhưng có thể bỏ TenSP.'],
 ['Vẽ ER','Xác định các tập thực thể, khóa, thuộc tính, mối kết hợp và bản số ở mỗi đầu. Vẽ sơ đồ hoàn chỉnh.','ER'],
 ['Chuyển lược đồ','Chuyển mô hình trên thành các quan hệ. Gạch chân khóa chính, chỉ đích tham chiếu và những khóa ngoại bắt buộc.','SCHEMA'],
 ['Đại số quan hệ','a) Tìm mã và tên sản phẩm có đơn giá từ 100000. b) Lấy tên khách đã mua sản phẩm P01.',`a) π[MaSP, TenSP] (σ[DonGia ≥ 100000] (SP))
b) T ← σ[MaSP = 'P01'] (CT)
   U ← DON ⋈[DON.MaDon = T.MaDon] T
   KQ ← π[TenKH] (KH ⋈[KH.MaKH = U.MaKH] U)`],
 ['Viết SQL','a) Tìm mã, tên sản phẩm có giá từ 100000 đến 500000, sắp giá giảm, mã tăng. b) Xuất mã, tên và số đơn mỗi khách, kể cả khách chưa mua. c) Xuất mã đơn và tổng tiền của các đơn có tổng tiền trên 1000000. d) Lấy mã và tên sản phẩm chưa từng bán. e) Tăng 5% đơn giá sản phẩm có giá dưới 100000. Các câu xét độc lập.',`-- a
SELECT MaSP, TenSP FROM SP
WHERE DonGia BETWEEN 100000 AND 500000
ORDER BY DonGia DESC, MaSP ASC;
-- b
SELECT k.MaKH, k.TenKH, COUNT(d.MaDon) AS SoDon
FROM KH k LEFT JOIN DON d ON d.MaKH = k.MaKH
GROUP BY k.MaKH, k.TenKH;
-- c
SELECT c.MaDon, SUM(c.SoLuong * s.DonGia) AS TongTien
FROM CT c INNER JOIN SP s ON c.MaSP = s.MaSP
GROUP BY c.MaDon HAVING SUM(c.SoLuong * s.DonGia) > 1000000;
-- d
SELECT s.MaSP, s.TenSP FROM SP s
WHERE NOT EXISTS (SELECT 1 FROM CT c WHERE c.MaSP = s.MaSP);
-- e
UPDATE SP SET DonGia = DonGia * 1.05 WHERE DonGia < 100000;`,'Ở câu b, COUNT(d.MaDon) bỏ qua giá trị NULL của khách chưa mua. Ở câu c, tính số lượng nhân đơn giá cho từng sản phẩm rồi cộng theo đơn. Câu d kiểm tra từng sản phẩm xem có dòng CT tương ứng hay chưa.'],
 ['Ràng buộc toàn vẹn','Một dòng CT được thêm với số lượng 0. Sau đó người dùng muốn xóa một khách còn đơn hàng. Xét riêng mỗi thao tác, nêu hậu quả và cách xử lý.','Số lượng 0 sai miền và khiến chi tiết mua không hợp lệ. Khai báo SoLuong INT NOT NULL CHECK (SoLuong > 0). Xóa KH còn DON có thể để lại đơn mất khách. Dùng FK DON.MaKH tham chiếu KH.MaKH và từ chối xóa khi còn đơn. Yêu cầu mỗi đơn có ít nhất một dòng CT cần kiểm tra bổ sung, bản thân FK của CT không bảo đảm điều này.']
 ]},
 {id:'B',name:'Quản lý nhân sự',desc:'Phòng ban, nhân viên và dự án',story:'Phòng ban có mã và tên, có thể chưa có nhân viên. Mỗi nhân viên có mã, họ tên, lương và thuộc đúng một phòng. Mỗi dự án có mã và tên. Nhân viên có thể tham gia nhiều dự án hoặc chưa tham gia. Dự án có thể có nhiều người hoặc chưa có ai. Mỗi cặp nhân viên và dự án có tối đa một lần phân công. Mỗi phân công phải ghi số giờ nguyên từ 1 đến 200.',
 schema:[['PHONG','MaP','TenP'],['NV','MaNV','HoTen, Luong, MaP'],['DA','MaDA','TenDA'],['PC','MaNV, MaDA','SoGio']],
 refs:'NV.MaP → PHONG.MaP bắt buộc NOT NULL. PC.MaNV → NV.MaNV và PC.MaDA → DA.MaDA đều thuộc khóa chính ghép nên không được NULL. PC.SoGio cũng bắt buộc NOT NULL.',
 parts:[
 ['Lý thuyết','Phân biệt thuộc tính phức hợp với thuộc tính đa trị. Cho ví dụ về nhân viên.','Phức hợp là chia được thành các phần có ý nghĩa, như họ tên tách thành họ, tên đệm và tên. Đa trị là có thể mang nhiều giá trị ở cùng một thực thể, như nhiều số điện thoại. Một họ tên phức hợp vẫn có thể là đơn trị.'],
 ['Vẽ ER','Vẽ ER, ghi rõ khóa và bản số. Giải thích tại sao số giờ không thuộc riêng nhân viên hoặc dự án.','ER'],
 ['Chuyển lược đồ','Chuyển thành các quan hệ. Chỉ ra khóa chính, khóa ghép, các FK và điều kiện không nhận NULL.','SCHEMA'],
 ['Đại số quan hệ','a) Lấy mã và tên nhân viên có lương trên 12000000. b) Liệt kê tên dự án có nhân viên phòng P1 tham gia.',`a) π[MaNV, HoTen] (σ[Luong > 12000000] (NV))
b) T ← σ[MaP = 'P1'] (NV)
   U ← T ⋈[T.MaNV = PC.MaNV] PC
   KQ ← π[TenDA] (U ⋈[U.MaDA = DA.MaDA] DA)`],
 ['Viết SQL','a) Lấy mã và họ tên người có lương cao hơn trung bình toàn công ty. b) Liệt kê mã phòng khác nhau có người tham gia dự án D1. c) Xuất mã, tên và số người của mỗi dự án, kể cả dự án trống. d) Lấy mã nhân viên và tổng số giờ của người làm trên 100 giờ tính trên mọi dự án. e) Xóa phân công của N1 cho D2 nếu số giờ dưới 5. Xét độc lập.',`-- a
SELECT MaNV, HoTen FROM NV WHERE Luong > (SELECT AVG(Luong) FROM NV);
-- b
SELECT DISTINCT n.MaP FROM NV n
INNER JOIN PC p ON p.MaNV = n.MaNV WHERE p.MaDA = 'D1';
-- c
SELECT d.MaDA, d.TenDA, COUNT(p.MaNV) AS SoNguoi
FROM DA d LEFT JOIN PC p ON d.MaDA = p.MaDA
GROUP BY d.MaDA, d.TenDA;
-- d
SELECT MaNV, SUM(SoGio) AS TongGio FROM PC
GROUP BY MaNV HAVING SUM(SoGio) > 100;
-- e
DELETE FROM PC WHERE MaNV = 'N1' AND MaDA = 'D2' AND SoGio < 5;`,'Ở câu b, nhiều người cùng phòng có thể cùng tham gia D1 nên dùng DISTINCT. Câu c giữ mọi dự án bằng LEFT JOIN. Câu d lọc tổng bằng HAVING vì một người có thể đủ giờ nhờ nhiều dự án.'],
 ['Ràng buộc toàn vẹn','Khai báo PC, biết mã ở hai bảng đích có kiểu VARCHAR(12). Phân tích trường hợp đổi SoGio thành NULL và thêm một cặp đã tồn tại.',`CREATE TABLE PC (
  MaNV VARCHAR(12) NOT NULL REFERENCES NV(MaNV),
  MaDA VARCHAR(12) NOT NULL REFERENCES DA(MaDA),
  SoGio INT NOT NULL CHECK (SoGio BETWEEN 1 AND 200),
  PRIMARY KEY (MaNV, MaDA)
);`,'Giờ NULL làm mất thông tin bắt buộc. NOT NULL từ chối cập nhật. Thêm trùng cặp làm lặp phân công và có thể gây đếm hai lần. Khóa chính ghép từ chối thao tác này.']
 ]}
];
