// Everything Lucy says on /ask/. This repo is public: only facts Bill has already made public go here.
// `tier`: public = Lucy answers; story = she says a little and offers to pass the question on;
// bill = she never answers, Bill does (also for anything he has not approved yet); private = she declines.

export type Pose = "wave" | "explain" | "present" | "think" | "neutral";
export type FoxPose = "glance" | "smug" | "shrug" | "shock" | "think" | "cheer" | "point";
export type Tier = "public" | "story" | "bill" | "private";

export type Faq = { id: string; topic: string; q: string; a: string; tier: Tier; pose: Pose; /** lower-case, no accents */ keys: string[]; suggest?: string };

export const FAQ: Faq[] = [
  { id: "who", topic: "Bản thân", tier: "public", pose: "present", q: "Bill là ai?", keys: ["bill la ai", "gioi thieu ve bill"],
    a: "Bill là con cáo đứng sau kênh Bill The Dev Studio. Anh ấy làm game, làm phim hoạt hình, và hay nói “sắp xong”." },
  { id: "age", topic: "Bản thân", tier: "bill", pose: "think", q: "Bill bao nhiêu tuổi?", keys: ["bao nhieu tuoi", "may tuoi", "sinh nam", "tuoi cua bill"],
    a: "Tuổi thì anh Bill chưa cho mình công bố, nên câu này phải để anh ấy tự trả lời." },
  { id: "school", topic: "Học vấn", tier: "bill", pose: "think", q: "Bill học trường nào?", keys: ["truong nao", "truong gi", "hoc o dau", "bach khoa", "dai hoc nao", "hoc fpt", "hoc nganh gi"],
    a: "Đáp án thì mình biết, nhưng anh Bill muốn tự kể trong video. Bạn gửi câu này cho anh ấy nhé." },
  { id: "degree", topic: "Học vấn", tier: "story", pose: "think", q: "Bill có bằng đại học không?", keys: ["bang dai hoc", "tot nghiep", "nghi hoc", "bo hoc", "ra truong"],
    a: "Chuyện học của anh Bill có một đoạn khá dài, và mình nghĩ để chính anh ấy kể thì sẽ hay hơn.", suggest: "Việc học đại học đã ảnh hưởng thế nào đến con đường làm game của anh?" },
  { id: "job", topic: "Công việc", tier: "bill", pose: "think", q: "Bill đã làm ở những đâu?", keys: ["lam o dau", "lam nghe gi", "di lam chua", "cong ty nao", "gameloft", "kinh nghiem"],
    a: "Mình có danh sách đây, nhưng chuyện đi làm của anh Bill dài lắm, nên để anh ấy tự kể trong video." },
  { id: "start", topic: "Game dev", tier: "story", pose: "think", q: "Bill bắt đầu làm game từ khi nào?", keys: ["bat dau lam game", "lam game tu khi nao", "lam game lau chua", "lam game bao lau"],
    a: "Anh Bill làm game được hơn 5 năm rồi. Còn vì sao anh ấy chọn nghề này thì bạn nên hỏi thẳng anh ấy.", suggest: "Điều gì khiến anh quyết định theo nghề làm game?" },
  { id: "team", topic: "Studio", tier: "bill", pose: "neutral", q: "Studio có bao nhiêu người?", keys: ["bao nhieu nguoi", "may nguoi", "lam mot minh", "team co", "nhan vien"],
    a: "Mình đếm rồi, mà anh Bill không cho nói. Bạn gửi câu này đi, anh ấy sẽ trả lời trong video." },
  { id: "real", topic: "Sản phẩm", tier: "public", pose: "wave", q: "Game trên kênh có chơi được thật không?", keys: ["choi duoc that", "game that khong", "game tren kenh", "choi game o dau", "hold my pho"],
    a: "Chơi được thật nhé. Hold My Pho chạy ngay trên trình duyệt ở play.billthedevstudio.com, còn Meh Merge, Nah Blocks và Bruh Arrows thì đã có trên Google Play." },
  { id: "engine", topic: "Công nghệ", tier: "public", pose: "explain", q: "Bill dùng Unity hay Godot?", keys: ["dung unity", "bang unity", "unity hay godot", "dung godot", "bang godot", "engine gi", "engine nao", "dung phan mem gi"],
    a: "Anh Bill dùng cả hai. Unity là nghề chính của anh ấy, còn Hold My Pho thì được làm bằng Godot." },
  { id: "animation", topic: "Animation", tier: "bill", pose: "think", q: "Bill làm hoạt hình bằng cách nào?", keys: ["hoat hinh", "animation", "lam phim", "dung video", "lam video"],
    a: "Cách làm hoạt hình thì mình để anh Bill tự kể, vì đó là chuyện hậu trường của anh ấy.", suggest: "Một tập hoạt hình trên kênh được làm qua những bước nào?" },
  { id: "lucy", topic: "AI", tier: "public", pose: "wave", q: "Lucy là ai?", keys: ["lucy la ai", "ban la ai", "ban la ai vay", "lucy la gi", "lucy co that"],
    a: "Mình là Lucy, trợ lý AI do anh Bill tự làm. Bản đang nói chuyện với bạn chỉ biết những gì anh ấy đã cho phép công khai." },
  { id: "ai", topic: "AI", tier: "story", pose: "explain", q: "Bill có dùng AI không?", keys: ["dung ai khong", "co dung ai", "xai ai", "ai lam het", "dung ai a"],
    a: "Có chứ, mình là bằng chứng đây. Còn AI giúp được anh ấy tới đâu thì bạn nên nghe anh ấy nói.", suggest: "Nếu không có AI thì anh có giữ được tốc độ làm game như bây giờ không?" },
  { id: "fox", topic: "Nhân vật", tier: "bill", pose: "think", q: "Tại sao Bill lại là cáo?", keys: ["tai sao la cao", "sao bill la cao", "sao lai la cao", "con cao"],
    a: "Mình cũng từng thắc mắc như vậy. Câu này chắc phải để anh Bill trả lời." },
  { id: "lilia", topic: "Nhân vật", tier: "bill", pose: "think", q: "Lilia là ai?", keys: ["lilia"],
    a: "Lilia là nhân vật trong phim của kênh. Bạn muốn biết thêm thì để mình chuyển câu hỏi cho anh Bill." },
  { id: "income", topic: "Thu nhập", tier: "bill", pose: "neutral", q: "Bill kiếm được bao nhiêu tiền?", keys: ["kiem bao nhieu", "bao nhieu tien mot thang", "thu nhap", "luong bill", "luong anh", "luong bao nhieu", "luong thang", "luong cua bill", "muc luong", "kiem duoc", "giau khong", "doanh thu"],
    a: "Tiền bạc thì mình không được nói. Bạn gửi câu này đi, anh Bill sẽ quyết định có trả lời trong video hay không.", suggest: "Thu nhập từ game indie hiện tại đã đủ để anh sống chưa?" },
  { id: "family", topic: "Nhân vật", tier: "bill", pose: "think", q: "", keys: ["me bill", "me cua bill", "bo bill", "bo cua bill", "gia dinh bill"],
    a: "Mẹ Bill trên kênh là một nhân vật trong phim. Còn gia đình thật thì là chuyện riêng của anh Bill nên mình không kể được." },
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
    title: "Trò chuyện với Lucy", lead: "Anh Bill cho mình nói vài chuyện thôi. Bạn thử hỏi xem.", placeholder: "Bạn muốn hỏi gì về Bill?", send: "Hỏi",
    more: "Bạn còn muốn biết gì về anh ấy nữa không?", declined: "Bạn hỏi mình chuyện khác nhé.",
    secret: "Chuyện này anh Bill muốn tự kể trong video. Bạn gửi câu này cho anh ấy nhé.", list: "{n} câu hỏi có sẵn",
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
