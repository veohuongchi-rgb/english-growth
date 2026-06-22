import { MonthlyRoadmap, VocabTopic, CommandItem, MathModule, TestQuestion } from "./types";

export const initialRoadmaps: MonthlyRoadmap[] = [
  {
    id: "06-2026",
    name: "Tháng 6/2026",
    coreContent: "Chủ đề Chào hỏi & Giới thiệu bản thân. Phát âm IPA các phụ âm cơ bản.",
    kpiTarget: "Giới thiệu bản thân lưu loát bằng tiếng Anh trong 1.5 phút (Tên, tuổi, trường công tác, lý do tham gia lớp học).",
    evidenceNeeded: "File ghi âm thuyết trình giới thiệu bản thân (.mp3 hoặc .wav) kèm kịch bản viết tay.",
    progress: 100,
    completed: true,
  },
  {
    id: "07-2026",
    name: "Tháng 7/2026",
    coreContent: "Từ vựng về Gia đình & Trường học. Thực hành giao tiếp cơ bản.",
    kpiTarget: "Viết được email ngắn giới thiệu đồng nghiệp mới và mô tả trường tiểu học của mình.",
    evidenceNeeded: "Bản chụp email tiếng Anh (100 từ) và danh sách từ vựng gia đình.",
    progress: 100,
    completed: true,
  },
  {
    id: "08-2026",
    name: "Tháng 8/2026",
    coreContent: "Tiếng Anh chuyên Toán: Số đếm (Numbers) và Phép cộng (Addition).",
    kpiTarget: "Hướng dẫn giải 3 bài toán cộng lớp 4 bằng tiếng Anh độc thoại.",
    evidenceNeeded: "Video quay giáo viên giảng bài toán cộng trên bảng (khoảng 2 phút).",
    progress: 80,
    completed: false,
  },
  {
    id: "09-2026",
    name: "Tháng 9/2026",
    coreContent: "Từ vựng Lớp học & Tiếng Anh chuyên Toán: Phép trừ (Subtraction).",
    kpiTarget: "Tổ chức hoạt động khởi động lớp học bằng 5 câu lệnh tiếng Anh kết hợp phép trừ.",
    evidenceNeeded: "Giáo án hoạt động khởi động (Warm-up) và video giảng thử nghiệm.",
    progress: 0,
    completed: false,
  },
  {
    id: "10-2026",
    name: "Tháng 10/2026",
    coreContent: "Chủ đề Quản lý lớp học & Tiếng Anh chuyên Toán: Phép nhân (Multiplication).",
    kpiTarget: "Kiểm soát lớp học và phân nhóm học tập hoàn toàn bằng tiếng Anh.",
    evidenceNeeded: "File ghi âm hướng dẫn phân chia 4 nhóm và gán vai trò bằng tiếng Anh.",
    progress: 0,
    completed: false,
  },
  {
    id: "11-2026",
    name: "Tháng 11/2026",
    coreContent: "Tiếng Anh chuyên Toán: Phép chia (Division) & Phân số (Fractions).",
    kpiTarget: "Giải thích khái niệm Tử số (numerator), Mẫu số (denominator) & phép chia hết.",
    evidenceNeeded: "Phiếu bài tập tự thiết kế mô tả phân số hình học có kèm nội dung hướng dẫn tiếng Anh.",
    progress: 0,
    completed: false,
  },
  {
    id: "12-2026",
    name: "Tháng 12/2026",
    coreContent: "Chủ đề giao tiếp với phụ huynh học sinh. Ôn tập giữa kỳ.",
    kpiTarget: "Trao đổi qua email hoặc gặp mặt phụ huynh để nhận xét học tập của học sinh học Toán tiếng Anh.",
    evidenceNeeded: "Phiếu nhận xét cá nhân mẫu bằng tiếng Anh gửi phụ huynh (ít nhất 3 mẫu khác nhau).",
    progress: 0,
    completed: false,
  },
  {
    id: "01-2027",
    name: "Tháng 1/2027",
    coreContent: "Tiếng Anh chuyên Toán: Hình học (Geometry). Cách chỉ đường và vị trí.",
    kpiTarget: "Dạy học sinh lớp 4 mô tả 5 hình hình học cơ bản (circle, triangle, rectangle, square, cube).",
    evidenceNeeded: "Silde bài giảng điện tử PowerPoint dạy môn hình học lớp 4 bằng tiếng Anh.",
    progress: 0,
    completed: false,
  },
  {
    id: "02-2027",
    name: "Tháng 2/2027",
    coreContent: "Chủ đề Công nghệ & AI trong giảng dạy tiếng Anh tiểu học.",
    kpiTarget: "Sử dụng các câu lệnh tiếng Anh cơ bản tương tác với chatbot AI để soạn bài tập Toán.",
    evidenceNeeded: "Bản chụp nhật ký hội thoại prompts tiếng Anh cùng kết xuất giáo án từ AI.",
    progress: 0,
    completed: false,
  },
  {
    id: "03-2027",
    name: "Tháng 3/2027",
    coreContent: "Tiếng Anh chuyên Toán: Đo lường (Measurement) - Độ dài, Khối lượng, Thể tích.",
    kpiTarget: "Thực hành đo trực quan và trình bày các đơn vị (centimeter, kilogram, liter) bằng tiếng Anh.",
    evidenceNeeded: "Video quay hoạt động thực hành đo chiều dài sách giáo khoa hoặc cân nặng đồ vật trong lớp.",
    progress: 0,
    completed: false,
  },
  {
    id: "04-2027",
    name: "Tháng 4/2027",
    coreContent: "Xử lý các tình huống sư phạm phát sinh trong lớp học Toán bằng tiếng Anh.",
    kpiTarget: "Khích lệ động viên và nhắc nhở kỷ luật bằng tiếng Anh phản xạ tự nhiên.",
    evidenceNeeded: "File ghi âm trả lời 3 câu hỏi tình huống mẫu do giảng viên chuẩn bị.",
    progress: 0,
    completed: false,
  },
  {
    id: "05-2027",
    name: "Tháng 5/2027",
    coreContent: "Hệ thống hóa toàn bộ kiến thức A2 tiếng Anh tiểu học & Báo cáo tổng kết.",
    kpiTarget: "Hoàn thiện hồ sơ minh chứng trọn vẹn cả năm học và làm bài kiểm tra đầu ra đạt chuẩn A2.",
    evidenceNeeded: "Bản tổng kết tự đánh giá (A2 đạt và 30% B1 tiếp cận) kèm Hồ sơ kịch bản số hóa.",
    progress: 0,
    completed: false,
  },
];

