export type SeasonKey = 'all' | 'spring' | 'summer' | 'autumn' | 'winter';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  figure: string;
  caption: string;
  source?: string;
  location: string;
}

export interface LandmarkItem {
  id: string;
  index: string;
  kicker: string;
  title: string;
  subtitle: string;
  elevationLabel: string;
  highlights: string[];
  description: string;
  source: string;
  photo: GalleryPhoto;
}

export interface ElevationStop {
  id: string;
  label: string;
  altitude: number;
  altitudeDisplay: string;
  climate: string;
  summary: string;
  cx: number;
  cy: number;
}

export interface CuisineDish {
  id: string;
  index: string;
  name: string;
  category: string;
  shortDesc: string;
  tastingNote: string;
  servingTip: string;
  pairing: string;
}

export interface SeasonalFlower {
  id: string;
  season: Exclude<SeasonKey, 'all'>;
  seasonLabel: string;
  months: string;
  name: string;
  alternateName?: string;
  location: string;
  colorHex: string;
  accentHex: string;
  description: string;
  detailNote: string;
}

export interface SummaryPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  anchorHref: string;
}

export interface ItineraryTask {
  id: string;
  chapter: string;
  title: string;
  note: string;
}

export const HERO_PHOTO: GalleryPhoto = {
  id: 'hero-sapa',
  src: '/src/assets/images/hero_sapa_mist_1798593453158.jpg',
  alt: 'Toàn cảnh thị trấn Sa Pa và thung lũng Mường Hoa ẩn hiện trong sương mù buổi sớm',
  figure: 'Hình 01',
  caption:
    'Thị trấn Sa Pa nép mình dưới dãy Hoàng Liên Sơn, nơi làn sương sớm len lỏi qua những con phố nhỏ và thung lũng Mường Hoa.',
  location: 'Thung lũng Mường Hoa · Sa Pa',
};

export const HERO_METRICS = [
  {
    value: '1.500 – 1.800 m',
    label: 'Độ cao trung bình thị trấn',
  },
  {
    value: '3.147,3 m',
    label: 'Đỉnh Fansipan – Nóc nhà Đông Dương',
  },
  {
    value: 'Tứ đại đỉnh đèo',
    label: 'Đèo Ô Quy Hồ vùng Tây Bắc',
  },
  {
    value: '4 mùa sắc hoa',
    label: 'Đỗ quyên, Tớ Dày, tam giác mạch, cải vàng',
  },
];

