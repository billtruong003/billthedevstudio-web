import { PLAY_URL, type Locale } from "@/lib/site";

type Text = Record<Locale, string>;
type Rows = Record<Locale, [string, string][]>;

export type Game = {
  slug: string;
  name: string;
  viName?: string;
  platform: "android" | "web" | "quest";
  status: "live" | "soon" | "dropped";
  featured?: number;
  label: string;
  genre: Text;
  hook: Text;
  tagline?: string;
  about: Record<Locale, string[]>;
  features: Rows;
  info?: Rows;
  icon: string;
  keyArt: string;
  poster?: string;
  media: string[];
  wide?: boolean;
  video?: string;
  videoTitle?: Text;
  videoPoster?: string;
  shorts?: { id: string; title: Text; poster: string; featured?: boolean }[];
  trailerFile?: string;
  playPackage?: string;
  playUrl?: string;
  privacy?: string;
};

const art = (slug: string, count: number, wide = false) => ({
  icon: `/img/games/${slug}/icon.png`,
  keyArt: `/img/games/${slug}/feature.jpg`,
  media: Array.from({ length: count }, (_, i) => `/img/games/${slug}/${wide ? "shot" : "play"}${i + 1}.jpg`),
  wide,
});

export const gameName = (g: Game, locale: Locale) => locale === "vi" && g.viName ? g.viName : g.name;
export const platformName = (g: Game, locale: Locale = "en") =>
  ({ web: locale === "vi" ? "Trình duyệt" : "Web", android: "Android", quest: "Meta Quest" })[g.platform];

export const playLink = (g: Game) => g.status === "live" ? (g.playPackage ? PLAY_URL(g.playPackage) : g.playUrl) : undefined;

