// The copy of /ask/, where viewers send Bill a question for his Q&A video. This repo is public: nothing he has not announced.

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
  metaDescription: "Gửi câu hỏi của bạn cho video Q&A của Bill The Dev.",
  title: "Hỏi Bill bất cứ điều gì",
  form: {
    title: "Gửi câu hỏi cho video Q&A",
    placeholder: "Bạn muốn hỏi mình điều gì?", nickname: "Tên của bạn",
    question: "Câu hỏi của bạn", topic: "Chủ đề", name: "Tên hoặc biệt danh", anonymous: "Gửi ẩn danh", onVideo: "Mình đồng ý cho câu hỏi và tên hiện trong video",
    similar: "Có {n} người đã hỏi câu gần giống vậy. Bạn vẫn gửi được, mình sẽ gom chung lại.",
    send: "Gửi câu hỏi cho Bill", sending: "Đang gửi", failed: "Chưa gửi được. Câu hỏi của bạn vẫn còn ở đây, bạn thử lại giúp mình nhé.", limited: "Hôm nay bạn gửi nhiều câu rồi, mai quay lại nhé.", short: "Câu hỏi hơi ngắn, bạn viết thêm một chút nhé.",
    note: "Mình chỉ lưu câu hỏi, chủ đề và tên bạn ghi ở đây. Bạn đừng gửi thông tin riêng tư nhé.", sentTitle: "Cảm ơn bạn đã gửi câu hỏi cho mình!",
    sent: [
      "Mình sẽ cố gắng cover hầu hết nội dung câu hỏi của các bạn. Nếu là những câu hỏi quá nhạy cảm hay khiếm nhã thì mình xin phép không trả lời nha ạ.",
      "Mình cảm ơn các bạn rất nhiều vì đã ủng hộ mình, hãy tiếp tục đi cùng mình trên chặng đường sắp tới nhaaa.",
    ],
    another: "Gửi thêm câu nữa",
  },
  donate: {
    title: "Mua cho Bill một tô phở", text: "Nếu bạn thích những trò linh tinh mà mình đang làm thì có thể góp thêm kinh phí để mình làm tiếp. Không donate thì câu hỏi vẫn được đọc như thường.",
    free: "Tùy tâm", memo: "Nội dung chuyển khoản", scan: "Quét mã bằng app ngân hàng",
  },
};