export const ELEVATION_STOPS: ElevationStop[] = [
  {
    id: 'sapa-town',
    label: 'Thị trấn Sa Pa',
    altitude: 1650,
    altitudeDisplay: '1.500 – 1.800 m',
    climate: 'Mát mẻ quanh năm · Mùa đông lạnh',
    summary:
      'Nằm ngay dưới chân dãy Hoàng Liên Sơn. Sương mù thường xuyên len qua từng dãy phố và phủ xuống thung lũng Mường Hoa tạo nên khung cảnh thơ mộng.',
    cx: 170,
    cy: 215,
  },
  {
    id: 'o-quy-ho',
    label: 'Đèo Ô Quy Hồ',
    altitude: 2000,
    altitudeDisplay: '~2.000 m',
    climate: 'Biển mây · Rét đậm có băng giá',
    summary:
      'Một trong “Tứ đại đỉnh đèo” Tây Bắc, nổi tiếng với biển mây bồng bềnh và cung đường đèo sương mù huyền ảo giữa mùa đông.',
    cx: 410,
    cy: 158,
  },
  {
    id: 'fansipan',
    label: 'Đỉnh Fansipan',
    altitude: 3147.3,
    altitudeDisplay: '3.147,3 m',
    climate: 'Gió lạnh vùng cao · Nhiều tầng mây',
    summary:
      'Đỉnh núi cao nhất Việt Nam và được mệnh danh là Nóc nhà Đông Dương. Biểu tượng của hành trình chinh phục đầy dũng cảm qua rừng già hoặc cáp treo.',
    cx: 650,
    cy: 56,
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'fansipan',
    index: '01',
    kicker: 'Nóc nhà Đông Dương',
    title: 'Đỉnh Fansipan',
    subtitle: 'Biểu tượng của sự chinh phục đầy dũng cảm',
    elevationLabel: '3.147,3 m',
    description:
      'Là đỉnh núi cao nhất Việt Nam thuộc dãy Hoàng Liên Sơn, Fansipan mở ra khung cảnh tầng mây cuồn cuộn đón ánh bình minh. Hành trình lên đỉnh trở thành dấu ấn đáng nhớ đối với mọi du khách yêu thiên nhiên vùng cao.',
    highlights: [
      'Độ cao được ghi nhận trong tư liệu: 3.147,3 m so với mực nước biển.',
      'Hai lựa chọn chinh phục: trekking xuyên rừng nguyên sinh hoặc đi tuyến cáp treo.',
      'Không gian bao la giữa biển mây, vách đá hoa cương và rừng tùng cổ thụ.',
    ],
    source: 'sunworld.vn',
    photo: {
      id: 'fansipan-photo',
      src: '/src/assets/images/fansipan_peak_1798593453067.jpg',
      alt: 'Đỉnh núi Fansipan vươn cao trên biển mây trắng vào lúc bình minh',
      figure: 'Hình 02',
      caption: 'Đỉnh Fansipan (3.147,3 m) vươn mình trên biển mây rực sáng buổi sớm.',
      source: 'sunworld.vn',
      location: 'Dãy Hoàng Liên Sơn · Lào Cai',
    },
  },
  {
    id: 'o-quy-ho',
    index: '02',
    kicker: 'Tứ đại đỉnh đèo Tây Bắc',
    title: 'Đèo Ô Quy Hồ',
    subtitle: 'Cung đường mây và băng giá giữa mùa đông',
    elevationLabel: 'Tây Bắc',
    description:
      'Nằm trong nhóm “Tứ đại đỉnh đèo” trứ danh của vùng Tây Bắc, đèo Ô Quy Hồ uốn lượn men theo những sườn núi dựng đứng. Mỗi khi đông về, nơi đây khoác lên vẻ đẹp trầm mặc đầy mê hoặc.',
    highlights: [
      'Mùa đông nổi bật với biển mây bồng bềnh và cung đường đèo ẩn hiện trong sương mù.',
      'Khi có đợt rét đậm, sườn núi và thảm cỏ có thể phủ lớp băng giá kỳ thú.',
      'Điểm ngắm toàn cảnh sự hùng vĩ của dãy Hoàng Liên Sơn.',
    ],
    source: 'bdatrip.com',
    photo: {
      id: 'oquyho-photo',
      src: '/src/assets/images/o_quy_ho_pass_1798593453565.jpg',
      alt: 'Đường đèo Ô Quy Hồ uốn lượn bên vách núi trong sương mù và băng giá nhẹ',
      figure: 'Hình 03',
      caption: 'Cung đường đèo Ô Quy Hồ uốn lượn giữa sương mù dày đặc và sắc lạnh mùa đông.',
      source: 'bdatrip.com',
      location: 'Đèo Ô Quy Hồ · Sa Pa',
    },
  },
  {
    id: 'terraced-fields',
    index: '03',
    kicker: 'Bức tranh vàng trên đồi cao',
    title: 'Ruộng bậc thang Sa Pa',
    subtitle: 'Vẻ đẹp lao động gắn bó với núi rừng',
    elevationLabel: 'Mùa lúa chín',
    description:
      'Ruộng bậc thang là một trong những cảnh quan thiên nhiên nổi bật nhất của Sa Pa. Từng lớp ruộng xếp tầng nối tiếp nhau ôm trọn lấy sườn đồi, biến thung lũng thành một tác phẩm nghệ thuật khổng lồ khi lúa vào vụ chín.',
    highlights: [
      'Những thửa ruộng uốn lượn mềm mại bao quanh các triền đồi cao.',
      'Tạo nên bức tranh thiên nhiên hùng vĩ, rực rỡ nhất vào mùa lúa chín vàng.',
      'Thể hiện vẻ đẹp lao động bền bỉ và sự gắn bó của con người với núi rừng.',
    ],
    source: 'vietnamairlines.com',
    photo: {
      id: 'terraces-photo',
      src: '/src/assets/images/terraced_rice_fields_1798593455665.jpg',
      alt: 'Những thửa ruộng bậc thang Sa Pa chín vàng óng ả dưới ánh nắng chiều',
      figure: 'Hình 04',
      caption: 'Sắc vàng mùa lúa chín trải dài theo từng đường cong ruộng bậc thang trên sườn đồi Sa Pa.',
      source: 'vietnamairlines.com',
      location: 'Sườn đồi Sa Pa · Tây Bắc',
    },
  },
];

