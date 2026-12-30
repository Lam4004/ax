import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Maximize2, Menu, X } from 'lucide-react';
import {
  ALL_GALLERY_PHOTOS,
  BROCADE_PHOTO,
  BROCADE_POINTS,
  CUISINE_DISHES,
  CUISINE_PHOTO,
  HERO_METRICS,
  HERO_PHOTO,
  ITINERARY_CHECKLIST,
  LANDMARKS,
  SEASONAL_FLOWERS,
  SUMMARY_PILLARS,
  type SeasonKey,
} from './data/sapaContent';
import { BotanicalPlate } from './components/BotanicalPlate';
import { ElevationProfile } from './components/ElevationProfile';
import { ItineraryDrawer } from './components/ItineraryDrawer';
import { LightboxModal } from './components/LightboxModal';
import { ResilientImage } from './components/ResilientImage';

const STORAGE_KEY = 'sapa-itinerary-checked-v1';

const SEASON_FILTERS: { key: SeasonKey; label: string }[] = [
  { key: 'all', label: 'Bốn mùa' },
  { key: 'spring', label: 'Mùa xuân' },
  { key: 'summer', label: 'Mùa hè' },
  { key: 'autumn', label: 'Mùa thu' },
  { key: 'winter', label: 'Mùa đông' },
];

const NAV_LINKS = [
  { href: '#tong-quan', label: 'Tổng quan' },
  { href: '#dia-danh', label: 'Địa danh' },
  { href: '#am-thuc', label: 'Ẩm thực' },
  { href: '#van-hoa', label: 'Văn hóa' },
  { href: '#mua-hoa', label: 'Mùa hoa' },
];