export const vocabTopics: VocabTopic[] = [
  {
    id: "greetings",
    name: "Chào hỏi",
    icon: "Smile",
    items: [
      { id: "g1", word: "Good morning", ipa: "/ɡʊd ˈmɔː.nɪŋ/", vietnamese: "Chào buổi sáng", example: "Good morning, class! How are you today?", exampleVi: "Chào cả lớp! Hôm nay các em có khỏe không?" },
      { id: "g2", word: "How is it going?", ipa: "/haʊ ɪz ɪt ˈɡəʊ.ɪŋ/", vietnamese: "Mọi việc thế nào rồi?", example: "Hello colleague, how is it going today?", exampleVi: "Chào đồng nghiệp, hôm nay mọi việc thế nào rồi?" },
      { id: "g3", word: "Nice to meet you", ipa: "/naɪs tu miːt ju/", vietnamese: "Rất vui được gặp bạn", example: "Nice to meet you, welcome to our primary school.", exampleVi: "Rất vui được gặp bạn, chào mừng đến với trường tiểu học của chúng tôi." },
      { id: "g4", word: "Goodbye", ipa: "/ˌɡʊdˈbaɪ/", vietnamese: "Tạm biệt", example: "Goodbye everyone, see you tomorrow.", exampleVi: "Tạm biệt mọi người, hẹn gặp lại ngày mai." },
    ]
  },
  {
    id: "self_intro",
    name: "Giới thiệu bản thân",
    icon: "User",
    items: [
      { id: "s1", word: "Primary school teacher", ipa: "/ˈpraɪ.mə.ri skuːl ˈtiː.tʃər/", vietnamese: "Giáo viên tiểu học", example: "I am a primary school teacher at Cau Giay School.", exampleVi: "Tôi là một giáo viên tiểu học tại trường Cầu Giấy." },
      { id: "s2", word: "Grade 4", ipa: "/ɡreɪd fɔːr/", vietnamese: "Lớp 4", example: "I primary teach grade 4 students math in English.", exampleVi: "Tôi chủ yếu dạy học sinh lớp 4 môn Toán bằng tiếng Anh." },
      { id: "s3", word: "Improve", ipa: "/ɪmˈpruːv/", vietnamese: "Cải thiện, tiến bộ", example: "I want to improve my English speaking skill this year.", exampleVi: "Tôi muốn cải thiện kỹ năng nói tiếng Anh trong năm nay." },
      { id: "s4", word: "English-teaching non-specialist", ipa: "/ˈɪŋ.ɡlɪʃ ˈtiː.tʃɪŋ nɒn ˈspeʃ.əl.ɪst/", vietnamese: "Giáo viên không chuyên tiếng Anh", example: "As an English-teaching non-specialist, I study daily.", exampleVi: "Là một giáo viên dạy tiếng Anh không chuyên, tôi học tập hàng ngày." },
    ]
  },
  {
    id: "family",
    name: "Gia đình",
    icon: "Users",
    items: [
      { id: "f1", word: "Parents", ipa: "/ˈpeə.rənts/", vietnamese: "Cha mẹ", example: "We invite parents to join our open class.", exampleVi: "Chúng tôi mời phụ huynh tham gia lớp học mở." },
      { id: "f2", word: "Children", ipa: "/ˈtʃɪl.drən/", vietnamese: "Con cái, trẻ em", example: "The teacher loves all children in the classroom.", exampleVi: "Giáo viên yêu thương tất cả trẻ em trong lớp." },
      { id: "f3", word: "Support", ipa: "/səˈpɔːt/", vietnamese: "Hỗ trợ, đồng hành", example: "Family support is very important for learning English.", exampleVi: "Sự đồng hành từ gia đình rất quan trọng trong việc học tiếng Anh." },
      { id: "f4", word: "Siblings", ipa: "/ˈsɪb.lɪŋz/", vietnamese: "Anh chị em ruột", example: "Does the student have any siblings?", exampleVi: "Học sinh đó có anh chị em nào không?" },
    ]
  },
  {
    id: "school",
    name: "Trường học",
    icon: "School",
    items: [
      { id: "sch1", word: "Principal", ipa: "/ˈprɪn.sə.pəl/", vietnamese: "Hiệu trưởng", example: "Our principal supports English-teaching projects.", exampleVi: "Hiệu trưởng trường chúng tôi hỗ trợ các dự án dạy tiếng Anh." },
      { id: "sch2", word: "Staffroom", ipa: "/ˈstɑːf.ruːm/", vietnamese: "Phòng nghỉ giáo viên", example: "Let's discuss the lesson plan in the staffroom.", exampleVi: "Chúng ta cùng thảo luận giáo án trong phòng nghỉ giáo viên nhé." },
      { id: "sch3", word: "Playground", ipa: "/ˈpleɪ.ɡraʊnd/", vietnamese: "Sân trường", example: "Students love running around the school playground.", exampleVi: "Học sinh thích chạy chơi quanh sân trường." },
      { id: "sch4", word: "School yard", ipa: "/skuːl jɑːd/", vietnamese: "Khuôn viên trường", example: "We do morning exercises in the school yard.", exampleVi: "Chúng tôi tập thể dục buổi sáng ở sân trường." },
    ]
  },
  {
    id: "classroom",
    name: "Lớp học",
    icon: "Layers",
    items: [
      { id: "c1", word: "Interactive board", ipa: "/ˌɪn.təˈræk.tɪv bɔːd/", vietnamese: "Bảng tương tác", example: "Tap the answer on our interactive board, please.", exampleVi: "Mời em chạm vào câu trả lời trên bảng tương tác." },
      { id: "c2", word: "Flashcard", ipa: "/ˈflæʃ.kɑːd/", vietnamese: "Thẻ từ học tập", example: "Teachers use flashcards to play vocabulary games.", exampleVi: "Giáo viên sử dụng thẻ từ để chơi trò chơi từ vựng." },
      { id: "c3", word: "Textbook", ipa: "/ˈtekst.bʊk/", vietnamese: "Sách giáo khoa", example: "Look at the fraction image in your math textbook.", exampleVi: "Nhìn vào ảnh phân số trong sách giáo khoa toán của em." },
      { id: "c4", word: "Projector", ipa: "/prəˈdʒek.tər/", vietnamese: "Máy chiếu", example: "The teacher turns on the projector for the lesson.", exampleVi: "Giáo viên bật máy chiếu để phục vụ bài học." },
    ]
  },
  {
    id: "management",
    name: "Quản lý lớp học",
    icon: "ShieldAlert",
    items: [
      { id: "m1", word: "Classroom routine", ipa: "/ˈklɑːs.ruːm ruːˈtiːn/", vietnamese: "Nề nếp lớp học", example: "Set checking homework as a daily classroom routine.", exampleVi: "Hãy đặt việc kiểm tra bài tập thành nề nếp hàng ngày." },
      { id: "m2", word: "Group discussion", ipa: "/ɡruːp dɪˈskʌʃ.ən/", vietnamese: "Thảo luận nhóm", example: "Begin a group discussion in four minutes.", exampleVi: "Bắt đầu thảo luận nhóm trong vòng 4 phút." },
      { id: "m3", word: "Encourage", ipa: "/ɪnˈkʌr.ɪdʒ/", vietnamese: "Khuyến khích, khen ngợi", example: "Teachers should encourage slow learners with praise.", exampleVi: "Giáo viên nên khuyến khích các em học chậm bằng lời khen ngợi." },
      { id: "m4", word: "Attention grabber", ipa: "/əˈten.ʃən ˈɡræb.ər/", vietnamese: "Hiệu lệnh thu hút chú ý", example: "Clapping hands is an effective attention grabber.", exampleVi: "Vỗ tay là một cách thu hút sự chú ý rất hiệu quả." },
    ]
  },
  {
    id: "math_term",
    name: "Toán học cơ bản",
    icon: "Calculator",
    items: [
      { id: "mt1", word: "Calculate", ipa: "/ˈkæl.kjə.leɪt/", vietnamese: "Tính toán", example: "Now, calculate the total number of students.", exampleVi: "Bây giờ, hãy tính tổng số lượng học sinh." },
      { id: "mt2", word: "Equation", ipa: "/ɪˈkweɪ.ʒən/", vietnamese: "Phép tính, phương trình", example: "Look at this addition equation: three plus two equals five.", exampleVi: "Nhìn vào phép tính cộng này: ba cộng hai bằng năm." },
      { id: "mt3", word: "Fraction", ipa: "/ˈfræk.ʃən/", vietnamese: "Phân số", example: "One-half is a basic fraction representing division.", exampleVi: "Một phần hai là phân số cơ bản đại diện cho phép chia." },
      { id: "mt4", word: "Shape", ipa: "/ʃeɪp/", vietnamese: "Hình dạng hình học", example: "Identify the shape of this blackboard.", exampleVi: "Hãy nhận dạng hình dạng của cái bảng đen này." },
    ]
  },
  {
    id: "parents",
    name: "Giao tiếp với phụ huynh",
    icon: "Mail",
    items: [
      { id: "p1", word: "Performance", ipa: "/pəˈfɔː.məns/", vietnamese: "Kết quả học tập, sự thể hiện", example: "The student has a good performance in class.", exampleVi: "Học sinh có kết quả thể hiện rất tốt trong lớp học." },
      { id: "p2", word: "Progress report", ipa: "/ˈprəʊ.ɡres rɪˈpɔːt/", vietnamese: "Báo cáo tiến trình học tập", example: "Send a written progress report to parents monthly.", exampleVi: "Gửi báo cáo tiến trình học tập bằng văn bản tới phụ huynh hàng tháng." },
      { id: "p3", word: "Cooperate", ipa: "/kəʊˈɒp.ər.eɪt/", vietnamese: "Hợp tác, đồng hành", example: "We need to cooperate with parents to boost learning.", exampleVi: "Chúng ta cần hợp tác với phụ huynh để thúc đẩy việc học tập." },
      { id: "p4", word: "Active participant", ipa: "/ˈæk.tɪv pɑːˈtɪs.ɪ.pənt/", vietnamese: "Người tham gia tích cực", example: "Your child is an active participant in English-math activities.", exampleVi: "Con của quý vị là một người tham gia năng nổ trong các hoạt động Toán tiếng Anh." },
    ]
  },
  {
    id: "tech_ai",
    name: "Công nghệ và AI",
    icon: "Cpu",
    items: [
      { id: "t1", word: "Artificial Intelligence", ipa: "/ˌɑː.tɪ.fɪʃ.əl ɪnˈtel.ɪ.dʒəns/", vietnamese: "Trí tuệ nhân tạo (AI)", example: "AI helps create rapid worksheets for math teachers.", exampleVi: "AI giúp giáo viên Toán soạn nhanh các phiếu bài tập." },
      { id: "t2", word: "Prompt engineering", ipa: "/prɒmpt ˌen.dʒɪˈnɪə.rɪŋ/", vietnamese: "Kỹ nghệ ra lệnh cho AI", example: "Learning prompt engineering helps teachers lesson-plan.", exampleVi: "Học kỹ nghệ ra lệnh giúp giáo viên thiết kế giáo án nhanh chóng." },
      { id: "t3", word: "Online tool", ipa: "/ˈɒn.laɪn tuːl/", vietnamese: "Công cụ trực tuyến", example: "Use an online tool to test listening skills.", exampleVi: "Sử dụng một công cụ trực tuyến để kiểm tra kỹ năng nghe." },
      { id: "t4", word: "Digital resource", ipa: "/ˈdɪdʒ.ɪ.təl rɪˈzɔːs/", vietnamese: "Tài nguyên số hóa", example: "Store your teaching evidences on a digital resource.", exampleVi: "Lưu trữ minh chứng giảng dạy của bạn trên tài nguyên số hóa." },
    ]
  }
];