export const CUISINE_PHOTO: GalleryPhoto = {
  id: 'cuisine-photo',
  src: '/src/assets/images/sapa_mountain_cuisine_1798593456010.jpg',
  alt: 'Mâm ẩm thực núi rừng Sa Pa với cơm lam ống nứa, thịt xiên nướng và cá tầm nướng',
  figure: 'Hình 05',
  caption:
    'Hương vị ấm nóng của cơm lam, thịt xiên nướng thảo mộc và cá tầm nướng trên bàn gỗ giữa khí trời se lạnh vùng cao.',
  location: 'Ẩm thực bản địa · Sa Pa',
};

export const CUISINE_DISHES: CuisineDish[] = [
  {
    id: 'com-lam',
    index: '01',
    name: 'Cơm lam',
    category: 'Món nền nếp nương',
    shortDesc: 'Gạo nếp thơm nấu trong ống nứa tươi trên lửa than, dậy mùi tre rừng.',
    tastingNote:
      'Hạt nếp dẻo ngọt, lớp màng nứa mỏng bao quanh tạo hương thơm mộc mạc khó quên khi vừa tách ống còn bốc khói.',
    servingTip: 'Thưởng thức nóng cùng muối vừng hoặc ăn kèm các món thịt nướng trên than.',
    pairing: 'Thích hợp dùng giữa tiết trời sương mù buổi tối tại thị trấn.',
  },
  {
    id: 'thit-nuong',
    index: '02',
    name: 'Thịt nướng',
    category: 'Món nướng than hồng',
    shortDesc: 'Thịt xiên tẩm ướp gia vị núi rừng, nướng cháy cạnh tỏa hương ấm nồng.',
    tastingNote:
      'Bên ngoài se vàng đậm vị thảo mộc vùng cao, bên trong mềm ngọt, gắn liền với không khí nhộn nhịp của phố đêm Sa Pa.',
    servingTip: 'Nướng trực tiếp trên than hoa và dùng ngay khi thịt còn nóng giòn.',
    pairing: 'Kết hợp cùng rau rừng tươi và chút nước chấm cay ấm.',
  },
  {
    id: 'lon-vit-nuong',
    index: '03',
    name: 'Lợn bản & vịt nướng',
    category: 'Đặc sản vùng cao',
    shortDesc: 'Đặc sản chăn thả tự nhiên với thớ thịt săn chắc, da vàng giòn thơm.',
    tastingNote:
      'Khác biệt nhờ nguồn nguyên liệu bản địa và cách tẩm ướp dân dã, mang đến vị béo thanh vừa vặn không ngấy.',
    servingTip: 'Chặt miếng vừa ăn, chấm muối chẩm chéo hoặc muối tiêu chanh.',
    pairing: 'Phù hợp cho bữa ăn quây quần cùng gia đình và bạn bè.',
  },
  {
    id: 'thang-co',
    index: '04',
    name: 'Thắng cố',
    category: 'Món ăn truyền thống',
    shortDesc: 'Hương vị đặc trưng lâu đời của đồng bào vùng cao Tây Bắc.',
    tastingNote:
      'Nước dùng ninh kỹ cùng thảo quả, quế, hồi và nhiều loại gia vị núi rừng tạo nên chiều sâu hương vị rất riêng biệt.',
    servingTip: 'Ăn nóng trong chảo truyền thống kèm rau cải mèo tươi.',
    pairing: 'Trải nghiệm văn hóa ẩm thực gắn liền với các phiên chợ vùng cao.',
  },
  {
    id: 'ca-tam-nuong',
    index: '05',
    name: 'Cá tầm nướng',
    category: 'Cá nước lạnh Hoàng Liên',
    shortDesc: 'Cá tầm tươi nuôi trong dòng suối lạnh, thịt trắng chắc và ngọt dịu.',
    tastingNote:
      'Lớp da nướng vàng giòn ôm lấy phần thịt dai ngọt tự nhiên, hoàn toàn không tanh nhờ nguồn nước sạch vùng núi cao.',
    servingTip: 'Rắc thêm chanh tươi, ớt cắt lát và cuốn kèm rau thơm bản địa.',
    pairing: 'Lựa chọn tinh tế cho bữa tối ấm cúng dưới chân núi Hoàng Liên Sơn.',
  },
];

