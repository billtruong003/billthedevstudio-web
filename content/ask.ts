// Everything Lucy says on /ask/. This repo is public: only facts Bill has already made public go here.
// `tier`: public = Lucy answers; story = she says a little and offers to pass the question on;
// bill = she never answers, Bill does (also for anything he has not approved yet); private = she declines.

export type Pose = "wave" | "explain" | "present" | "think" | "neutral";
export type FoxPose = "glance" | "smug" | "shrug" | "shock" | "think" | "cheer" | "point";
export type Tier = "public" | "story" | "bill" | "private";

export type Faq = { id: string; topic: string; q: string; a: string; tier: Tier; pose: Pose; /** lower-case, no accents */ keys: string[]; suggest?: string };

// What Lucy can tell comes first; what Bill keeps for himself closes the list. An empty q is matched when typed, not listed.
export const FAQ: Faq[] = [
  { id: "who", topic: "Bản thân", tier: "public", pose: "present", q: "Bill là ai?", keys: ["bill la ai", "gioi thieu ve bill"],
    a: "Trên kênh thì Bill là con cáo đeo kính đen. Ngoài đời anh ấy là dân làm game ở TP. Hồ Chí Minh, tự viết code, tự làm hình ảnh và hay nói “sắp xong”." },
  { id: "team", topic: "Studio", tier: "public", pose: "present", q: "Studio có bao nhiêu người?", keys: ["bao nhieu nguoi", "may nguoi", "lam mot minh", "team co", "bao nhieu nhan vien"],
    a: "Một người, là anh Bill. Anh ấy nghĩ ý tưởng, viết code, làm hình rồi lo luôn cả server. Mình là AI nên không được tính, mình có hỏi rồi." },
  { id: "why", topic: "Studio", tier: "public", pose: "explain", q: "Vì sao Bill mở studio riêng?", keys: ["mo studio", "lap studio", "studio rieng"],
    a: "Hồi đi làm công ty, anh Bill chỉ giữ một phần của mỗi game rồi giao lại cho người khác. Mở studio riêng thì anh ấy được làm trọn một game, từ ý tưởng cho đến lúc lên cửa hàng." },
  { id: "job", topic: "Công việc", tier: "public", pose: "explain", q: "Bill đã làm ở những đâu?", keys: ["da lam o dau", "da lam o nhung dau", "tung lam o dau", "lam nghe gi", "di lam chua", "cong ty nao", "qua trinh di lam", "su nghiep"],
    a: "Công ty đầu tiên của anh Bill là Gameloft, năm 2023, làm hai mini-game trong Applaydu. Sau đó anh ấy làm tự do cho Golden Sea Studio, rồi vào FPT IS, CurlyBlue, nơi anh ấy làm game VR Shmackle, và GEM Corporation." },
  { id: "proud", topic: "Công việc", tier: "public", pose: "present", q: "Chuyện đi làm nào đáng khoe nhất?", keys: ["dang khoe", "thanh tich", "jensen huang", "tu hao nhat"],
    a: "Mình chọn chuyện này: hồi ở FPT IS, anh Bill góp phần làm một bản demo mô phỏng 3D được đem sang NVIDIA AI Summit Tokyo 2024, và chính Jensen Huang đã thử nó." },
  { id: "school", topic: "Học vấn", tier: "public", pose: "explain", q: "Bill học trường nào?", keys: ["truong nao", "truong gi", "hoc o dau", "bach khoa", "dai hoc nao", "hoc fpt", "hoc nganh gi"],
    a: "Anh Bill học Kỹ thuật phần mềm ở FPT University, vào bằng học bổng tài năng 30%. Không phải Bách Khoa đâu nhé." },
  { id: "start", topic: "Game dev", tier: "story", pose: "think", q: "Bill làm game được bao lâu rồi?", keys: ["bat dau lam game", "lam game tu khi nao", "lam game lau chua", "lam game bao lau"],
    a: "Hơn 5 năm rồi. Còn vì sao anh ấy chọn nghề này thì bạn nên hỏi thẳng anh ấy, mình cũng muốn nghe.", suggest: "Điều gì khiến anh quyết định theo nghề làm game?" },
  { id: "plays", topic: "Bản thân", tier: "public", pose: "explain", q: "Bill hay chơi game gì?", keys: ["choi game gi", "thich game gi", "hay choi game", "game yeu thich", "con choi game"],
    a: "Anh ấy làm game nhưng giờ hầu như không còn chơi game nữa, trên kênh có hẳn một video kể chuyện này. Trước đây anh ấy mê League of Legends, Valorant và PEAK." },
  { id: "hate", topic: "Bản thân", tier: "public", pose: "neutral", q: "Bill ghét điều gì nhất?", keys: ["ghet gi", "ghet dieu gi", "khong thich gi", "tinh cach"],
    a: "Sự mập mờ. Kế hoạch không rõ ràng hay quyết định theo cảm xúc là anh ấy khó chịu ngay. Còn câu “sắp xong” của anh ấy có mập mờ không thì mình xin không bình luận." },
  { id: "vr", topic: "Bản thân", tier: "public", pose: "wave", q: "Video nào của Bill nhiều lượt xem nhất?", keys: ["nhieu view", "nhieu luot xem", "viral", "bill choi vr", "bill vr gamer"],
    a: "Theo mình biết thì đó là một video chơi VR ở kênh cũ, Bill Chơi VR, được khoảng 2,5 triệu lượt xem. Lúc đó anh ấy chỉ định chơi cho đỡ mệt sau giờ làm rồi quay lại thôi." },
  { id: "pho", topic: "Sản phẩm", tier: "public", pose: "wave", q: "Hold My Pho chơi thế nào?", keys: ["choi hold my pho", "hold my pho choi", "hold my pho la gi", "hold my pho la game gi", "bung pho"],
    a: "Bạn bưng một tô phở đi giữa phố đông và cố đừng làm đổ, càng lâu càng tốt. Game chạy ngay trên trình duyệt ở play.billthedevstudio.com/holdmypho, có bảng xếp hạng chung để bạn so với người khác." },
  { id: "real", topic: "Sản phẩm", tier: "public", pose: "present", q: "Mình nên chơi thử game nào trước?", keys: ["choi duoc that", "game that khong", "game tren kenh", "choi game o dau", "choi thu game nao", "nen choi game nao", "co nhung game nao", "game nao hay"],
    a: "Muốn cười thì chơi Hold My Pho trên trình duyệt. Muốn giải đố trên Android thì có Meh Merge, Nah Blocks và Bruh Arrows. Còn nếu gan lì thì thử Don't Unbolt, bạn làm bảo vệ chung cư trực ca đêm và phải nhìn kỹ ai đang gõ cửa." },
  { id: "next", topic: "Sản phẩm", tier: "public", pose: "explain", q: "Sắp tới Bill ra game gì?", keys: ["game sap ra", "sap ra game", "ra game gi", "game gi moi", "game moi", "dang lam game gi"],
    a: "Có hai game đã công bố. Duck Drip là game giải đố trên Android về một con vịt cao su không biết bơi, còn Holo Bastion là game thủ thành trên Meta Quest, bạn chơi bằng tay không ngay trên bàn. Ngày ra mắt thì để anh Bill tự báo." },
  { id: "iphone", topic: "Sản phẩm", tier: "public", pose: "neutral", q: "Có game nào chơi được trên iPhone không?", keys: ["iphone", "ios", "app store"],
    a: "Có Hold My Pho, bạn mở bằng trình duyệt là chơi được. Mấy game còn lại chưa có trên App Store." },
  { id: "engine", topic: "Công nghệ", tier: "public", pose: "explain", q: "Bill dùng Unity hay Godot?", keys: ["dung unity", "bang unity", "unity hay godot", "dung godot", "bang godot", "engine gi", "engine nao"],
    a: "Anh Bill dùng cả hai. Unity là nghề chính của anh ấy, còn Hold My Pho thì được làm bằng Godot." },
  { id: "learn", topic: "Game dev", tier: "public", pose: "present", q: "Muốn học làm game thì xem ở đâu?", keys: ["hoc lam game", "hoc unity", "day lam game", "tu hoc game"],
    a: "Bạn xem kênh YouTube Bill The Dev nhé, ở đó có hướng dẫn Unity bằng tiếng Việt. Anh ấy từng đứng lớp dạy lập trình, và cũng chia sẻ vài công cụ trên GitHub billtruong003." },
  { id: "hire", topic: "Studio", tier: "public", pose: "neutral", q: "Studio có tuyển người không?", keys: ["tuyen nguoi", "tuyen dung", "tuyen nhan vien", "xin viec", "thuc tap"],
    a: "Hiện tại thì chưa, studio vẫn chỉ có một mình anh Bill." },
  { id: "lucy", topic: "AI", tier: "public", pose: "wave", q: "Lucy là ai?", keys: ["lucy la ai", "ban la ai", "ban la ai vay", "lucy la gi", "lucy co that"],
    a: "Mình là Lucy, trợ lý AI do anh Bill tự làm. Mình trả lời giúp anh ấy, và thỉnh thoảng nhắc rằng “sắp xong” không phải là một ngày cụ thể." },
  { id: "ai", topic: "AI", tier: "story", pose: "explain", q: "Bill có dùng AI không?", keys: ["dung ai khong", "co dung ai", "xai ai", "ai lam het", "dung ai a"],
    a: "Có chứ, mình là bằng chứng đây. Còn AI giúp được anh ấy tới đâu thì bạn nên nghe anh ấy nói.", suggest: "Nếu không có AI thì anh có giữ được tốc độ làm game như bây giờ không?" },
  { id: "family", topic: "Nhân vật", tier: "story", pose: "wave", q: "Mẹ Bill trong phim có thật không?", keys: ["me bill", "me cua bill", "bo bill", "bo cua bill", "gia dinh bill"],
    a: "Mẹ Bill trên kênh là một nhân vật trong phim thôi. Gia đình ngoài đời là chuyện riêng của anh Bill nên mình không kể." },
  { id: "fox", topic: "Nhân vật", tier: "bill", pose: "think", q: "Tại sao Bill lại là cáo?", keys: ["tai sao la cao", "sao bill la cao", "sao lai la cao", "con cao"],
    a: "Mình cũng từng thắc mắc như vậy mà chưa được nghe câu trả lời. Bạn gửi câu này cho anh Bill đi, mình hóng cùng." },
  { id: "income", topic: "Thu nhập", tier: "bill", pose: "neutral", q: "Bill kiếm được bao nhiêu tiền?", keys: ["kiem bao nhieu", "bao nhieu tien mot thang", "thu nhap", "luong bill", "luong anh", "luong bao nhieu", "luong thang", "luong cua bill", "muc luong", "kiem duoc", "giau khong", "doanh thu"],
    a: "Tiền bạc thì mình không được nói. Bạn gửi câu này đi, anh Bill sẽ quyết định có trả lời trong video hay không.", suggest: "Thu nhập từ game indie hiện tại đã đủ để anh sống chưa?" },
  { id: "age", topic: "Bản thân", tier: "bill", pose: "think", q: "Bill bao nhiêu tuổi?", keys: ["bao nhieu tuoi", "may tuoi", "sinh nam", "tuoi cua bill"],
    a: "Tuổi thì anh Bill chưa cho mình công bố, nên câu này phải để anh ấy tự trả lời." },
  { id: "degree", topic: "Học vấn", tier: "story", pose: "think", q: "", keys: ["bang dai hoc", "tot nghiep", "nghi hoc", "bo hoc", "ra truong"],
    a: "Chuyện học của anh Bill có một đoạn khá dài, và mình nghĩ để chính anh ấy kể thì sẽ hay hơn.", suggest: "Việc học đại học đã ảnh hưởng thế nào đến con đường làm game của anh?" },
  { id: "animation", topic: "Animation", tier: "bill", pose: "think", q: "", keys: ["lam hoat hinh", "lam animation", "lam phim bang", "dung phan mem gi", "dung video", "lam video bang"],
    a: "Cách làm hoạt hình là chuyện hậu trường nên mình để anh Bill tự kể.", suggest: "Một tập hoạt hình trên kênh được làm qua những bước nào?" },
  { id: "lilia", topic: "Nhân vật", tier: "bill", pose: "think", q: "", keys: ["lilia"],
    a: "Lilia là nhân vật trong phim của kênh. Bạn muốn biết thêm thì để mình chuyển câu hỏi cho anh Bill." },
  { id: "private", topic: "", tier: "private", pose: "neutral", q: "", keys: ["nguoi yeu", "ban gai", "vo bill", "co vo", "dia chi", "nha o dau", "nha bill", "nha anh", "xin facebook", "xin zalo", "so dien thoai", "mat khau", "sdt", "tai khoan ngan hang", "facebook ca nhan"],
    a: "Thông tin này là chuyện riêng của anh Bill nên mình không chia sẻ được. Bạn hỏi mình chuyện khác nhé." },
];

