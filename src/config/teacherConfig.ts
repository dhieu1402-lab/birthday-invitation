import { eventConfig, type EventConfig } from './eventConfig';

/**
 * Cấu hình riêng cho thiệp mời Quý Thầy/Cô (/thay-co.html).
 * Kế thừa toàn bộ dữ liệu sự kiện, ảnh kỷ niệm, địa điểm, webhook từ eventConfig
 * để đồng bộ một nguồn duy nhất khi thay đổi thời gian/địa điểm.
 */
export const teacherEventConfig: EventConfig = {
  ...eventConfig,

  features: {
    showGiftSection: false,
  },

  envelope: {
    badge: "THIỆP MỜI TRÂN TRỌNG",
    cardHeadline: "Trân Trọng Kính Mời",
    cardSubtitle: "Kính mời {guest} tham dự Sinh nhật Kỷ niệm 18 năm CLB",
    personalizedPrefix: "Trân trọng kính mời:",
    hintText: "Kính mời {pronoun} nhấn mở thiệp để xem toàn bộ nội dung lời mời",
  },

  event: {
    ...eventConfig.event,
    title: "LỄ KỶ NIỆM SINH NHẬT CLB KỸ SƯ KINH TẾ",
    editionLine1: "SINH NHẬT",
    editionLine2: "KỶ NIỆM 18 NĂM",
    dateSubtitle: "Kính mong {pronoun} sắp xếp thời gian quý báu tới tham dự",
    arrivalReminder: "Đón tiếp Quý Thầy/Cô & đại biểu từ 17:30",
    venueSubtitle: "Không gian trang trọng, ấm cúng cùng các thế hệ sinh viên",
    sectionSubtitle: "Thông tin chi tiết để {pronoun} thuận tiện sắp xếp thời gian tham dự buổi lễ",
    timelineSubtitle: "Các nội dung chính trong buổi Lễ Kỷ niệm Sinh nhật 18 năm CLB",
    timeline: [
      {
        time: "17:30 – 18:00",
        title: "Đón tiếp Quý Thầy/Cô & Đại biểu",
        description:
          "Ban Tổ Chức trân trọng đón tiếp Quý Thầy/Cô, đại diện Khoa, các thế hệ cựu thành viên và chụp ảnh lưu niệm trước giờ khai mạc.",
      },
      {
        time: "18:00 – 18:30",
        title: "Khai mạc & Đại diện Khoa phát biểu",
        description:
          "Nhìn lại chặng đường 18 năm hình thành và trưởng thành, lắng nghe những chia sẻ, định hướng và lời chúc mừng từ Quý Thầy/Cô Khoa Kinh tế & Quản lý Xây dựng.",
      },
      {
        time: "18:30 – 19:15",
        title: "Nghi thức Kỷ niệm 18 năm & Tri ân",
        description:
          "Thực hiện nghi thức cắt bánh mừng sinh nhật lần thứ 18 của CLB, bày tỏ lòng tri ân sâu sắc tới Quý Thầy/Cô và các thế hệ đi trước đã luôn đồng hành.",
      },
      {
        time: "19:15 – 21:30",
        title: "Giao lưu văn nghệ & Tiệc thân mật",
        description:
          "Thưởng thức các tiết mục văn nghệ do sinh viên CLB biểu diễn và cùng dùng bữa tiệc ấm cúng, gắn kết thầy trò và các thế hệ thành viên CEM - EEC.",
      },
    ],
  },

  invitation: {
    badge: "THIỆP MỜI QUÝ THẦY/CÔ",
    headline: "TRÂN TRỌNG KÍNH MỜI",
    personalizedLabel: "Kính gửi:",
    body: "Nhân dịp sinh nhật kỷ niệm 18 năm thành lập, CLB Kỹ sư Kinh tế (CEM - EEC) trân trọng kính mời {guest} tới tham dự buổi Lễ Kỷ Niệm của CLB. Đây là dịp để các thế hệ sinh viên chúng em được bày tỏ lòng tri ân sâu sắc tới {pronoun} đã luôn tận tâm dìu dắt, đồng hành và tạo điều kiện cho CLB phát triển trong suốt chặng đường vừa qua.",
    subText: "Sự hiện diện của {pronoun} là niềm vinh dự to lớn và là nguồn động viên tinh thần quý báu đối với tập thể Ban Chủ Nhiệm cùng toàn thể thành viên CLB Kỹ sư Kinh tế.",
    signatureTitle: "Thay mặt Ban Tổ Chức",
    signatureName: "Ban Chủ Nhiệm CEM - EEC",
  },

  countdown: {
    activeMessage:
      "Nhiệt liệt chào mừng {guest} đến tham dự Lễ Kỷ niệm Sinh nhật 18 năm CLB {shortName}. Kính chúc {pronoun} có những khoảnh khắc thật ấm áp và đáng nhớ!",
    bannerNote:
      "Đón tiếp Quý Thầy/Cô từ 17:30 • Sự hiện diện của {pronoun} là niềm vinh hạnh của CLB",
  },

  memoriesSection: {
    subtitle:
      "Những dấu ấn trưởng thành và tình cảm gắn bó của các thế hệ sinh viên {shortName} dưới mái trường ĐH Xây dựng Hà Nội",
  },

  rsvp: {
    ...eventConfig.rsvp,
    contactTitle: "Phụ trách đón tiếp",
    contactPerson: "Đỗ Thanh Phương",
    contactRole: "Trưởng ban Đối Ngoại",
    guestGroup: "Quý Thầy/Cô",
    attendancePrefix: "[Thầy/Cô] ",
    title: "Xác nhận tham dự",
    description:
      "Để Ban Tổ Chức chu đáo trong công tác đón tiếp và sắp xếp vị trí danh dự, kính mong {pronoun} xác nhận thông tin tham dự bên dưới.",
    nameLabel: "Họ và tên Quý Thầy/Cô",
    namePlaceholder: "VD: TS. Nguyễn Văn An - Bộ môn / Khoa KT&QLXD",
    nameRequiredError: "Kính mong {pronoun} nhập họ tên để Ban Tổ Chức tiện đón tiếp.",
    phoneLabel: "Số điện thoại liên hệ",
    phonePlaceholder: "Nhập SĐT hoặc Zalo để BTC tiện liên hệ đón tiếp",
    attendanceLabels: {
      yes: "Sẽ tham dự",
      no: "Không tham dự",
      maybe: "Phản hồi sau",
    },
    guestCountLabel: "Số lượng tham dự",
    guestUnitLabel: "đại biểu",
    notePlaceholder: "Lời nhắn, lời chúc hoặc ghi chú đón tiếp gửi CLB (không bắt buộc)",
    submitButtonText: "Gửi xác nhận tham dự",
    thankYouPrefix: "Trân trọng cảm ơn",
    successMessages: {
      yes: "CLB đã ghi nhận thông tin tham dự ({count} {unit}). Tập thể {shortName} rất hân hạnh được đón tiếp {pronoun} tại buổi lễ!",
      maybe: "CLB đã ghi nhận phản hồi của {pronoun} ({label} • {count} {unit}). Rất mong sẽ được đón tiếp {pronoun} tại buổi lễ!",
      no: "Chúng em rất tiếc khi {pronoun} chưa thể sắp xếp tham dự lần này. Xin chân thành cảm ơn tình cảm và sự quan tâm của {pronoun} dành cho {shortName}!",
    },
  },

  thanks: {
    headline: "TRÂN TRỌNG TRI ÂN",
    title: "XIN CHÂN THÀNH CẢM ƠN {guestUpper} ĐÃ LUÔN ĐỒNG HÀNH VÀ DÌU DẮT CHÚNG EM!",
    message:
      "Tập thể CLB Kỹ sư Kinh tế (CEM - EEC) xin gửi lời tri ân sâu sắc tới {pronoun} vì sự quan tâm, tin tưởng và những định hướng quý báu dành cho các thế hệ sinh viên của CLB.",
    subMessage:
      "Kính chúc {pronoun} luôn dồi dào sức khỏe, hạnh phúc và tiếp tục gặt hái nhiều thành công trên sự nghiệp trồng người!",
    receptionTitle: "Phụ trách đón tiếp",
    copyrightYear: 2026,
  },
};

