import { COPY } from "@/content/copy";
import { featured, gameBySlug, playable } from "@/content/games";
import { CONTACTS, FOUNDER_PHOTO } from "@/content/studio";
import { asset, SITE } from "@/lib/site";
import { loadPosts } from "@/lib/news";
import { Fox } from "../Fox";
import { GameVideo, Shorts } from "../game/GameSheetContent";
import { HeroTitle } from "../motion";
import { PostTile } from "../news/NewsList";
import { FollowRow } from "../Social";
import { Button, Container, PlayButton, Slogan, T, TextLink } from "../ui";
import { GameRow } from "./Library";
import { Cards, Stats } from "./Sections";

const section = "py-[clamp(44px,6vw,88px)]";
const link = "inline-flex min-h-11 items-center self-start text-[17px]";

export function Videos() {
  const pho = featured[0];
  return (
    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-2">
      <GameVideo game={pho} locale="vi" />
      <Shorts game={pho} locale="vi" highlights />
    </div>
  );
}

export function VietnameseHome() {
  const [lead] = featured;
  const posts = loadPosts({ locale: "vi", drafts: false })
    .filter((p) => !p.games.some((slug) => gameBySlug(slug)?.status === "dropped"))
    .slice(0, 2);
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Container className="grid items-center gap-y-8 pb-6 pt-7 sm:py-12 lg:min-h-[min(740px,calc(100svh-73px))] lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="hero-copy flex flex-col items-start gap-4 sm:gap-6">
            <Slogan className="text-[15px] text-muted" />
            <HeroTitle lines={["Chào bạn,", "mình là Bill!"]} className="text-[clamp(48px,6.4vw,104px)] font-black leading-[1.12] tracking-tight sm:max-lg:text-[72px]" />
            <p className="m-0 max-w-[44ch] text-[17px] leading-relaxed text-soft sm:text-xl">
              Mình làm game ở TP. Hồ Chí Minh rồi kể chuyện làm game trên YouTube. Nếu bạn vừa xem video chú cáo bưng tô phở trên xe ôm thì có thể chơi thử ngay trên trình duyệt.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
              <PlayButton game={lead} locale="vi" named />
              <TextLink className={link} href="#games">Game khác</TextLink>
            </div>
          </div>
          <div className="mx-auto w-[94%] max-w-[560px] lg:w-full"><Cards locale="vi" /></div>
        </Container>
      </section>

      <section id="games" className="scroll-mt-20">
        <Container className={section}>
          <h2 className={`${T.h2} mb-6`}>Bạn đang tìm game nào?</h2>
          {featured.map((game) => <GameRow key={game.slug} game={game} locale="vi" large />)}
          <h3 className={`${T.item} border-t border-line pb-4 pt-8`}>Game giải đố trên điện thoại</h3>
          <div className="grid items-center gap-x-10 lg:grid-cols-2">
            {playable.filter((g) => !g.featured).map((game) => <GameRow key={game.slug} game={game} locale="vi" compact />)}
            <Button href={asset("/vi/games/")} variant="outline" className="justify-self-start max-lg:mt-4">Xem tất cả game</Button>
          </div>
        </Container>
      </section>

      <section id="studio" className="scroll-mt-20 bg-sheet">
        <Container className={`grid items-center gap-7 sm:grid-cols-[1fr_2fr] lg:gap-16 ${section}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(FOUNDER_PHOTO)} alt={COPY.vi.studio.photo} loading="lazy" className="aspect-square w-36 rounded-2xl object-cover object-top sm:w-full" />
          <div data-reveal className="flex max-w-[62ch] flex-col gap-4">
            <h2 className={T.h2}>Mình là ai?</h2>
            <p className={T.lead}>Mấy game bạn vừa thấy ở trên đều do mình tự làm.</p>
            <p className={T.body}>Trước đây mình thường chỉ làm một phần trong game của người khác, nên mình mở studio để tự làm thử từ đầu đến cuối. Còn chuyện mình bao nhiêu tuổi, học ở đâu và từng làm ở đâu thì mình để dành kể trong video hỏi đáp nhé.</p>
            <TextLink className={link} href={asset("/vi/about/")}>Đọc thêm về mình</TextLink>
          </div>
        </Container>
      </section>
      <Stats locale="vi" />
      <Container className={`flex flex-col gap-6 ${section}`}>
        <h2 className={T.h2}>Chuyện làm game</h2>
        <Videos />
        <div>
          {posts.map((p) => <PostTile key={p.slug} p={p} locale="vi" />)}
          <TextLink href={asset("/vi/news/")} className={link}>Xem tất cả bài viết</TextLink>
        </div>
      </Container>
      <section className="border-y border-line bg-sheet">
        <Container className={`flex flex-wrap items-center gap-7 ${section}`}>
          <Fox label="Chú cáo đeo kính đen của Bill The Dev" className="w-24 lg:w-40" />
          <div className="flex max-w-[64ch] flex-[1_1_480px] flex-col items-start gap-4">
            <h2 className={T.h3}>Bạn muốn hỏi mình điều gì?</h2>
            <p className={T.body}>Nếu bạn đang học lập trình và chưa biết bắt đầu làm game từ đâu, hoặc tò mò vì sao mình lại cho một con cáo đi xe ôm, bạn cứ gửi câu hỏi cho mình nhé.</p>
            <p className={T.body}>Bạn cũng có thể bấm vào Lucy ở góc dưới bên phải để hỏi về từng game.</p>
            <Button href={asset("/ask/")}>Hỏi Bill</Button>
          </div>
        </Container>
      </section>
      <section id="services" className="scroll-mt-20">
        <Container className={`flex flex-wrap items-center justify-between gap-5 ${section}`}>
          <div className="max-w-[62ch]">
            <h2 className={`${T.h3} mb-3`}>Bạn đang cần thêm người làm cùng?</h2>
            <p className={T.body}>Ngoài những game ở đây, mình cũng nhận làm game Unity, ứng dụng thực tế ảo và phần mềm cho các studio và doanh nghiệp.</p>
          </div>
          <Button variant="outline" href={asset("/vi/services/")}>Xem cách mình làm việc</Button>
        </Container>
      </section>
      <section id="contact" className="scroll-mt-20 border-t border-line">
        <Container className={`flex flex-col items-start gap-5 ${section}`}>
          <h2 className={T.h2}>Cảm ơn bạn đã ghé qua!</h2>
          <p className={`${T.lead} max-w-[54ch]`}>Nếu bạn đã chơi thử thì kể mình nghe bạn thích đoạn nào nhé. Có chỗ nào chơi mãi vẫn thấy khó chịu thì mình cũng muốn biết để xem lại.</p>
          <ContactLinks />
          <TextLink className={link} href={asset("/vi/contact/")}>Báo lỗi, trao đổi công việc hoặc liên hệ báo chí</TextLink>
        </Container>
      </section>
    </>
  );
}

export function ContactLinks() {
  return (
    <>
      <TextLink href={CONTACTS[0].href} className="inline-flex min-h-11 max-w-full items-center text-[clamp(21px,3vw,38px)] [overflow-wrap:anywhere]">{SITE.email}</TextLink>
      <div className="flex flex-wrap items-center gap-3">
        <Button href={CONTACTS[0].href}>{COPY.vi.contact.email}</Button>
        <Button href={CONTACTS[2].href} variant="outline">{COPY.vi.contact.zalo}</Button>
        <TextLink className={link} href={CONTACTS[4].href}>Nhắn Discord</TextLink>
      </div>
      <FollowRow label={COPY.vi.contact.follow} />
    </>
  );
}

export function Biography() {
  return (
    <Container className={`flex flex-col gap-10 ${section}`}>
      <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
        <div className="flex max-w-[62ch] flex-col gap-4">
          <h2 className={T.h3}>Vì sao mình mở studio?</h2>
          <p className={T.body}>Mấy năm làm game cùng các nhóm khác, mình thường chỉ phụ trách một phần trong mỗi game. Mình muốn thử tự làm một game từ lúc nghĩ ra cách chơi cho tới lúc phát hành, nên mình mở Bill The Dev Studio.</p>
          <p className={T.body}>Lúc mới bắt tay vào làm một game, mình cứ để mấy khối hộp màu xám trên màn hình rồi chơi thử trước. Nếu chơi với mấy khối hộp đó mà chưa thấy vui thì mình còn sửa cách chơi, chưa ngồi vẽ gì cả.</p>
          <p className={T.body}>Có điều là mình vẫn thích làm game mà bây giờ lại gần như chẳng chơi game nữa. Mình có kể kỹ hơn trong video này.</p>
        </div>
        <GameVideo game={featured[0]} locale="vi" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
        <div className="max-w-[64ch]">
          <h2 className={`${T.h3} mb-3`}>Bạn muốn hỏi mình chuyện gì?</h2>
          <p className={T.body}>Các bạn hay hỏi nhất là mình bao nhiêu tuổi, học ở đâu rồi trước đây làm ở đâu. Mình để dành mấy câu đó để trả lời trong video hỏi đáp. Nếu còn chuyện gì bạn muốn biết thì gửi thêm câu hỏi cho mình nhé.</p>
        </div>
        <Button href={asset("/ask/")}>Hỏi Bill</Button>
      </div>
    </Container>
  );
}

export function ContactGuide() {
  return (
    <Container className={`grid items-start gap-10 lg:grid-cols-2 ${section}`}>
      <div className="flex flex-col gap-4">
        <h2 className={T.h3}>Bạn gặp lỗi khi chơi?</h2>
        <p className={T.body}>Bạn gửi email cho mình kèm tên game, máy bạn đang dùng và những gì bạn vừa làm trước khi gặp lỗi nhé. Nếu có ảnh chụp màn hình thì mình sẽ dễ hình dung hơn.</p>
        <h2 className={`${T.h3} mt-4`}>Trao đổi công việc</h2>
        <p className={T.body}>Bạn có thể nhắn Zalo để nói qua về ý tưởng hoặc gửi email kèm bản thử và phần việc bạn cần mình hỗ trợ.</p>
        <TextLink className={link} href={asset("/vi/services/")}>Xem cách mình làm việc</TextLink>
        <h2 className={T.h3}>Viết bài hoặc phỏng vấn</h2>
        <p className={T.body}>Nếu muốn hẹn phỏng vấn hoặc xin thêm hình ảnh, bạn gửi email cho mình kèm tên báo hoặc kênh của bạn nhé.</p>
        <TextLink className={link} href={asset("/vi/press/")}>Tải logo và ảnh game</TextLink>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-5 lg:sticky lg:top-28">
        <ContactLinks />
        <TextLink className={link} href={asset("/ask/")}>Hỏi mình về chuyện làm game</TextLink>
      </div>
    </Container>
  );
}