export const classroomCommands: CommandItem[] = [
  // Greetings (10)
  { id: "cmd1", english: "Good morning, class!", vietnamese: "Chào cả lớp vào buổi sáng!", category: "greetings" },
  { id: "cmd2", english: "How are you today?", vietnamese: "Hôm nay các em thế nào?", category: "greetings" },
  { id: "cmd3", english: "Sit down, please.", vietnamese: "Mời các em ngồi xuống.", category: "greetings" },
  { id: "cmd4", english: "Stand up, please.", vietnamese: "Mời cả lớp đứng dậy.", category: "greetings" },
  { id: "cmd5", english: "Nice to see you again.", vietnamese: "Rất vui được gặp lại các em.", category: "greetings" },
  { id: "cmd6", english: "Are you ready for the lesson?", vietnamese: "Các em đã sẵn sàng cho bài học chưa?", category: "greetings" },
  { id: "cmd7", english: "Let's start our lesson now.", vietnamese: "Bây giờ chúng ta bắt đầu bài học nhé.", category: "greetings" },
  { id: "cmd8", english: "Who is absent today?", vietnamese: "Hôm nay có em nào vắng mặt không?", category: "greetings" },
  { id: "cmd9", english: "Welcome back!", vietnamese: "Chào mừng các em đã quay trở lại lớp!", category: "greetings" },
  { id: "cmd10", english: "Have a seat, please.", vietnamese: "Mời các em ngồi vào chỗ.", category: "greetings" },

  // Instructions (12)
  { id: "cmd11", english: "Open your books.", vietnamese: "Mở sách giáo khoa ra.", category: "instruction" },
  { id: "cmd12", english: "Close your books.", vietnamese: "Đóng sách lại.", category: "instruction" },
  { id: "cmd13", english: "Turn to page fifteen.", vietnamese: "Lật sang trang mười lăm.", category: "instruction" },
  { id: "cmd14", english: "Look at the board.", vietnamese: "Nhìn lên bảng vẽ.", category: "instruction" },
  { id: "cmd15", english: "Listen carefully.", vietnamese: "Lắng nghe cẩn thận.", category: "instruction" },
  { id: "cmd16", english: "Repeat after me.", vietnamese: "Đọc theo cô nào.", category: "instruction" },
  { id: "cmd17", english: "Write this in your notebooks.", vietnamese: "Viết nội dung này vào vở.", category: "instruction" },
  { id: "cmd18", english: "Answer my question, please.", vietnamese: "Vui lòng trả lời câu hỏi của cô.", category: "instruction" },
  { id: "cmd19", english: "Put your hand up.", vietnamese: "Giơ tay lên nào.", category: "instruction" },
  { id: "cmd20", english: "Put your hand down.", vietnamese: "Bỏ tay xuống đi.", category: "instruction" },
  { id: "cmd21", english: "Take out your pencil.", vietnamese: "Cầm bút chì của các em ra.", category: "instruction" },
  { id: "cmd22", english: "Read aloud, please.", vietnamese: "Vui lòng đọc to lên.", category: "instruction" },

  // Classroom Management (10)
  { id: "cmd23", english: "Quiet, please!", vietnamese: "Xin hãy trật tự!", category: "management" },
  { id: "cmd24", english: "Stop talking, please.", vietnamese: "Vui lòng ngừng nói chuyện.", category: "management" },
  { id: "cmd25", english: "Listen to your friend.", vietnamese: "Lắng nghe bạn phát biểu nhé.", category: "management" },
  { id: "cmd26", english: "Eyes on me.", vietnamese: "Tập trung nhìn cô nào.", category: "management" },
  { id: "cmd27", english: "Line up, please.", vietnamese: "Xếp hàng ngay ngắn nào.", category: "management" },
  { id: "cmd28", english: "Go back to your seat.", vietnamese: "Trở về chỗ ngồi của em đi.", category: "management" },
  { id: "cmd29", english: "One, two, three, quiet!", vietnamese: "Một, hai, ba, trật tự!", category: "management" },
  { id: "cmd30", english: "Don't run in the classroom.", vietnamese: "Không chạy nhảy trong lớp học.", category: "management" },
  { id: "cmd31", english: "Hands on table.", vietnamese: "Đặt cả hai tay lên bàn.", category: "management" },
  { id: "cmd32", english: "May I go out?", vietnamese: "Thưa cô, em xin phép ra ngoài? (Dạy học sinh cách nói)", category: "management" },

  // Activities & Games (10)
  { id: "cmd33", english: "Work in pairs.", vietnamese: "Làm việc theo cặp.", category: "activities" },
  { id: "cmd34", english: "Work in groups of four.", vietnamese: "Làm việc theo nhóm 4 bạn.", category: "activities" },
  { id: "cmd35", english: "Let's play a game.", vietnamese: "Chúng ta hãy cùng chơi trò chơi.", category: "activities" },
  { id: "cmd36", english: "Time is up!", vietnamese: "Hết giờ làm bài rồi!", category: "activities" },
  { id: "cmd37", english: "You have five minutes.", vietnamese: "Các em có năm phút.", category: "activities" },
  { id: "cmd38", english: "Pass the papers to the front.", vietnamese: "Chuyền giấy làm bài lên phía trước.", category: "activities" },
  { id: "cmd39", english: "Discuss with your partner.", vietnamese: "Thảo luận với bạn đồng hành nhé.", category: "activities" },
  { id: "cmd40", english: "Come to the front, please.", vietnamese: "Mời em đi lên phía bục giảng bảng.", category: "activities" },
  { id: "cmd41", english: "Take turns.", vietnamese: "Lần lượt thay phiên nhau.", category: "activities" },
  { id: "cmd42", english: "Are you finished?", vietnamese: "Các em đã hoàn thành xong chưa?", category: "activities" },

  // Praise & Feedback (10)
  { id: "cmd43", english: "Well done!", vietnamese: "Làm tốt lắm!", category: "feedback" },
  { id: "cmd44", english: "Excellent job!", vietnamese: "Công việc làm xuất sắc quá!", category: "feedback" },
  { id: "cmd45", english: "Perfect answer!", vietnamese: "Câu trả lời vô cùng hoàn hảo!", category: "feedback" },
  { id: "cmd46", english: "That is much better.", vietnamese: "Lần này đã tốt hơn rất nhiều.", category: "feedback" },
  { id: "cmd47", english: "Give him/her a big hand!", vietnamese: "Cho bạn một tràng pháo tay thật lớn nào!", category: "feedback" },
  { id: "cmd48", english: "Great try!", vietnamese: "Sự cố gắng tuyệt vời!", category: "feedback" },
  { id: "cmd49", english: "Don't worry, try again.", vietnamese: "Đừng lo lắng, hãy làm lại xem nào.", category: "feedback" },
  { id: "cmd50", english: "Keep up the good work!", vietnamese: "Hãy cứ tiếp tục phát huy nhé!", category: "feedback" },
  { id: "cmd51", english: "Good guess, but not quite correct.", vietnamese: "Đoán giỏi đấy, nhưng chưa hoàn toàn chính xác.", category: "feedback" }
];

