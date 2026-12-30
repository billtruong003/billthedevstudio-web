// The copy of /ask/, where viewers send Bill a question for his Q&A video. This repo is public: nothing he has not announced.

export type Pose = "wave" | "present" | "think";
export type FoxPose = "glance" | "cheer";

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
  lucy: "Lucy",
  form: {
    title: "Gửi câu hỏi cho video Q&A", lead: "Anh Bill bảo “sắp xong” từ hôm qua rồi. Bạn cứ hỏi trước nhé.",
    placeholder: "Bạn muốn hỏi anh Bill điều gì?", nickname: "Tên của bạn", thanks: "Giờ thì đến lượt anh Bill nghĩ câu trả lời.",
    question: "Câu hỏi của bạn", topic: "Chủ đề", name: "Tên hoặc biệt danh", anonymous: "Gửi ẩn danh", onVideo: "Mình đồng ý cho câu hỏi và tên hiện trong video",
    similar: "Có {n} người đã hỏi câu gần giống vậy. Bạn vẫn gửi được, mình sẽ gom chung lại.",
    send: "Gửi câu hỏi cho Bill", sending: "Đang gửi", failed: "Chưa gửi được. Câu hỏi của bạn vẫn còn ở đây, bạn thử lại giúp mình nhé.", limited: "Hôm nay bạn gửi nhiều câu rồi, mai quay lại nhé.", short: "Câu hỏi hơi ngắn, bạn viết thêm một chút nhé.",
    note: "Mình chỉ lưu câu hỏi, chủ đề và tên bạn ghi ở đây. Bạn đừng gửi thông tin riêng tư nhé.", sentTitle: "Đã gửi cho anh Bill", sent: "Cảm ơn bạn. Mã câu hỏi của bạn là", another: "Gửi thêm câu nữa",
  },
  donate: {
    title: "Mua cho Bill một tô phở", text: "Nếu bạn thích những trò linh tinh mà Bill đang làm thì có thể góp thêm kinh phí để anh ấy làm tiếp. Không donate thì câu hỏi vẫn được đọc như thường.",
    free: "Tùy tâm", memo: "Nội dung chuyển khoản", scan: "Quét mã bằng app ngân hàng",
  },
};