export const QUESTION_TOPICS = ["Bản thân", "Học vấn", "Công việc", "Game dev", "Studio", "Thu nhập", "AI", "Nhân vật", "Animation", "Khác"];

export const DONATE_TIERS = [
  { amount: 10000, label: "Thêm hành" },
  { amount: 25000, label: "Thêm thịt bò" },
  { amount: 50000, label: "Một tô phở" },
  { amount: 100000, label: "Đổ xăng cho chú Tư" },
  { amount: 500000, label: "Trả tiền công cho chú Tư" },
];

export const ASK = {
  metaTitle: "Hỏi Bill bất cứ điều gì",
  metaDescription: "Gửi câu hỏi cho video Q&A của Bill The Dev và trò chuyện với Lucy, trợ lý AI của anh ấy.",
  title: "Hỏi Bill bất cứ điều gì",
  tabs: { label: "Bạn muốn làm gì?", form: "Hỏi Bill", chat: "Hỏi Lucy" },
  lucy: "Lucy",
  chat: {
    title: "Trò chuyện với Lucy", lead: "Chuyện của anh Bill thì mình biết kha khá. Bạn hỏi thử đi.", placeholder: "Bạn muốn hỏi gì về Bill?", send: "Hỏi",
    more: "Bạn còn muốn biết gì về anh ấy nữa không?", declined: "Bạn hỏi mình chuyện khác nhé.",
    list: "{n} câu hỏi có sẵn",
    pass: "Gửi câu này cho Bill", thinking: "Lucy đang nghĩ", error: "Mình đang không trả lời được. Bạn gửi thẳng câu này cho anh Bill nhé.", busy: "Bạn hỏi nhanh quá, chờ mình một chút nhé.", ai: "Lucy là AI nên có thể trả lời sai.",
  },
  form: {
    title: "Gửi câu hỏi cho video Q&A", lead: "Anh Bill bảo “sắp xong” từ hôm qua rồi. Bạn cứ hỏi trước nhé.",
    suggesting: "Mình thử hỏi theo cách khác. Bạn thích câu nào hơn?",
    placeholder: "Bạn muốn hỏi anh Bill điều gì?", nickname: "Tên của bạn", thanks: "Giờ thì đến lượt anh Bill nghĩ câu trả lời.",
    question: "Câu hỏi của bạn", topic: "Chủ đề", name: "Tên hoặc biệt danh", anonymous: "Gửi ẩn danh", onVideo: "Mình đồng ý cho câu hỏi và tên hiện trong video",
    suggest: "Lucy gợi ý một cách hỏi khác", use: "Dùng câu này", keep: "Giữ câu của mình", similar: "Có {n} người đã hỏi câu gần giống vậy. Bạn vẫn gửi được, mình sẽ gom chung lại.",
    send: "Gửi câu hỏi cho Bill", sending: "Đang gửi", failed: "Chưa gửi được. Câu hỏi của bạn vẫn còn ở đây, bạn thử lại giúp mình nhé.", limited: "Hôm nay bạn gửi nhiều câu rồi, mai quay lại nhé.", short: "Câu hỏi hơi ngắn, bạn viết thêm một chút nhé.",
    note: "Mình chỉ lưu câu hỏi, chủ đề và tên bạn ghi ở đây. Bạn đừng gửi thông tin riêng tư nhé.", sentTitle: "Đã gửi cho anh Bill", sent: "Cảm ơn bạn. Mã câu hỏi của bạn là", another: "Gửi thêm câu nữa",
  },
  donate: {
    title: "Mua cho Bill một tô phở", text: "Nếu bạn thích những trò linh tinh mà Bill đang làm thì có thể góp thêm kinh phí để anh ấy làm tiếp. Không donate thì câu hỏi vẫn được đọc như thường.",
    free: "Tùy tâm", memo: "Nội dung chuyển khoản", scan: "Quét mã bằng app ngân hàng",
  },
};