/**
 * Câu chữ riêng chỉ áp dụng khi mở link mời cá nhân (/thay-co.html?kinhmoi=...),
 * giữ nguyên hoàn toàn nội dung của link chung khi không có tham số tên.
 */
export const teacherPersonalizedOverrides = {
  invitation: {
    body: "Nhân dịp kỷ niệm 18 năm thành lập, CLB Kỹ sư Kinh tế (CEM - EEC) trân trọng kính mời {pronoun} tới tham dự Lễ Kỷ niệm Sinh nhật của CLB. Đây là dịp để các thế hệ sinh viên chúng em bày tỏ lòng tri ân sâu sắc trước sự quan tâm, dìu dắt và đồng hành quý báu của {pronoun} dành cho CLB trong suốt chặng đường vừa qua.",
    subText: "Sự hiện diện của {pronoun} là niềm vinh dự to lớn và là nguồn động viên tinh thần quý báu đối với tập thể Ban Chủ Nhiệm cùng toàn thể thành viên CLB Kỹ sư Kinh tế.",
  },
  countdown: {
    activeMessage:
      "Nhiệt liệt chào mừng {pronoun} đến tham dự Lễ Kỷ niệm Sinh nhật 18 năm CLB {shortName}. Kính chúc {pronoun} có những khoảnh khắc thật ấm áp và đáng nhớ!",
  },
  thanks: {
    title: "XIN CHÂN THÀNH CẢM ƠN {pronounUpper} ĐÃ LUÔN ĐỒNG HÀNH VÀ DÌU DẮT CHÚNG EM!",
  },
};