function loadSavedItinerary(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ITINERARY_CHECKLIST.map((item) => item.id));
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id)
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDishId, setActiveDishId] = useState(CUISINE_DISHES[0].id);
  const [activeSeason, setActiveSeason] = useState<SeasonKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    loadSavedItinerary()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setScrollProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeDish = useMemo(
    () =>
      CUISINE_DISHES.find((dish) => dish.id === activeDishId) ??
      CUISINE_DISHES[0],
    [activeDishId]
  );

  const visibleFlowers = useMemo(() => {
    if (activeSeason === 'all') return SEASONAL_FLOWERS;
    return SEASONAL_FLOWERS.filter((flower) => flower.season === activeSeason);
  }, [activeSeason]);

  const openLightboxById = (photoId: string) => {
    const idx = ALL_GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const toggleItineraryItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-mist text-ink">
      {/* Top Bar Contract: Brand — 5 concise links — 1 primary action */}
      <header className="sticky top-0 z-40 border-b border-mist-line bg-mist/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-pine"
          >
            Sa Pa
          </a>

          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Điều hướng chính"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-medium text-ink-muted transition-colors hover:border-ochre hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded-sm bg-pine px-4 py-2 text-xs font-medium text-mist transition-colors hover:bg-pine-light"
            >
              Hành trình
              {checkedIds.length > 0 ? ` (${checkedIds.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-ink transition-colors hover:bg-mist-soft md:hidden"
              aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Reading depth progress bar */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-ochre transition-transform duration-100 ease-out"
            style={{
              transform: `scaleX(${scrollProgress / 100})`,
              transformOrigin: 'left center',
            }}
          />
        </div>

        {/* Mobile navigation panel */}
        {isMobileMenuOpen && (
          <nav
            className="border-t border-mist-line bg-mist px-6 py-4 md:hidden"
            aria-label="Điều hướng di động"
          >
            <ul className="flex flex-col divide-y divide-mist-line">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-ink transition-colors hover:text-ochre"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-pine text-mist">
          <div className="relative min-h-[560px] w-full lg:min-h-[640px]">
            <img
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0d1814]/90 via-[#0d1814]/45 to-[#0d1814]/25"
              aria-hidden="true"
            />

            <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-end px-6 pb-14 pt-28 lg:min-h-[640px] lg:px-8 lg:pb-16">
              <div className="max-w-3xl">
                <p className="text-xs font-medium tracking-wide text-mist/80">
                  Khám phá Sa Pa · Hoàng Liên Sơn · Lào Cai
                </p>
                <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.08] tracking-tight text-mist">
                  Sa Pa — Thị trấn trong sương
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist/88 sm:text-lg">
                  Nằm ở độ cao trung bình 1.500–1.800 m dưới dãy Hoàng Liên Sơn, Sa Pa quyến rũ bởi khí hậu mát mẻ quanh năm, mùa đông lạnh giá và làn sương mù len qua từng con phố tới thung lũng Mường Hoa.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href="#dia-danh"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-mist px-5 py-3 text-sm font-medium text-pine transition-colors hover:bg-mist-soft"
                  >
                    <span>Khám phá địa danh</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openLightboxById(HERO_PHOTO.id)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-b border-mist/50 pb-1 text-sm font-medium text-mist/90 transition-colors hover:border-mist hover:text-mist"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Xem ảnh toàn cảnh</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width 4-column overview strip */}
        <section
          aria-label="Thông số nổi bật về Sa Pa"
          className="border-b border-mist-line bg-mist"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-mist-line px-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-8">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 ${
                  idx % 2 === 1 ? 'sm:pl-8' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-mist-line lg:border-t-0' : ''} ${
                  idx > 0 ? 'lg:pl-8' : ''
                } ${idx < 3 ? 'lg:pr-8' : ''}`}
              >
                <p className="font-mono text-lg font-medium tabular-nums text-pine">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Overview & Elevation Profile */}
        <section id="tong-quan" className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-ochre">01. Tổng quan</p>
                <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Nét thơ mộng giữa mây trời Tây Bắc
                </h2>
              </div>
              <div className="max-w-2xl space-y-5 lg:col-span-8">
                <p className="text-[16px] leading-[1.8] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-pine">
                  Vị trí đặc biệt ở độ cao trung bình từ 1.500 đến 1.800 m so với mực nước biển, nép mình phía dưới dãy Hoàng Liên Sơn hùng vĩ, đã ban tặng cho Sa Pa một bầu không khí hoàn toàn khác biệt. Thời tiết nơi đây quanh năm tươi mát, dịu nhẹ và có thể xuất hiện băng giá khi mùa đông rét đậm tràn về.
                </p>
                <p className="text-[16px] leading-[1.8] text-ink-muted">
                  Vào mỗi buổi sớm mai hay chiều muộn, sương mù nhẹ nhàng len qua những con phố dốc và tràn xuống thung lũng Mường Hoa. Chính nhịp chuyển đổi giữa mây trời, núi cao và bản làng đã tạo nên vẻ đẹp vừa kỳ vĩ vừa thơ mộng cho thị trấn vùng cao này.
                </p>
                <div className="grid grid-cols-1 gap-6 border-t border-mist-line pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Vị trí</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      1.500–1.800 m dưới dãy Hoàng Liên Sơn
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Khí hậu</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      Mát mẻ quanh năm, mùa đông có thể có băng giá
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Cảnh quan</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      Sương mù len phố và thung lũng Mường Hoa
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ElevationProfile />
          </div>
        </section>

        {/* Chapter 02: Iconic Landmarks */}
        <section
          id="dia-danh"
          className="border-t border-mist-line bg-[#eef0ec]/60 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-16 max-w-2xl">
              <p className="text-xs font-medium text-ochre">
                02. Cảnh quan biểu tượng
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Đỉnh cao, cung đèo và những triền ruộng bậc thang
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                Ba dấu ấn thiên nhiên tiêu biểu khắc họa sự giao hòa giữa đất trời Tây Bắc và bàn tay con người tại Sa Pa.
              </p>
            </div>

            <div className="space-y-24">
              {LANDMARKS.map((item, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
                  >
                    <div
                      className={`flex flex-col ${
                        isReversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openLightboxById(item.photo.id)}
                        className="group relative block h-full w-full cursor-zoom-in overflow-hidden text-left"
                        aria-label={`Phóng to ảnh ${item.title}`}
                      >
                        <ResilientImage
                          src={item.photo.src}
                          alt={item.photo.alt}
                          className={`w-full ${
                            item.id === 'terraced-fields'
                              ? 'aspect-[16/10]'
                              : 'aspect-[4/3]'
                          } lg:h-full`}
                          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#0d1814]/70 text-mist opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                      <p className="mt-3 font-serif text-xs italic text-ink-muted">
                        {item.photo.figure} — {item.photo.caption} (Nguồn:{' '}
                        {item.source})
                      </p>
                    </div>

                    <div
                      className={`flex flex-col justify-center ${
                        isReversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <span className="font-mono tabular-nums text-ochre">
                          {item.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.kicker}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {item.elevationLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-3xl font-medium text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-serif text-base italic text-ink-muted">
                        {item.subtitle}
                      </p>
                      <p className="mt-5 text-[15px] leading-[1.75] text-ink-muted">
                        {item.description}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-mist-line pt-5">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ochre"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chapter 03: Mountain Cuisine */}
        <section id="am-thuc" className="border-t border-mist-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-ochre">
                  03. Hương vị núi rừng
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Ẩm thực đặc sản Sa Pa
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                Chọn từng món ăn bên dưới để xem ghi chú hương vị và gợi ý thưởng thức giữa tiết trời vùng cao.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => openLightboxById(CUISINE_PHOTO.id)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden text-left"
                  aria-label="Phóng to ảnh ẩm thực Sa Pa"
                >
                  <ResilientImage
                    src={CUISINE_PHOTO.src}
                    alt={CUISINE_PHOTO.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#0d1814]/70 text-mist opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <p className="mt-3 font-serif text-xs italic text-ink-muted">
                  {CUISINE_PHOTO.figure} — {CUISINE_PHOTO.caption}
                </p>

                <div className="mt-8 border-t border-mist-line pt-6">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <span className="font-mono tabular-nums text-ochre">
                      {activeDish.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeDish.category}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                    {activeDish.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink">
                    {activeDish.tastingNote}
                  </p>
                  <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-mist-line pt-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-ink-muted">
                        Cách thưởng thức
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink">
                        {activeDish.servingTip}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-ink-muted">
                        Gợi ý trải nghiệm
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink">
                        {activeDish.pairing}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="divide-y divide-mist-line border-t border-b border-mist-line"
                  role="tablist"
                  aria-label="Danh sách món ăn đặc sản Sa Pa"
                >
                  {CUISINE_DISHES.map((dish) => {
                    const isSelected = dish.id === activeDish.id;
                    return (
                      <button
                        key={dish.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveDishId(dish.id)}
                        className={`flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors ${
                          isSelected
                            ? 'bg-mist-soft/80 px-4'
                            : 'px-2 hover:bg-mist-soft/45'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`mt-1 font-mono text-xs tabular-nums ${
                              isSelected ? 'text-ochre' : 'text-ink-muted'
                            }`}
                          >
                            {dish.index}
                          </span>
                          <div>
                            <p className="font-serif text-xl font-medium text-ink">
                              {dish.name}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                              {dish.shortDesc}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`mt-1 whitespace-nowrap shrink-0 text-xs font-medium ${
                            isSelected ? 'text-ochre' : 'text-ink-muted'
                          }`}
                        >
                          {isSelected ? 'Đang xem' : 'Chi tiết'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 04: People & Brocade Culture (High-contrast Pine Band) */}
        <section id="van-hoa" className="bg-pine py-20 text-mist lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium text-ochre-light">
                  04. Con người & bản sắc
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-mist sm:text-4xl">
                  Thổ cẩm thủ công và nhịp sống vùng cao
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-mist/82">
                  Giữa màn sương mờ và những dãy núi cao, nghề dệt thổ cẩm của đồng bào Sa Pa vẫn bền bỉ trao truyền qua từng thế hệ. Từng tấm vải không chỉ mang giá trị sử dụng mà còn là ký ức văn hóa sống động của núi rừng Tây Bắc.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-mist/15 pt-8 sm:grid-cols-2">
                  {BROCADE_POINTS.map((item, idx) => (
                    <div key={item.title}>
                      <p className="font-mono text-xs tabular-nums text-ochre-light">
                        0{idx + 1}
                      </p>
                      <h3 className="mt-1.5 font-serif text-lg font-medium text-mist">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist/75">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <button
                  type="button"
                  onClick={() => openLightboxById(BROCADE_PHOTO.id)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden text-left"
                  aria-label="Phóng to ảnh thổ cẩm thủ công Sa Pa"
                >
                  <ResilientImage
                    src={BROCADE_PHOTO.src}
                    alt={BROCADE_PHOTO.alt}
                    className="aspect-[4/3] w-full bg-pine-light"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#0d1814]/75 text-mist opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <p className="mt-3 font-serif text-xs italic text-mist/70">
                  {BROCADE_PHOTO.figure} — {BROCADE_PHOTO.caption} (Nguồn:{' '}
                  {BROCADE_PHOTO.source})
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 05: Seasonal Flowers */}
        <section id="mua-hoa" className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-ochre">
                  05. Sắc hoa bốn mùa
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Những mùa hoa đặc trưng của Sa Pa
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  Mỗi mùa đi qua, núi rừng Hoàng Liên Sơn và các thung lũng lại khoác lên một gam màu hoa riêng biệt.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1 rounded-sm bg-mist-soft p-1"
                role="tablist"
                aria-label="Lọc mùa hoa Sa Pa"
              >
                {SEASON_FILTERS.map((season) => {
                  const isActive = activeSeason === season.key;
                  return (
                    <button
                      key={season.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSeason(season.key)}
                      className={`cursor-pointer whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-pine text-mist'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {season.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-x-8 gap-y-12 ${
                visibleFlowers.length === 1
                  ? 'max-w-2xl'
                  : 'md:grid-cols-2'
              }`}
            >
              {visibleFlowers.map((flower) => (
                <article
                  key={flower.id}
                  className="flex flex-col border-b border-mist-line pb-8"
                >
                  <BotanicalPlate flower={flower} />
                  <div className="mt-5 flex items-center gap-2 text-xs text-ink-muted">
                    <span
                      className="font-medium"
                      style={{ color: flower.colorHex }}
                    >
                      {flower.seasonLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {flower.months}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{flower.location}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                    {flower.name}
                    {flower.alternateName ? (
                      <span className="ml-2 font-serif text-lg font-normal italic text-ink-muted">
                        ({flower.alternateName})
                      </span>
                    ) : null}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink">
                    {flower.description}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {flower.detailNote}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Summary Section */}
        <section
          id="tong-ket"
          className="border-t border-mist-line bg-[#eef0ec]/70 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium text-ochre">Tổng kết</p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Sa Pa là điểm đến giao hòa của bốn giá trị đặc sắc
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 divide-y divide-mist-line border-t border-b border-mist-line sm:grid-cols-2 sm:divide-y-0">
              {SUMMARY_PILLARS.map((pillar, idx) => (
                <a
                  key={pillar.id}
                  href={pillar.anchorHref}
                  className={`group flex flex-col justify-between py-9 transition-colors hover:bg-mist/80 ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-mist-line sm:pl-10' : 'sm:pr-10'
                  } ${idx >= 2 ? 'sm:border-t sm:border-mist-line' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-ochre">
                        {pillar.index}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-center gap-5 text-center">
              <blockquote className="max-w-2xl font-serif text-xl italic leading-relaxed text-pine sm:text-2xl">
                “Nơi núi rừng chạm mây trời, sắc hoa luân chuyển theo bốn mùa và bản sắc vùng cao hiện hữu trong từng đường dệt thổ cẩm.”
              </blockquote>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="cursor-pointer rounded-sm bg-pine px-6 py-3 text-sm font-medium text-mist transition-colors hover:bg-pine-light"
              >
                Mở sổ tay hành trình ({checkedIds.length}/{ITINERARY_CHECKLIST.length})
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-mist-line bg-mist py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div>
            <p className="font-serif text-xl font-semibold text-pine">
              Khám Phá Sa Pa
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-ink-muted">
              Tổng hợp nội dung giới thiệu về Sa Pa — độ cao 1.500–1.800 m, đỉnh Fansipan, đèo Ô Quy Hồ, ruộng bậc thang, ẩm thực, thổ cẩm và bốn mùa hoa.
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              Nguồn tham khảo trong tư liệu: sunworld.vn · bdatrip.com · goldencyclingtours.com · vietnamairlines.com
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-ink-muted"
            aria-label="Liên kết chân trang"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      <LightboxModal
        photos={ALL_GALLERY_PHOTOS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />

      <ItineraryDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        checkedIds={checkedIds}
        onToggleId={toggleItineraryItem}
        onReset={() => setCheckedIds([])}
      />
    </div>
  );
}
