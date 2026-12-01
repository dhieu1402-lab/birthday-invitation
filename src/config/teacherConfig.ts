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
    cardSubtitle: "Kính mời Quý Thầy/Cô tham dự Lễ Kỷ Niệm 18 Năm CLB",
    personalizedPrefix: "Trân trọng kính mời:",
    hintText: "Kính mời Quý Thầy/Cô nhấn mở thiệp để xem toàn bộ nội dung lời mời",
  },

  event: {
    ...eventConfig.event,
    title: "LỄ KỶ NIỆM 18 NĂM THÀNH LẬP CLB KỸ SƯ KINH TẾ",
    editionLine1: "LỄ KỶ NIỆM",
    editionLine2: "18 NĂM THÀNH LẬP CLB",
    dateSubtitle: "Kính mong Quý Thầy/Cô sắp xếp thời gian quý báu tới tham dự",
    arrivalReminder: "Đón tiếp Quý Thầy/Cô & đại biểu từ 17:30",
    venueSubtitle: "Không gian trang trọng, ấm cúng cùng các thế hệ sinh viên",
    sectionSubtitle: "Thông tin chi tiết để Quý Thầy/Cô thuận tiện sắp xếp thời gian tham dự buổi lễ",
    timelineSubtitle: "Các nội dung chính trong buổi Lễ Kỷ niệm 18 năm thành lập CLB",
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
    body: "Nhân dịp kỷ niệm 18 năm thành lập, CLB Kỹ sư Kinh tế (CEM - EEC) trân trọng kính mời Quý Thầy/Cô tới tham dự buổi Lễ Kỷ Niệm của CLB. Đây là dịp để các thế hệ sinh viên chúng em được bày tỏ lòng tri ân sâu sắc tới Quý Thầy/Cô đã luôn tận tâm dìu dắt, đồng hành và tạo điều kiện cho CLB phát triển trong suốt chặng đường vừa qua.",
    subText: "Sự hiện diện của Quý Thầy/Cô là niềm vinh dự to lớn và là nguồn động viên tinh thần quý báu đối với tập thể Ban Chủ Nhiệm cùng toàn thể thành viên CLB Kỹ sư Kinh tế.",
    signatureTitle: "Thay mặt Ban Tổ Chức",
    signatureName: "Ban Chủ Nhiệm CEM - EEC",
  },

  countdown: {
    activeMessage:
      "Nhiệt liệt chào mừng Quý Thầy/Cô đến tham dự Lễ Kỷ niệm 18 năm thành lập {shortName}. Kính chúc Quý Thầy/Cô có những khoảnh khắc thật ấm áp và đáng nhớ!",
    bannerNote:
      "Đón tiếp Quý Thầy/Cô từ 17:30 • Sự hiện diện của Quý Thầy/Cô là niềm vinh hạnh của CLB",
  },

  memoriesSection: {
    subtitle:
      "Những dấu ấn trưởng thành và tình cảm gắn bó của các thế hệ sinh viên {shortName} dưới mái trường ĐH Xây dựng Hà Nội",
  },

  rsvp: {
    ...eventConfig.rsvp,
    contactPerson: "Đỗ Thanh Phương",
    contactRole: "Trưởng ban Đối Ngoại",
    guestGroup: "Quý Thầy/Cô",
    attendancePrefix: "[Thầy/Cô] ",
    title: "Xác nhận tham dự",
    description:
      "Để Ban Tổ Chức chu đáo trong công tác đón tiếp và sắp xếp vị trí danh dự, kính mong Quý Thầy/Cô xác nhận thông tin tham dự bên dưới.",
    nameLabel: "Họ và tên Quý Thầy/Cô",
    namePlaceholder: "VD: TS. Nguyễn Văn An - Bộ môn / Khoa KT&QLXD",
    nameRequiredError: "Kính mong Quý Thầy/Cô nhập họ tên để Ban Tổ Chức tiện đón tiếp.",
    phoneLabel: "Số điện thoại liên hệ",
    phonePlaceholder: "Nhập SĐT hoặc Zalo để BTC tiện liên hệ đón tiếp",
    attendanceLabels: {
      yes: "Trân trọng tham dự",
      no: "Xin phép vắng mặt",
      maybe: "Sẽ phản hồi sau",
    },
    guestCountLabel: "Số lượng tham dự",
    guestUnitLabel: "đại biểu",
    notePlaceholder: "Lời nhắn, lời chúc hoặc ghi chú đón tiếp gửi CLB (không bắt buộc)",
    submitButtonText: "Gửi xác nhận tham dự",
    thankYouPrefix: "Trân trọng cảm ơn",
    successMessages: {
      yes: "CLB đã ghi nhận thông tin tham dự ({count} {unit}). Tập thể {shortName} rất hân hạnh được đón tiếp Quý Thầy/Cô tại buổi lễ!",
      maybe: "CLB đã ghi nhận phản hồi của Quý Thầy/Cô ({label} • {count} {unit}). Rất mong sẽ được đón tiếp Quý Thầy/Cô tại buổi lễ!",
      no: "Chúng em rất tiếc khi Quý Thầy/Cô chưa thể sắp xếp tham dự lần này. Xin chân thành cảm ơn tình cảm và sự quan tâm của Quý Thầy/Cô dành cho {shortName}!",
    },
  },

  thanks: {
    headline: "TRÂN TRỌNG TRI ÂN",
    title: "XIN CHÂN THÀNH CẢM ƠN QUÝ THẦY/CÔ ĐÃ LUÔN ĐỒNG HÀNH VÀ DÌU DẮT CHÚNG EM!",
    message:
      "Tập thể CLB Kỹ sư Kinh tế (CEM - EEC) xin gửi lời tri ân sâu sắc tới Quý Thầy/Cô vì sự quan tâm, tin tưởng và những định hướng quý báu dành cho các thế hệ sinh viên của CLB.",
    subMessage:
      "Kính chúc Quý Thầy/Cô luôn dồi dào sức khỏe, hạnh phúc và tiếp tục gặt hái nhiều thành công trên sự nghiệp trồng người!",
    receptionTitle: "Đầu mối liên hệ & đón tiếp Quý Thầy/Cô",
    copyrightYear: 2026,
  },
};