export const BROCADE_PHOTO: GalleryPhoto = {
  id: 'brocade-photo',
  src: '/src/assets/images/hmong_brocade_textile_1798593454664.jpg',
  alt: 'Cận cảnh tấm vải thổ cẩm Sa Pa thêu tay với hoa văn chàm và vàng đất cùng bàn tay nghệ nhân',
  figure: 'Hình 06',
  caption:
    'Từng đường kim mũi chỉ trên nền vải chàm dệt thủ công lưu giữ bản sắc và tín ngưỡng của đồng bào vùng cao.',
  source: 'goldencyclingtours.com',
  location: 'Nghề dệt thổ cẩm · Sa Pa',
};

export const BROCADE_POINTS = [
  {
    title: 'May dệt thủ công tỉ mỉ',
    detail:
      'Mỗi tấm thổ cẩm đều là kết tinh của đôi bàn tay khéo léo, sự kiên nhẫn và kỹ nghệ dệt nhuộm truyền thống qua nhiều thế hệ.',
  },
  {
    title: 'Màu sắc và hoa văn phong phú',
    detail:
      'Những họa tiết hình học đối xứng trên nền chàm, đỏ sẫm và vàng đất phản chiếu thiên nhiên, nương rẫy và đời sống vùng cao.',
  },
  {
    title: 'Lưu giữ văn hóa và tín ngưỡng',
    detail:
      'Thổ cẩm không đơn thuần là trang phục mà còn ghi dấu những nét văn hóa đẹp, niềm tin và bản sắc riêng của đồng bào địa phương.',
  },
  {
    title: 'Truyền tải giá trị địa phương',
    detail:
      'Nghề dệt vải góp phần duy trì sinh kế bền vững và đưa câu chuyện văn hóa Sa Pa đến gần hơn với du khách trong và ngoài nước.',
  },
];

export const SEASONAL_FLOWERS: SeasonalFlower[] = [
  {
    id: 'do-quyen',
    season: 'summer',
    seasonLabel: 'Mùa hè',
    months: 'Tháng 4 – Tháng 6',
    name: 'Hoa đỗ quyên',
    location: 'Đỉnh Hoàng Liên Sơn',
    colorHex: '#9E3C46',
    accentHex: '#D67D84',
    description:
      'Những cây hoa đỗ quyên cổ thụ vươn mình trên sườn đá cao, bung nở rực rỡ giữa rừng mây trên đỉnh Hoàng Liên.',
    detailNote:
      'Tạo nên điểm nhấn sống động trên nền xanh thẫm của núi rừng đại ngàn khi nắng hè vừa chạm tới vùng cao.',
  },
  {
    id: 'to-day',
    season: 'spring',
    seasonLabel: 'Mùa xuân',
    months: 'Tháng 1 – Tháng 3',
    name: 'Hoa Tớ Dày',
    alternateName: 'Đào rừng',
    location: 'Sườn núi & bản làng',
    colorHex: '#B85A6D',
    accentHex: '#E5A9B5',
    description:
      'Mang sắc hồng mật ngọt ngào và dịu nhẹ, hoa Tớ Dày nở rộ như lời báo hiệu mùa xuân ấm áp đang về trên khắp Sa Pa.',
    detailNote:
      'Sắc hồng tự nhiên xen lẫn mái nhà gỗ và làn sương mỏng tạo nên bức tranh đầu năm đầy thi vị.',
  },
  {
    id: 'tam-giac-mach',
    season: 'autumn',
    seasonLabel: 'Mùa thu',
    months: 'Tháng 9 – Tháng 11',
    name: 'Hoa tam giác mạch',
    location: 'Triền đồi & thung lũng',
    colorHex: '#9B6378',
    accentHex: '#D8B4C2',
    description:
      'Vào mùa thu, những cánh đồng hoa tam giác mạch phủ lên sườn đồi sắc hồng mộc dịu dàng, thơ mộng.',
    detailNote:
      'Khung cảnh mềm mại chuyển màu theo từng buổi sáng – chiều khi ánh nắng mùa thu lướt qua đồi cao.',
  },
  {
    id: 'cai-vang',
    season: 'winter',
    seasonLabel: 'Mùa đông',
    months: 'Tháng 11 – Tháng 1',
    name: 'Hoa cải vàng',
    location: 'Thung lũng & sườn đồi',
    colorHex: '#A67A1F',
    accentHex: '#E2BE63',
    description:
      'Giữa cái lạnh đặc trưng của mùa đông Sa Pa, những thảm hoa cải vàng bừng sáng, tạo nên khung cảnh vàng rực giữa núi rừng.',
    detailNote:
      'Sắc vàng ấm áp làm dịu đi tiết trời giá buốt và trở thành điểm dừng chân quen thuộc của du khách cuối năm.',
  },
];