export const mathModules: MathModule[] = [
  {
    id: "numbers",
    title: "Numbers (Số đếm lớp 4)",
    icon: "Hash",
    vocab: [
      { id: "mn1", word: "Digit", ipa: "/ˈdɪdʒ.ɪt/", vietnamese: "Chữ số (Ví dụ từ 0 đến 9)", example: "A 4-digit number has thousands, hundreds, tens and ones.", exampleVi: "Một số có 4 chữ số gồm hàng nghìn, hàng trăm, hàng chục và hàng đơn vị." },
      { id: "mn2", word: "Place value", ipa: "/pleɪs ˈvæl.juː/", vietnamese: "Giá trị hàng (Hàng đơn vị, chục, trăm...)", example: "The place value of 5 in 1500 is hundreds.", exampleVi: "Giá trị hàng của chữ số 5 trong số 1500 là hàng trăm." },
      { id: "mn3", word: "Greater than", ipa: "/ˈɡreɪ.tər ðæn/", vietnamese: "Lớn hơn (>)", example: "Ten thousand is greater than five thousand.", exampleVi: "Mười nghìn lớn hơn năm nghìn." },
      { id: "mn4", word: "Less than", ipa: "/les ðæn/", vietnamese: "Nhỏ hơn (<)", example: "Eighty is less than one hundred.", exampleVi: "Tám mươi nhỏ hơn một trăm." },
    ],
    sentencePatterns: [
      { en: "Read the four-digit number on the board.", vi: "Hãy đọc số có bốn chữ số trên bảng." },
      { en: "What is the place value of the underlined digit?", vi: "Giá trị vị trí hàng của chữ số được gạch dưới là gì?" },
      { en: "Compare these two numbers using greater than or less than symbols.", vi: "Hãy so sánh hai số này bằng cách dùng ký hiệu lớn hơn hoặc nhỏ hơn." }
    ],
    game: {
      name: "Place Value Battle (Trận chiến giá trị hàng)",
      description: "Học sinh thi nhau bốc thẻ các chữ số và xếp thành số có giá trị lớn nhất.",
      instructions: "Chia lớp làm 2 nhóm. Mỗi lần gọi một học sinh lên bốc 4 thẻ chữ số ngẫu nhiên từ 0-9. Học sinh phải viết ra bảng tiếng Anh số lớn nhất có thể xếp được từ 4 chữ số đó và đọc to số đó lập tức dưới sự hướng dẫn của giáo viên (Ví dụ: 'Nine thousand four hundred twenty-one')."
    },
    practice: "Hãy mở sách Toán lớp 4, tìm phần so sánh số có 5 chữ số và hướng dẫn học sinh đọc ký hiệu '>' và '<' bằng tiếng Anh."
  },
  {
    id: "addition",
    title: "Addition (Phép cộng)",
    icon: "PlusCircle",
    vocab: [
      { id: "ma1", word: "Add", ipa: "/æd/", vietnamese: "Cộng, cộng thêm", example: "Add twelve and fifteen to get twenty-seven.", exampleVi: "Cộng mười hai với mười lăm để bằng hai mươi bảy." },
      { id: "ma2", word: "Sum", ipa: "/sʌm/", vietnamese: "Tổng số, kết quả phép cộng", example: "The sum of class 4A and 4B students is seventy.", exampleVi: "Tổng số học sinh lớp 4A và lớp 4B là bảy mươi học sinh." },
      { id: "ma3", word: "Plus", ipa: "/plʌs/", vietnamese: "Dấu cộng (+)", example: "Two plus three equals five.", exampleVi: "Hai cộng ba bằng năm." },
      { id: "ma4", word: "Carry over", ipa: "/ˈkæri ˈəʊvər/", vietnamese: "Phần nhớ (trong phép cộng có nhớ)", example: "Write zero and carry over one to the tens column.", exampleVi: "Viết không và nhớ một sang cột hàng chục." },
    ],
    sentencePatterns: [
      { en: "Let's align the numbers by their place values.", vi: "Chúng ta cùng gióng hàng các số theo giá trị hàng của chúng." },
      { en: "What is the sum of forty-five and thirty-two?", vi: "Tổng số của bốn mươi lăm và ba mươi hai là bao nhiêu?" },
      { en: "Six plus nine equals fifteen. Write five, carry over one.", vi: "Sáu cộng chín bằng mười lăm. Viết năm, nhớ một." }
    ],
    game: {
      name: "Sum Racing (Đua tìm tổng)",
      description: "Giáo viên nói to một phương trình cộng, 2 học sinh đại diện lên chạy nhanh ghi đáp án.",
      instructions: "Giáo viên đọc to: 'Say the sum of twelve and twenty-five'. Học sinh tính nhẩm nhanh và hô tô 'Thirty-seven!' bằng tiếng Anh để nhận điểm."
    },
    practice: "Phát âm từ 'plus' với âm /ʌ/ chuẩn xác, tránh phát âm sai thành 'pờ-lút'."
  },
  {
    id: "subtraction",
    title: "Subtraction (Phép trừ)",
    icon: "MinusCircle",
    vocab: [
      { id: "ms1", word: "Subtract", ipa: "/səbˈtrækt/", vietnamese: "Trừ, bớt đi", example: "Subtract eight from twenty, and you get twelve.", exampleVi: "Lấy hai mươi trừ đi tám, bạn sẽ nhận được mười hai." },
      { id: "ms2", word: "Difference", ipa: "/ˈdɪf.ər.əns/", vietnamese: "Hiệu số, hiệu của phép trừ", example: "What is the difference between ninety and thirty?", exampleVi: "Hiệu số giữa chín mươi và ba mươi là bao nhiêu?" },
      { id: "ms3", word: "Minus", ipa: "/ˈmaɪ.nəs/", vietnamese: "Dấu trừ (-)", example: "Twenty minus seven equals thirteen.", exampleVi: "Hai mươi trừ bảy bằng mười ba." },
      { id: "ms4", word: "Regroup / Borrow", ipa: "/ˌriːˈɡruːp/ /ˈbɒr.əʊ/", vietnamese: "Mượn một lượng (trong phép trừ có nhớ)", example: "Since three cannot subtract eight, we regroup from tens.", exampleVi: "Vì ba không trừ được tám, ta mượn một đơn vị từ hàng chục." },
    ],
    sentencePatterns: [
      { en: "Subtract twenty-five from seventy-eight.", vi: "Lấy bảy mươi tám trừ đi hai mươi lăm." },
      { en: "What is the difference between active and inactive students?", vi: "Sự khác biệt số lượng giữa học sinh năng nổ và học sinh thụ động là bao nhiêu?" },
      { en: "Five minus seven is impossible, borrow one from the next column.", vi: "Năm không trừ được bảy, mượn một từ cột kế bên." }
    ],
    game: {
      name: "Mystery Difference (Hiệu số bí ẩn)",
      description: "Đoán phép tính trừ dựa trên hiệu số cho trước.",
      instructions: "Giáo viên viết số 'Thập phân/Số tự nhiên mười lăm' lên bảng. Yêu cầu hai nhóm học sinh đưa ra các câu lệnh trừ ví dụ bằng tiếng Anh để đạt kết quả này, ví dụ: 'Thirty minus fifteen equals fifteen'."
    },
    practice: "Luyện phản xạ cấu trúc 'subtract A from B' tức là B - A. Tránh dịch word-by-word thành A - B."
  },
  {
    id: "multiplication",
    title: "Multiplication (Phép nhân)",
    icon: "X",
    vocab: [
      { id: "mm1", word: "Multiply", ipa: "/ˈmʌl.tɪ.plaɪ/", vietnamese: "Nhân, thực hiện phép nhân", example: "Multiply five by six to get thirty.", exampleVi: "Nhân năm với sáu để bằng ba mươi." },
      { id: "mm2", word: "Product", ipa: "/ˈprɒd.ʌkt/", vietnamese: "Tích (Kết quả phép nhân)", example: "The product of three and four is twelve.", exampleVi: "Tích của ba và bốn là mười hai." },
      { id: "mm3", word: "Times", ipa: "/taɪmz/", vietnamese: "Lần, dấu nhân (x)", example: "Three times five equals fifteen.", exampleVi: "Ba nhân năm bằng mười lăm." },
      { id: "mm4", word: "Multiplication table", ipa: "/ˌmʌl.tɪ.plɪˈkeɪ.ʃən ˈteɪ.bəl/", vietnamese: "Bảng cửu chương", example: "Let's review the multiplication table of six.", exampleVi: "Chúng ta cùng ôn tập bảng cửu chương sáu nhé." },
    ],
    sentencePatterns: [
      { en: "Multiply sixty by three.", vi: "Nhân sáu mươi với ba." },
      { en: "What is the product of eight and nine?", vi: "Tích của tám và chín là bao nhiêu?" },
      { en: "Five times six equals thirty.", vi: "Năm nhân sáu bằng ba mươi." }
    ],
    game: {
      name: "Multiplication Bingo (Bảng nhân Bingo)",
      description: "Chơi Bingo bằng bảng kết quả các phép nhân hàng cửu chương.",
      instructions: "Học sinh vẽ lưới 3x3 chứa các số tự nhiên tùy chọn. Giáo viên đọc to phép nhân ví dụ: 'Eight times two'. Học sinh nào có kết quả 'Sixteen' sẽ khoanh tròn. Ai đủ 3 đường hàng dọc/ngang hô to 'Bingo!'."
    },
    practice: "Phát âm âm đuôi của từ 'product' (/t/) và âm 'times' có /z/ cuối."
  },
  {
    id: "division",
    title: "Division (Phép chia)",
    icon: "Percent",
    vocab: [
      { id: "md1", word: "Divide", ipa: "/dɪˈvaɪd/", vietnamese: "Chia, thực hiện phép chia", example: "Divide twenty by four to make groups.", exampleVi: "Chia hai mươi cho bốn để phân nhóm." },
      { id: "md2", word: "Quotient", ipa: "/ˈkwəʊ.ʃənt/", vietnamese: "Thương số (kết quả phép chia)", example: "The quotient of sixteen divided by two is eight.", exampleVi: "Thương số của mười sáu chia cho hai là tám." },
      { id: "md3", word: "Divided by", ipa: "/dɪˈvaɪdɪd baɪ/", vietnamese: "Chia cho (:)", example: "Ten divided by two equals five.", exampleVi: "Mười chia cho hai bằng năm." },
      { id: "md4", word: "Remainder", ipa: "/rɪˈmeɪn.dər/", vietnamese: "Số dư (trong phép chia có dư)", example: "Seven divided by three is two, remainder one.", exampleVi: "Bảy chia ba bằng hai, dư một." },
    ],
    sentencePatterns: [
      { en: "Divide these twelve apples among four columns.", vi: "Chia mười hai quả táo này thành bốn cột." },
      { en: "Is there any remainder in this equation?", vi: "Có số dư nào trong phép tính này không?" },
      { en: "Eight divided by two equals four.", vi: "Tám chia hai bằng bốn." }
    ],
    game: {
      name: "The Remainder Runner (Chạy trốn số dư)",
      description: "Học sinh xếp thành nhóm phản xạ phép chia có dư.",
      instructions: "Giáo viên hô to: 'Divide sixteen by three! Find the remainder!'. Học sinh phải tính nhẩm và chạy thật nhanh gom thành các nhóm có số thành viên bằng số dư đó (số dư là 1)."
    },
    practice: "Nói rõ âm chính /aɪ/ trong từ 'divide' và âm /ʃ/ trong từ 'quotient'."
  },
  {
    id: "fractions",
    title: "Fractions (Phân số)",
    icon: "Percent",
    vocab: [
      { id: "mfr1", word: "Numerator", ipa: "/ˈnjuː.mə.reɪ.tər/", vietnamese: "Tử số (phần phía dưới hay trên?)", example: "In the fraction three-fourths, three is the numerator.", exampleVi: "Trong phân số ba phần tư, ba chính là tử số (phần trên)." },
      { id: "mfr2", word: "Denominator", ipa: "/dɪˈnɒm.ɪ.neɪ.tər/", vietnamese: "Mẫu số", example: "The denominator of this fraction is four.", exampleVi: "Mẫu số của phân số này là bốn." },
      { id: "mfr3", word: "One-half", ipa: "/wʌn hɑːf/", vietnamese: "Một phần hai (1/2)", example: "Color one-half of the circle blue, please.", exampleVi: "Hãy tô màu một phần hai hình tròn bằng màu xanh dương." },
      { id: "mfr4", word: "Two-thirds", ipa: "/tuː θɜːdz/", vietnamese: "Hai phần ba (2/3)", example: "Two-thirds of the sheet is decorated.", exampleVi: "Hai phần ba trang giấy đã được trang trí." },
    ],
    sentencePatterns: [
      { en: "The numerator is on top, and the denominator is at the bottom.", vi: "Tử số nằm ở trên và mẫu số nằm ở dưới." },
      { en: "Shade three-fourths of the square geometry.", vi: "Hãy tô bóng ba phần tư của hình vuông hình học này." },
      { en: "Compare these fractions: which one is larger?", vi: "Hãy so sánh hai phân số này: phân số nào lớn hơn?" }
    ],
    game: {
      name: "Pizza Fraction Master (Vua phân số bánh Pizza)",
      description: "Tô màu các lát cắt hình tròn để biểu diễn phân số.",
      instructions: "Giáo viên giơ hình tròn chia 8 phần. Đọc to 'Color five-eighths of the pizza!'. Học sinh đại diện chạy nhanh lên bảng tô màu chính xác 5 phần và hô to tên phân số."
    },
    practice: "Phát âm âm 'th' trong các phân số 'third' hay 'fourth' với vị trí lưỡi đúng chuẩn."
  },
  {
    id: "geometry",
    title: "Geometry (Hình học)",
    icon: "Box",
    vocab: [
      { id: "mg1", word: "Rectangle", ipa: "/ˈrek.tæŋ.ɡəl/", vietnamese: "Hình chữ nhật", example: "Our blackboard has a flat, large rectangle shape.", exampleVi: "Bảng đen của chúng ta có dạng hình chữ nhật phẳng lớn." },
      { id: "mg2", word: "Triangle", ipa: "/ˈtraɪ.æŋ.ɡəl/", vietnamese: "Hình tam giác", example: "A triangle has three sides and three corners.", exampleVi: "Một hình tam giác có ba cạnh và ba góc." },
      { id: "mg3", word: "Square", ipa: "/skweər/", vietnamese: "Hình vuông", example: "A square has four equal sides and right angles.", exampleVi: "Một hình vuông có bốn cạnh bằng nhau và các góc vuông." },
      { id: "mg4", word: "Circle", ipa: "/ˈsɜː.kəl/", vietnamese: "Hình tròn", example: "Clock faces are usually perfect circles.", exampleVi: "Mặt đồng hồ thường là những hình tròn hoàn hảo." },
    ],
    sentencePatterns: [
      { en: "How many corners does a rectangle have?", vi: "Một hình chữ nhật có bao nhiêu góc?" },
      { en: "Identify all the triangles in this picture.", vi: "Hãy tìm tất cả các hình tam giác trong bức tranh này." },
      { en: "Draw a circle inside the square on your paper.", vi: "Vẽ một hình tròn bên trong hình vuông trên giấy của em." }
    ],
    game: {
      name: "Air Drawing Shapes (Vẽ hình trên không)",
      description: "Đoán tên hình hình học học sinh đang vẽ trên không.",
      instructions: "Một học sinh lên bảng đứng quay lưng, giáo viên đưa thẻ 'rectangle'. Học sinh đó dùng ngón tay vẽ hình chữ nhật trong không trung. Các bạn ở dưới đoán nhanh: 'It is a rectangle!'."
    },
    practice: "Phát âm phân biệt 'rectangle', 'triangle', 'circle' có âm đuôi /l/ nhẹ."
  },
  {
    id: "measurement",
    title: "Measurement (Đo lường)",
    icon: "Ruler",
    vocab: [
      { id: "mme1", word: "Length", ipa: "/leŋθ/", vietnamese: "Chiều dài, độ dài", example: "Measure the length of your desk using a ruler.", exampleVi: "Hãy đo chiều dài bàn học của em bằng một cây thước kẻ." },
      { id: "mme2", word: "Width", ipa: "/wɪtθ or wɪdθ/", vietnamese: "Chiều rộng", example: "The width of our room is six meters.", exampleVi: "Chiều rộng căn phòng của chúng ta là sáu mét." },
      { id: "mme3", word: "Kilogram", ipa: "/ˈkɪl.ə.ɡræm/", vietnamese: "Ki-lô-gam (kg)", example: "The backpack weighs three kilograms.", exampleVi: "Cặp sách nặng ba ki-lô-gam." },
      { id: "mme4", word: "Liter", ipa: "/ˈliː.tər/", vietnamese: "Lít (l)", example: "Bring a water bottle filled with one liter of water.", exampleVi: "Hãy mang theo bình đựng nước chứa một lít nước." },
    ],
    sentencePatterns: [
      { en: "What is the length of this pen in centimeters?", vi: "Chiều dài của cây bút này tính theo xăng-ti-mét là bao nhiêu?" },
      { en: "Scale the total weight of schoolbags in kilograms.", vi: "Hãy cân tổng trọng lượng của các cặp sách tính theo ki-lô-gam." },
      { en: "How many liters of milk do we have?", vi: "Chúng ta có bao nhiêu lít sữa?" }
    ],
    game: {
      name: "Ruler King (Vua đo thước)",
      description: "Đo đạc nhanh đồ vật lớp học theo lệnh giáo viên.",
      instructions: "Giáo viên yêu cầu: 'Find an object that is ten centimeters long!'. Học sinh dùng thước đo nhanh đồ vật thích hợp quanh chỗ ngồi và đưa lên chứng minh, nói: 'This pencil is ten centimeters long!'."
    },
    practice: "Luyện phát âm từ 'length' /leŋθ/ cực kỳ chú ý âm mũi và âm /θ/ cuối cùng."
  }
];

