/**
 * =====================================================================
 * FILE CẤU HÌNH DUY NHẤT CHO TOÀN BỘ WEBSITE THIỆP MỜI SINH NHẬT CLB
 * =====================================================================
 * Bạn có thể dễ dàng thay đổi toàn bộ thông tin sự kiện, timeline, màu sắc,
 * hình ảnh, thông tin chuyển khoản ngân hàng tại đây.
 */

export interface MemoryImage {
  id: string;
  url: string;
  title: string;
  caption: string;
  year?: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

export interface BankConfig {
  bankName: string;
  bankCode: string; // Mã chuẩn VietQR (MB, VCB, TCB, VPB, ...)
  accountName: string;
  accountNumber: string;
  defaultAmount?: string;
  transferMessage: string;
  qrImage: string; // Ảnh QR thật hoặc link ảnh
  bankingAppUrl?: string; // Deep link nếu có
}

export interface RsvpConfig {
  googleSheetWebhookUrl: string;
  googleFormDirectUrl?: string;
  contactTitle?: string;
  contactPerson?: string;
  contactRole?: string;
  contactHotline: string;
  contactEmail?: string;
  facebookUrl?: string;
  guestGroup: string;
  attendancePrefix?: string;
  title: string;
  description: string;
  nameLabel: string;
  namePlaceholder: string;
  nameRequiredError: string;
  phoneLabel: string;
  phonePlaceholder: string;
  attendanceLabels: {
    yes: string;
    no: string;
    maybe: string;
  };
  guestCountLabel: string;
  guestUnitLabel: string;
  maxGuestCount?: number;
  notePlaceholder: string;
  submitButtonText: string;
  thankYouPrefix: string;
  successMessages: {
    yes: string;
    maybe: string;
    no: string;
  };
}

export interface EventConfig {
  features: {
    showGiftSection: boolean;
  };
  club: {
    university: string;
    faculty: string;
    name: string;
    shortName: string;
    slogan?: string; // Khẩu hiệu CLB (tùy chọn, hiển thị nhỏ ở dòng riêng)
    logo: string;
    establishedYear: number;
    organizer: string;
  };
  envelope: {
    badge: string;
    cardHeadline: string;
    cardSubtitle: string;
    personalizedPrefix: string;
    hintText: string;
  };
  event: {
    title: string;
    theme: string;
    editionLine1: string; // Dòng 1: VD "SINH NHẬT"
    editionLine2: string; // Dòng 2: VD "KỶ NIỆM 18 NĂM"
    dateDisplay: string;
    dateSubtitle: string;
    startTime: string; // Giờ bắt đầu chính thức để nhắc khách mời
    timeDisplay: string;
    arrivalReminder: string;
    targetDateTime: string; // Định dạng ISO: YYYY-MM-DDTHH:mm:ss+07:00
    venue: string;
    venueSubtitle: string;
    address: string;
    sectionSubtitle: string;
    timelineSubtitle: string;
    googleMapsUrl: string;
    timeline: TimelineItem[];
  };
  invitation: {
    badge: string;
    headline: string;
    personalizedLabel: string;
    body: string;
    subText: string;
    signatureTitle: string;
    signatureName: string;
  };
  countdown: {
    activeMessage: string;
    bannerNote: string;
  };
  memoriesSection: {
    subtitle: string;
  };
  music: {
    audioUrl: string;
    title: string;
    artist: string;
    useWebAudioSynthesizerFallback: boolean;
  };
  memories: MemoryImage[];
  rsvp: RsvpConfig;
  bank: BankConfig;
  thanks: {
    headline: string;
    title: string;
    message: string;
    subMessage: string;
    receptionTitle?: string;
    copyrightYear: number;
  };
  theme: {
    primaryColor: string;
    accentColor: string;
    goldColor: string;
  };
}

export const eventConfig: EventConfig = {
  features: {
    showGiftSection: true,
  },

  club: {
    university: "TRƯỜNG ĐẠI HỌC XÂY DỰNG HÀ NỘI",
    faculty: "KHOA KINH TẾ VÀ QUẢN LÝ XÂY DỰNG",
    name: "CLB KỸ SƯ KINH TẾ",
    shortName: "CEM - EEC",
    slogan: "", // Để "" nếu muốn ẩn hoàn toàn khẩu hiệu
    logo: "./images/logo.png",
    establishedYear: 2008,
    organizer: "Ban Chủ Nhiệm CLB Kỹ Sư Kinh Tế (CEM - EEC)",
  },

  envelope: {
    badge: "THIỆP MỜI TRÂN TRỌNG",
    cardHeadline: "Trân Trọng Kính Mời!",
    cardSubtitle: "Kính mời {guest} tham dự tiệc sinh nhật CLB",
    personalizedPrefix: "Trân trọng kính mời:",
    hintText: "Nhấn mở thiệp để bật âm thanh và xem toàn bộ lời mời",
  },

  event: {
    title: "LỄ KỶ NIỆM SINH NHẬT CLB KỸ SƯ KINH TẾ",
    theme: "Chung một hành trình – Vươn tới tương lai",
    editionLine1: "SINH NHẬT",
    editionLine2: "KỶ NIỆM 18 NĂM",
    dateDisplay: "Thứ Bảy, 12/12/2026",
    dateSubtitle: "Rất mong {pronoun} sắp xếp thời gian tham dự",
    startTime: "18:00",
    timeDisplay: "18:00 – 20:00 (Đón khách từ 17:40)",
    arrivalReminder: "Đón khách và ổn định chỗ ngồi từ 17:40",
    targetDateTime: "2026-12-12T18:00:00+07:00",
    venue: "Nhà Sàn 141",
    venueSubtitle: "141K Trương Định, phường Tương Mai, Hà Nội",
    address: "Nhà Sàn 141 – 141K Trương Định, phường Tương Mai, Hà Nội",
    sectionSubtitle: "Những thông tin quan trọng để {pronoun} sẵn sàng tham dự đêm tiệc trọn vẹn nhất",
    timelineSubtitle: "Các khung giờ chính của buổi lễ kỷ niệm sinh nhật CLB",
    googleMapsUrl: "https://maps.app.goo.gl/Hep9ZxhnCdUA4dZA7",
    // Lịch trình 4 mục chính - tóm tắt từ kịch bản chi tiết BTC
    timeline: [
      {
        time: "17:40 – 18:00",
        title: "Đón khách",
        description: "Đón tiếp khách mời và ổn định chỗ ngồi trước giờ khai mạc (18:00).",
      },
      {
        time: "18:00 – 18:45",
        title: "Khai mạc và kiện toàn ban chủ nhiệm F18",
        description: "Văn nghệ mở màn, phát biểu khai mạc chương trình và lễ kiện toàn Ban Chủ Nhiệm F18, trao quyết định.",
      },
      {
        time: "18:45 – 19:50",
        title: "Giao lưu và chúc mừng sinh nhật",
        description: "Phát biểu của Thầy/Cô, BCN F17 – F18, văn nghệ, trình chiếu video quá trình hoạt động, tặng quà, cắt bánh sinh nhật và chụp ảnh lưu niệm.",
      },
      {
        time: "19:50 – 20:00",
        title: "Bế mạc",
        description: "Mini game giao lưu, bế mạc chương trình và tiễn khách lúc 20:00.",
      },
    ],
  },

  invitation: {
    badge: "THIỆP MỜI THAM DỰ",
    headline: "TRÂN TRỌNG KÍNH MỜI",
    personalizedLabel: "Kính gửi:",
    body: "EEC trân trọng kính mời {guest} đến tham dự buổi tiệc sinh nhật của CLB Kỹ sư Kinh tế (CEM - EEC). Hãy cùng nhau nhìn lại hành trình đã qua, gặp gỡ những mối nhân duyên tuyệt vời và tạo nên những kỷ niệm thật đáng nhớ!",
    subText: "Sự hiện diện của {pronoun} là niềm vinh hạnh to lớn và là món quà ý nghĩa nhất đối với đại gia đình CEM - EEC.",
    signatureTitle: "Thay mặt Ban Tổ Chức",
    signatureName: "Ban Chủ Nhiệm CEM - EEC",
  },

  countdown: {
    activeMessage: "Chào mừng {guest} đến với ngày hội sinh nhật của {shortName}. Chúc {pronoun} có những phút giây thật trọn vẹn và đáng nhớ!",
    bannerNote: "Đón khách và ổn định chỗ ngồi từ 17:40\nRất mong {pronoun} có mặt đúng giờ",
  },

  memoriesSection: {
    subtitle: "Những dấu mốc thanh xuân, nụ cười rạng rỡ và tình cảm gắn bó qua các thế hệ thành viên {shortName}",
  },

  music: {
    audioUrl: "", // Điền "./music/happy-birthday.mp3" nếu có file MP3 thật trong public/music/
    title: "Giai điệu Chúc mừng Sinh nhật",
    artist: "Nhạc nền CLB",
    useWebAudioSynthesizerFallback: true,
  },

  memories: [
    {
      id: "mem-1",
      url: "./images/memories/492957078_1291510556313067_4530635472757656294_n.jpg",
      title: "Khoảnh khắc đại gia đình",
      caption: "Buổi gặp gỡ ấm áp của các thế hệ thành viên CEM - EEC",
      year: "2024",
    },
    {
      id: "mem-2",
      url: "./images/memories/131621166_2610200479164680_5579077495668750311_n.jpg",
      title: "Đêm tiệc sinh nhật CLB",
      caption: "Nụ cười rạng rỡ bên chiếc bánh sinh nhật và bóng bay rực rỡ",
      year: "Kỷ niệm",
    },
    {
      id: "mem-3",
      url: "./images/memories/483523175_1254800126650777_3905750767790360718_n.jpg",
      title: "Hội ngộ và Kết nối",
      caption: "Cùng nhau chia sẻ kinh nghiệm, truyền lửa đam mê nghề nghiệp",
      year: "Gắn kết",
    },
    {
      id: "mem-4",
      url: "./images/memories/484094130_1254800196650770_4904293993263364271_n.jpg",
      title: "Giao lưu các thế hệ",
      caption: "Những câu chuyện truyền cảm hứng từ các anh chị cựu thành viên",
      year: "Đồng hành",
    },
    {
      id: "mem-5",
      url: "./images/memories/496148218_1311572994306823_6029327761840779555_n.jpg",
      title: "Nhiệt huyết thanh xuân",
      caption: "Sức trẻ và năng lượng sáng tạo trong từng hoạt động chuyên môn",
      year: "Sáng tạo",
    },
    {
      id: "mem-6",
      url: "./images/memories/497789275_1311573050973484_1031158740136861693_n.jpg",
      title: "Hoạt động chuyên môn và Hội thảo",
      caption: "Tinh thần học hỏi, chia sẻ tri thức cùng nhau phát triển",
      year: "Tri thức",
    },
    {
      id: "mem-7",
      url: "./images/memories/597691706_1502891991841588_6056187996501200952_n.jpg",
      title: "Kỷ niệm khó phai",
      caption: "Từng ánh mắt, từng tràng pháo tay đọng lại trong tim mỗi người",
      year: "Tình bạn",
    },
    {
      id: "mem-8",
      url: "./images/memories/599551616_1502891078508346_5638285733786690186_n.jpg",
      title: "Chuyến đi đáng nhớ",
      caption: "Những hành trình dã ngoại, gắn kết thắt chặt tình đoàn kết",
      year: "Hành trình",
    },
  ],

  rsvp: {
    googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbz5XW4Yhn_TqjnQyGX5yp1hnEGiXWbIguqjycQU39j4H1SM3H4sck9gjsaFR_zuF_pN/exec",
    googleFormDirectUrl: "",
    contactTitle: "Phụ trách đón tiếp",
    contactPerson: "Trần Bảo Gia Hân",
    contactHotline: "0334864616",
    contactEmail: "clbkysukinhte@gmail.com",
    facebookUrl: "https://www.facebook.com/cem.eec?locale=vi_VN",
    guestGroup: "Anh/Chị cựu thành viên",
    attendancePrefix: "",
    title: "Xác nhận tham dự",
    description: "Để đón tiếp một cách chu đáo nhất, {pronoun} vui lòng nhắn số lượng người tham dự bên dưới giúp CLB ạ.",
    nameLabel: "Tên của Anh/Chị",
    namePlaceholder: "Nhập họ tên (VD: Nguyễn Văn An)",
    nameRequiredError: "Vui lòng nhập tên của {pronoun}.",
    phoneLabel: "Số điện thoại liên hệ",
    phonePlaceholder: "Nhập SĐT hoặc Zalo để BTC liên hệ đón tiếp",
    attendanceLabels: {
      yes: "Tham dự",
      no: "Không tham dự",
      maybe: "Chưa chắc",
    },
    guestCountLabel: "Số người tham dự",
    guestUnitLabel: "người",
    notePlaceholder: "Lời nhắn hoặc lời chúc gửi CLB (không bắt buộc)",
    submitButtonText: "Gửi xác nhận",
    thankYouPrefix: "Cảm ơn",
    successMessages: {
      yes: "CLB đã ghi nhận {count} người tham dự. Hẹn gặp {pronoun} tại buổi tiệc sinh nhật {shortName}!",
      maybe: "CLB đã ghi nhận phản hồi của {pronoun} ({label} • {count} người). Rất mong sẽ được đón tiếp {pronoun} tại buổi lễ!",
      no: "Rất tiếc vì {pronoun} chưa thể sắp xếp tham dự lần này. Cảm ơn tình cảm dành cho {shortName}!",
    },
  },

  bank: {
    bankName: "MBBank (Ngân hàng TMCP Quân đội)",
    bankCode: "MB",
    accountName: "DO THANH PHUONG",
    accountNumber: "0329169499",
    defaultAmount: "",
    transferMessage: "HO VA TEN - CHUC MUNG SINH NHAT EEC",
    qrImage: "./qr/qr-chuyenkhoan.jpg",
    bankingAppUrl: "",
  },

  thanks: {
    headline: "TRÂN TRỌNG CẢM ƠN",
    title: "CẢM ƠN {guestUpper} ĐÃ LÀ MỘT PHẦN TRONG HÀNH TRÌNH CỦA CHÚNG EM!",
    message: "Cảm ơn {pronoun} đã luôn tin tưởng, đồng hành và là một mảnh ghép quý giá trong hành trình phát triển của CLB Kỹ sư Kinh tế (CEM - EEC).",
    subMessage: "Hy vọng chúng ta sẽ cùng nhau tạo nên thật nhiều kỷ niệm đẹp trong đêm tiệc và tiếp tục viết tiếp những chương mới rực rỡ!",
    copyrightYear: 2026,
  },

  theme: {
    primaryColor: "#88cef4",
    accentColor: "#1f6fac",
    goldColor: "#f5c542",
  },
};