export const GAMES: Game[] = [
  {
    slug: "hold-my-pho", name: "Hold My Pho", featured: 1, platform: "web", status: "live", label: "#FFC776",
    genre: { en: "Balancing game", vi: "Giữ thăng bằng" },
    hook: { en: "You're a fox riding pillion with a bowl of pho. How far can you go without spilling it?", vi: "Bạn ngồi sau xe ôm bưng một tô phở, còn bác tài thì cứ thế chạy tới gần 50 km/h. Bạn đi được bao xa trước khi làm đổ phở?" },
    about: {
      en: ["Keep the fox’s bowl steady as the bike picks up speed through the streets of Vietnam, reaching around 50 km/h."],
      vi: ["Chú cáo ngồi sau xe là bạn đấy. Bác tài lo chuyện chạy xe rồi nên bạn chỉ cần giữ thăng bằng cho tô phở."],
    },
    features: {
      en: [["A different ride", "The route through Vietnam changes at random on each run."], ["Distance", "Compare your distance on the shared leaderboard."]],
      vi: [["Đường đi", "Mỗi chuyến xe đi qua những con phố ở Việt Nam mà game chọn ngẫu nhiên nên bạn khó mà học thuộc đường."], ["Bảng xếp hạng", "Chơi xong, bạn có thể xem mình đi được bao xa so với những người cùng chơi."]],
    },
    ...art("hold-my-pho", 8),
    playUrl: "https://play.billthedevstudio.com/holdmypho/", privacy: "https://play.billthedevstudio.com/holdmypho/privacy.html",
    videoPoster: "/img/games/hold-my-pho/jDEvL7Kaw4o.webp",
    video: "jDEvL7Kaw4o", videoTitle: { vi: "Tôi làm game, nhưng chẳng còn chơi game nữa", en: "I make games but hardly play them anymore" },
    shorts: [
      { id: "ymHE2ek-Ls0", title: { vi: "Khinh thường tài xế giao phở và cái kết", en: "What happens when you look down on the pho delivery driver" } },
      { id: "4zLv2-NxG7o", featured: true, title: { vi: "Tôi đã tìm ra cách ăn phở nhanh nhất Việt Nam", en: "I found the fastest way to eat pho in Vietnam" } },
      { id: "1BbD92yPPDk", featured: true, title: { vi: "Tại sao gọi phở không hành vẫn có hành?", en: "Why does my pho still have onions when I ask for none?" } },
      { id: "p66_2cKqE08", featured: true, title: { vi: "Tôi đã làm một tựa game bán phở mà không ai chịu bán phở", en: "I made a game about selling pho and nobody wants to sell pho" } },
      { id: "9Q6LzyU4iBg", title: { vi: "Cách mở quán phở với số vốn 0 đồng", en: "How to open a pho shop with no money" } },
    ].map((short) => ({ ...short, poster: `/img/games/hold-my-pho/${short.id}.webp` })),
  },
  {
    slug: "poop-rush", name: "Poop Rush", viName: "Poop Rush: Cục Cứt Chạy Cống", featured: 2, platform: "android", status: "live", label: "#F8BE60",
    genre: { en: "Endless runner", vi: "Chạy vượt chướng ngại vật" },
    tagline: "Run for the toilet paper.",
    hook: { en: "Someone just flushed you down the toilet. Run through an endless pipe and pick up toilet paper along the way.", vi: "Bạn là cục cứt vừa bị nước cuốn xuống bồn cầu. Giờ thì bạn phải vừa chạy dọc đường cống vừa nhặt giấy vệ sinh." },
    about: {
      en: ["Based on my short film “Tôi kiếm 1 triệu đô từ cứt”. Switch lanes, jump or duck as you run through the sewer, subway tunnel, strange pools, neon canal and frozen gutter."],
      vi: ["Mình làm Poop Rush từ phim ngắn “Tôi kiếm 1 triệu đô từ cứt”. Đường ống trong game dài vô tận, đi qua cả hầm tàu điện ngầm, mấy hồ nước kỳ lạ, kênh đèn neon rồi đến rãnh nước đóng băng."],
    },
    features: {
      en: [["On the run", "Collect toilet paper while dodging obstacles."], ["Competition", "Try the daily challenge, compete in the weekly league or send friends a challenge code."]],
      vi: [["Né vật cản", "Tùy thứ đang chắn đường mà bạn có thể đổi làn, nhảy qua hoặc cúi xuống để luồn bên dưới."], ["Thi với bạn bè", "Bạn có thể gửi mã cho bạn bè để cùng chơi một thử thách. Game cũng có thử thách hằng ngày và giải đấu hằng tuần."]],
    },
    ...art("poop-rush", 8), playPackage: "com.billthedev.pooprun", privacy: "/privacy/poop-rush/",
  },
  {
    slug: "meh-merge", name: "Meh Merge", platform: "android", status: "live", label: "#B7A6FF",
    genre: { en: "Drop and merge puzzle", vi: "Giải đố ghép bóng" },
    tagline: "Two mehs make a bigger meh.",
    hook: { en: "Drop balls in a jar. Two the same merge into a bigger one. Chain combos and don't let it fill up.", vi: "Lọ sắp đầy rồi mà giữa hai quả bóng bạn muốn ghép lại vướng đúng một quả khác. Bạn sẽ thả quả tiếp theo vào đâu?" },
    about: {
      en: ["Drop balls into a jar. Two the same merge into a bigger one, and the jar slowly fills up.",
           "Every drop is a small plan: where it lands decides what merges next. Keep the chain going and don't let it reach the top."],
      vi: ["Trong Meh Merge, hai quả bóng giống nhau vừa chạm nhau thì sẽ nhập thành một quả to hơn. Nếu quả mới lại chạm vào một quả cùng loại thì bạn có thể ghép được cả chuỗi chỉ với một lần thả."],
    },
    features: {
      en: [["Drop and merge", "Two balls the same become a bigger one. Pick where each one lands."], ["Chain combos", "One merge can set off the next. Long chains, big scores."], ["Coins and skins", "Earn coins as you play and unlock new looks."]],
      vi: [["Ghi điểm", "Ghép được cả chuỗi thì bạn sẽ ghi nhiều điểm hơn, nhưng nhớ chừa chỗ để quả tiếp theo không tràn ra ngoài nhé."], ["Đổi kiểu bóng", "Bạn có thể dùng xu kiếm được trong lúc chơi để mở thêm các kiểu bóng."]],
    },
    ...art("meh-merge", 8), poster: "/img/games/meh-merge/poster.jpg",
    video: "M3JXoXfuPvw", playPackage: "com.billthedev.mehmerge", privacy: "/privacy/meh-merge/",
  },
  {
    slug: "nah-blocks", name: "Nah Blocks", platform: "android", status: "live", label: "#3DDC97",
    genre: { en: "Block puzzle", vi: "Xếp khối" },
    tagline: "Line 'em up. They say nah.",
    hook: { en: "Drag blocks onto the board and fill a line to clear it. The blocks have opinions about it.", vi: "Hai khối đầu tiên nằm vừa khít bên nhau, nhưng đến lúc cầm khối thứ ba lên thì bạn mới thấy chẳng còn chỗ nào để đặt." },
    about: {
      en: ["Drag blocks onto the board. Fill a row or a column and it clears.",
           "Three blocks come at a time, and you have to place them all. Think ahead, keep the board open, and beat your own best score."],
      vi: ["Mỗi lượt bạn nhận ba khối và phải đặt hết cả ba lên bàn. Khi bạn lấp kín một hàng ngang hoặc một cột dọc thì các ô ở đó sẽ biến mất."],
    },
    features: {
      en: [["Drag and clear", "Fill a row or a column and it clears."], ["Board blasts", "Clear the whole board for a blast and a bonus tray."], ["A rescue when stuck", "Out of room? A rescue gives you one more go."]],
      vi: [["Chừa chỗ", "Nếu chưa có chỗ cho khối dài thì thử xem hai khối còn lại có xóa được hàng nào để lấy chỗ cho nó không."], ["Dọn sạch bàn", "Khi xóa được hết các ô trên bàn, bạn sẽ nhận thêm một khay khối thưởng."], ["Khi bí", "Khi hết chỗ đặt khối, bạn vẫn còn một cơ hội để chơi tiếp."]],
    },
    ...art("nah-blocks", 8), poster: "/img/games/nah-blocks/poster.jpg",
    video: "MzKyiu0qgWU", playPackage: "com.billthedev.nahblocks", privacy: "/privacy/nah-blocks/",
  },
  {
    slug: "bruh-arrows", name: "Bruh Arrows", platform: "android", status: "live", label: "#FF7A7E",
    genre: { en: "Path puzzle", vi: "Giải đố với mũi tên" },
    tagline: "Tap. Yeet. Bruh.",
    hook: { en: "Tap an arrow and it flies off the board, if its path is clear. Find the right order and clear them all.", vi: "Mũi tên này thì vướng mũi tên kia. Giữa cả đám đang chắn đường nhau như thế, bạn sẽ cho mũi tên nào bay đi trước?" },
    about: {
      en: ["Tap an arrow and it flies off the board, if nothing is in its way.",
           "Arrows block each other, so the order matters. Find the right one and clear the board in as few taps as you can."],
      vi: ["Bạn chạm vào một mũi tên để nó bay đi theo hướng đầu nhọn. Chỉ cần còn một mũi tên chắn ngang đường thì nó vẫn chưa ra khỏi bàn được."],
    },
    features: {
      en: [["Order matters", "An arrow only flies if its path is clear."], ["Levels that grow", "Small boards first, then bigger and bigger tangles."], ["Arrow skins", "Unlock new arrow styles with the coins you earn."]],
      vi: [["Tìm lối ra", "Bạn có thể bắt đầu từ những mũi tên chỉ ra mép bàn rồi nhìn lại xem chúng vừa nhường đường cho mũi tên nào."], ["Màn sau", "Càng về sau thì bàn chơi càng rộng và các mũi tên càng đan vào nhau. Bạn có thể dùng xu để đổi kiểu mũi tên."]],
    },
    ...art("bruh-arrows", 8), poster: "/img/games/bruh-arrows/poster.jpg",
    video: "hPeMVKr5c7E", playPackage: "com.billthedev.bruharrows", privacy: "/privacy/bruh-arrows/",
  },
  {
    slug: "duck-drip", name: "Duck Drip", platform: "android", status: "soon", label: "#FFD25E",
    genre: { en: "Water ripple puzzle", vi: "Giải đố với sóng nước" },
    tagline: "Every drop counts.",
    hook: { en: "Yippy the rubber duck can't swim. Tap to drop water, ride the ripples and bring her three ducklings home past soap, mud, hair dryers and whirlpools.", vi: "Ba chú vịt con trôi dạt khắp bồn tắm mà vịt mẹ Yippy lại chẳng biết bơi. Bạn sẽ đưa Yippy đến chỗ các con bằng cách nào?" },
    about: {
      en: ["Yippy is a rubber duck who can't swim, and one big splash has scattered her three ducklings across the tub.",
           "Tap to drop a drip of water. Its ripples push her along: aim them past soap bars, mud, hair dryers and whirlpools, pick up the babies and float home to the swim ring. Do it within par and the crown is yours."],
      vi: ["Mỗi lần bạn chạm vào mặt nước thì một giọt nước rơi xuống và tạo thành những vòng sóng. Muốn đẩy Yippy sang phải, bạn thử nhỏ nước ở bên trái vịt mẹ xem."],
    },
    features: {
      en: [["Real ripples", "Every drop sends out ripples. Where it lands decides where she floats."], ["200 levels, 10 worlds", "From the bathtub to the beach: soap, mud, hair dryers, whirlpools, tide pools."], ["Par crowns", "Bring all three babies home in par drops to win the crown."]],
      vi: [["Đón vịt con", "Bạn cần đưa Yippy đi đón đủ ba con rồi về phao, tránh cả bánh xà phòng, bùn, máy sấy tóc và xoáy nước."], ["Lấy vương miện", "Để lấy vương miện, bạn phải đưa cả đàn về phao mà không dùng quá số giọt nước ghi trên màn chơi."]],
    },
    icon: "/img/games/duck-drip/icon.png", keyArt: "/img/games/duck-drip/feature.jpg",
    media: ["cover", "shot1", "shot2", "shot3"].map((n) => `/img/games/duck-drip/${n}.jpg`),
    trailerFile: "/video/duck-drip-trailer.mp4", privacy: "/privacy/duck-drip/",
    info: { en: [["Levels", "200 in 10 worlds"]], vi: [["Số màn", "200 màn trong 10 thế giới"]] },
  },
  {
    slug: "holo-bastion", name: "Holo Bastion", platform: "quest", status: "soon", label: "#5FE8FF",
    genre: { en: "Mixed reality tower defense", vi: "Thủ thành" },
    tagline: "Defend your table.",
    hook: { en: "A holographic island lands on your real table. Build turrets, cast skills with your bare hands and hold the Core against a whole swarm.", vi: "Khi bạn đeo kính Meta Quest thì trên bàn trước mặt bạn xuất hiện một hòn đảo. Từ ngoài rìa đảo, từng đàn quái đang kéo vào căn cứ." },
    about: {
      en: ["A holographic island lands on your real table. Rifts tear open, swarms march on your Core, and the only controllers you need are your hands.",
           "Pinch turret cards from the tray and merge them up to tier 4, shoot drones down with a finger gun, and pull skill orbs out to slam, chop, burn and frame a Prism beam. Weather fronts reshape the island mid-fight, and the Brood Mother crashes the party."],
      vi: ["Bạn dùng tay nhấc thẻ pháo ra khỏi khay rồi đặt xuống bên đường để chặn quái. Nếu chồng thêm một khẩu cùng loại lên trên thì bạn có thể nâng pháo lên đến cấp 4."],
    },
    features: {
      en: [["Hands only", "No controllers. Pinch, slam, chop, push a palm or frame a Prism with both hands."], ["Your table, your map", "The island snaps onto a real table in your room, or wherever you press your palm."], ["Mixed Reality or Full Dive", "Fight on your desk in passthrough, or take the island into deep space."]],
      vi: [["Dùng tay để bắn", "Bạn có thể làm động tác bắn súng bằng ngón tay để hạ máy bay không người lái hoặc ghép hai bàn tay thành khung để bắn tia Prism."], ["Chọn chỗ chơi", "Kính sẽ tự tìm mặt bàn. Bạn cũng có thể đặt lòng bàn tay lên một mặt phẳng khác để chọn chỗ cho hòn đảo, hoặc đưa cả đảo ra ngoài không gian."]],
    },
    ...art("holo-bastion", 6, true), video: "1U1WmmL50uo",
    info: { en: [["Headset", "Meta Quest 3 and 3S"], ["Controls", "Hand tracking only"]], vi: [["Kính", "Meta Quest 3 và 3S"], ["Điều khiển", "Kính nhận diện cử động tay"]] },
  },
  {
    slug: "slam-cards", name: "Flip Flop Slam", platform: "web", status: "dropped", label: "#F27AA0",
    genre: { en: "Party game for 2–4", vi: "Đập hình" },
    hook: { en: "The schoolyard card-slapping game from Vietnam, made for the browser. Slam your flip-flop on the table, let the gust flip your card, and land it face up on a friend's. The game has been dropped and is no longer online.", vi: "Mình đã dừng Flip Flop Slam nên giờ bạn không vào chơi được nữa. Bạn vẫn có thể xem lại ảnh và video hồi game còn chạy trên trình duyệt." },
    about: {
      en: ["The card-slapping game Vietnamese kids played at recess, made for the browser. The game has been dropped and is no longer online. In Vietnam it is called Dép Lào Tuổi Thơ: the flip-flops of our childhood.",
           "Slam your flip-flop near your card: the closer the hit, the harder the gust. Push your card toward a friend's, then land it face up on theirs while it lies face down, and the card is yours. Last player standing wins the round."],
      vi: ["Trong game, mỗi người có một lá bài và một chiếc dép. Bạn đập dép xuống bàn càng gần lá bài của mình thì luồng gió hất lá bài đi càng mạnh."],
    },
    features: {
      en: [["Winning a card", "Land your card face up on a face-down card to win it."], ["Rooms", "Friends used to join a room by following a link."]],
      vi: [["Ăn hình", "Bạn ăn được lá bài của người khác khi lá của bạn lật ngửa và rơi đè lên lá đang úp của họ."], ["Phòng chơi cũ", "Trước đây, một người tạo phòng rồi gửi đường dẫn cho bạn bè để cả nhóm cùng vào chơi trên trình duyệt."]],
    },
    viName: "Dép Lào Tuổi Thơ", icon: "/img/games/flip-flop-slam/icon.jpg", keyArt: "/img/games/flip-flop-slam/feature.jpg",
    media: [1, 2, 3].map((n) => `/img/games/flip-flop-slam/shot${n}.jpg`),
    trailerFile: "/video/flip-flop-slam-trailer.mp4",
  },
];

export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug);
export const playable = GAMES.filter((g) => g.status === "live");
export const featured = playable.filter((g) => g.featured).sort((a, b) => a.featured! - b.featured!);
export const platforms = (locale: Locale) => new Map(GAMES.filter((g) => g.status !== "dropped").map((g) => [g.platform, platformName(g, locale)]));