export const SUMMARY_PILLARS: SummaryPillar[] = [
  {
    id: 'nature',
    index: '01',
    title: 'Thiên nhiên hùng vĩ',
    description: 'Núi rừng Hoàng Liên Sơn, biển mây trời rộng mở và những thửa ruộng bậc thang uốn lượn.',
    anchorHref: '#dia-danh',
  },
  {
    id: 'climate',
    index: '02',
    title: 'Khí hậu đặc biệt',
    description: 'Tiết trời mát mẻ quanh năm, sương mù bao phủ thơ mộng và mùa đông lạnh có thể xuất hiện băng giá.',
    anchorHref: '#tong-quan',
  },
  {
    id: 'culture',
    index: '03',
    title: 'Văn hóa bản địa',
    description: 'Nghề dệt thổ cẩm thủ công giàu hoa văn, lưu giữ bản sắc và tín ngưỡng của đồng bào vùng cao.',
    anchorHref: '#van-hoa',
  },
  {
    id: 'cuisine',
    index: '04',
    title: 'Ẩm thực phong phú',
    description: 'Những món ăn đặc sản mang đậm hương vị núi rừng như cơm lam, thịt nướng, lợn bản, cá tầm.',
    anchorHref: '#am-thuc',
  },
];

export const ITINERARY_CHECKLIST: ItineraryTask[] = [
  {
    id: 'walk-muong-hoa',
    chapter: 'Tổng quan',
    title: 'Dạo bước phố sương và thung lũng Mường Hoa',
    note: 'Cảm nhận khí hậu mát mẻ ở độ cao 1.500 – 1.800 m.',
  },
  {
    id: 'reach-fansipan',
    chapter: 'Địa danh',
    title: 'Chinh phục đỉnh Fansipan (3.147,3 m)',
    note: 'Trekking xuyên rừng hoặc trải nghiệm tuyến cáp treo.',
  },
  {
    id: 'drive-oquyho',
    chapter: 'Địa danh',
    title: 'Ngắm biển mây tại đèo Ô Quy Hồ',
    note: 'Đẹp đặc biệt vào mùa đông khi có sương mù hoặc băng giá.',
  },
  {
    id: 'see-terraces',
    chapter: 'Địa danh',
    title: 'Check-in ruộng bậc thang mùa lúa chín',
    note: 'Chiêm ngưỡng bức tranh vàng trên các sườn đồi Sa Pa.',
  },
  {
    id: 'taste-cuisine',
    chapter: 'Ẩm thực',
    title: 'Thưởng thức cơm lam, cá tầm nướng & thịt xiên',
    note: 'Trải nghiệm trọn vẹn hương vị ấm nóng của núi rừng.',
  },
  {
    id: 'discover-brocade',
    chapter: 'Văn hóa',
    title: 'Tìm hiểu nghề dệt thổ cẩm thủ công',
    note: 'Khám phá hoa văn, màu sắc và ý nghĩa văn hóa bản địa.',
  },
  {
    id: 'chase-flowers',
    chapter: 'Mùa hoa',
    title: 'Ngắm sắc hoa đặc trưng theo mùa',
    note: 'Đỗ quyên, Tớ Dày (đào rừng), tam giác mạch hoặc cải vàng.',
  },
];

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [
  HERO_PHOTO,
  ...LANDMARKS.map((item) => item.photo),
  CUISINE_PHOTO,
  BROCADE_PHOTO,
];