export const testQuestions: TestQuestion[] = [
  // Vocabulary Test Questions
  {
    id: "v_q1",
    type: "vocab",
    questionText: "Which word represents the top part of a fraction in mathematics?",
    options: ["Denominator", "Sum", "Numerator", "Quotient"],
    correctAnswer: "Numerator"
  },
  {
    id: "v_q2",
    type: "vocab",
    questionText: "Identify the correct English term for 'Hình chữ nhật' in Geometry:",
    options: ["Circle", "Triangle", "Rectangle", "Square"],
    correctAnswer: "Rectangle"
  },
  {
    id: "v_q3",
    type: "vocab",
    questionText: "Complete the command: 'Work in ______, please' (Làm việc nhóm 2 người/làm việc theo cặp)",
    options: ["circles", "pairs", "hundreds", "columns"],
    correctAnswer: "pairs"
  },

  // Listening Test Questions (Uses generated speech simulation or browser synthesis)
  {
    id: "l_q1",
    type: "listening",
    questionText: "Listen to the math teacher and select the correct equation being spoken.",
    listeningScript: "Good morning class, please calculate seventy-five minus twenty.",
    options: ["75 + 20", "75 - 20", "75 x 20", "75 : 20"],
    correctAnswer: "75 - 20"
  },
  {
    id: "l_q2",
    type: "listening",
    questionText: "Listen to the teacher's command and choose the Vietnamese translation of what you hear.",
    listeningScript: "Class, pass the papers to the front and put your pencils down.",
    options: [
      "Cả lớp mở sách ra và lấy bút chì.",
      "Cả lớp hãy chuyền giấy lên phía trước và đặt bút chì xuống.",
      "Cả lớp chia nhóm 4 người và làm bài tập.",
      "Cả lớp lau bảng và giữ trật tự nhé."
    ],
    correctAnswer: "Cả lớp hãy chuyền giấy lên phía trước và đặt bút chì xuống."
  },

  // Reading Test Questions
  {
    id: "r_q1",
    type: "reading",
    passage: "Hello colleagues, my name is Hoa and I am a primary school teacher at Hanoi Star School. This semester, I am teaching English-math to Grade 4. There are thirty-five students in my classroom. This week, we are learning about division. I instruct them using simple sentences like 'Divide twelve apples by three' or 'What is the quotient?'. The students are extremely active participants.",
    questionText: "What grade is teacher Hoa instructing this semester?",
    options: ["Grade 1", "Grade 3", "Grade 4", "Grade 5"],
    correctAnswer: "Grade 4"
  },
  {
    id: "r_q2",
    type: "reading",
    passage: "Hello colleagues, my name is Hoa and I am a primary school teacher at Hanoi Star School. This semester, I am teaching English-math to Grade 4. There are thirty-five students in my classroom. This week, we are learning about division. I instruct them using simple sentences like 'Divide twelve apples by three' or 'What is the quotient?'. The students are extremely active participants.",
    questionText: "What math topic is Hoa's class studying this week?",
    options: ["Addition", "Subtraction", "Multiplication", "Division"],
    correctAnswer: "Division"
  },

  // Writing Test Question (graded via AI Coach backend or simulated regex fallback)
  {
    id: "w_q1",
    type: "writing",
    questionText: "Translate the following Vietnamese sentences into English: 'Chào buổi sáng cả lớp. Hôm nay chúng ta sẽ làm việc theo cặp để làm phép chia này.'"
  },

  // Speaking Test Question (graded via Microphone feedback fallback or simulated AI evaluation)
  {
    id: "s_q1",
    type: "speaking",
    questionText: "Read the classroom command below with correct pronunciation. Focus on the final sounds:",
    speakingPrompt: "Please work in pairs to solve this geometric addition equation."
  }
];
