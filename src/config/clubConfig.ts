import { eventConfig, type EventConfig } from './eventConfig';

/**
 * Cấu hình riêng cho thiệp mời các CLB bạn / đơn vị đối tác (/clb.html).
 * Kế thừa toàn bộ dữ liệu sự kiện, ảnh kỷ niệm, địa điểm, webhook từ eventConfig
 * để đồng bộ một nguồn duy nhất khi thay đổi thời gian/địa điểm.
 */
export const clubEventConfig: EventConfig = {
  ...eventConfig,

  features: {
    showGiftSection: false,
  },

  envelope: {
    badge: "THIỆP MỜI GIAO LƯU CLB",
    cardHeadline: "Trân Trọng Kính Mời!",
    cardSubtitle: "Kính mời {guest} tham dự Sinh nhật Kỷ niệm 18 năm CLB",
    personalizedPrefix: "Trân trọng kính mời:",
    hintText: "Nhấn mở thiệp để bật âm thanh và xem toàn bộ lời mời dành cho {pronoun}",
  },

  event: {
    ...eventConfig.event,
    title: "LỄ KỶ NIỆM SINH NHẬT CLB KỸ SƯ KINH TẾ",
    editionLine1: "SINH NHẬT",
    editionLine2: "KỶ NIỆM 18 NĂM",
    dateSubtitle: "Rất mong {pronoun} sắp xếp thời gian tới giao lưu và chung vui",
    arrivalReminder: "Đón tiếp đại diện các CLB và khách mời từ 17:40",
    venueSubtitle: "141K Trương Định, phường Tương Mai, Hà Nội",
    sectionSubtitle: "Thông tin chi tiết để {pronoun} thuận tiện sắp xếp lịch trình tham dự cùng CLB",
    timelineSubtitle: "Các khung giờ chính trong Lễ Kỷ niệm Sinh nhật 18 năm CLB Kỹ sư Kinh tế",
    timeline: [
      {
        time: "17:40 – 18:00",
        title: "Đón khách",
        description:
          "Ban Tổ Chức đón tiếp Quý Thầy/Cô, đại diện các CLB bạn, cựu thành viên và ổn định chỗ ngồi trước giờ khai mạc (18:00).",
      },
      {
        time: "18:00 – 18:45",
        title: "Khai mạc và kiện toàn ban chủ nhiệm F18",
        description:
          "Văn nghệ mở màn, tuyên bố lý do, phát biểu khai mạc chương trình và lễ kiện toàn Ban Chủ Nhiệm F18, trao quyết định.",
      },
      {
        time: "18:45 – 19:50",
        title: "Giao lưu và chúc mừng sinh nhật",
        description:
          "Phát biểu của Thầy/Cô, BCN F17 – F18, giao lưu văn nghệ, trình chiếu video hoạt động, tặng quà, cắt bánh sinh nhật và chụp ảnh lưu niệm.",
      },
      {
        time: "19:50 – 20:00",
        title: "Bế mạc",
        description:
          "Mini game giao lưu, bế mạc chương trình và tiễn khách lúc 20:00.",
      },
    ],
  },

  invitation: {
    badge: "THIỆP MỜI CÁC CLB BẠN",
    headline: "TRÂN TRỌNG KÍNH MỜI",
    personalizedLabel: "Kính gửi:",
    body: "Nhân dịp kỷ niệm 18 năm thành lập, CLB Kỹ sư Kinh tế (CEM - EEC) trân trọng kính mời {guest} tới tham dự Lễ Kỷ niệm Sinh nhật của CLB. Đây là dịp ý nghĩa để các CLB cùng gặp gỡ, giao lưu, thắt chặt tình đoàn kết và tiếp tục đồng hành trong những hoạt động sinh viên sắp tới.",
    subText: "Sự hiện diện của {pronoun} là niềm vinh hạnh lớn và là nguồn cổ vũ tinh thần quý báu đối với tập thể Ban Chủ Nhiệm cùng toàn thể thành viên CEM - EEC.",
    signatureTitle: "Thay mặt Ban Tổ Chức",
    signatureName: "Ban Chủ Nhiệm CEM - EEC",
  },

  countdown: {
    activeMessage:
      "Nhiệt liệt chào mừng {guest} đến giao lưu và chung vui tại Sinh nhật 18 năm CLB {shortName}!",
    bannerNote:
      "Đón tiếp đại diện các CLB từ 17:40 • Sự hiện diện của {pronoun} là niềm vinh hạnh của chúng mình",
  },

  memoriesSection: {
    subtitle:
      "Những dấu ấn thanh xuân, hoạt động giao lưu và tình cảm gắn bó qua các thế hệ thành viên {shortName}",
  },

  rsvp: {
    ...eventConfig.rsvp,
    contactTitle: "Phụ trách đón tiếp",
    contactPerson: "Đỗ Thanh Phương",
    contactRole: "Trưởng ban Đối Ngoại",
    guestGroup: "CLB bạn / Đối tác",
    attendancePrefix: "[CLB] ",
    title: "Xác nhận tham dự",
    description:
      "Vì không gian hội trường có giới hạn, mỗi CLB vui lòng cử tối đa 3 đại diện tham dự và xác nhận thông tin bên dưới để BTC chu đáo đón tiếp.",
    nameLabel: "Tên CLB & Họ tên đại diện",
    namePlaceholder: "VD: CLB Truyền thông - Nguyễn Văn An (Chủ nhiệm)",
    nameRequiredError: "Vui lòng nhập tên CLB và họ tên đại diện để BTC tiện đón tiếp.",
    phoneLabel: "Số điện thoại liên hệ",
    phonePlaceholder: "Nhập SĐT hoặc Zalo đại diện để BTC liên hệ đón tiếp",
    attendanceLabels: {
      yes: "Sẽ tham dự",
      no: "Không tham dự",
      maybe: "Phản hồi sau",
    },
    guestCountLabel: "Số đại diện tham dự",
    guestUnitLabel: "người",
    maxGuestCount: 3,
    notePlaceholder: "Tên các thành viên tham dự (nếu có) hoặc lời chúc gửi CEM - EEC",
    submitButtonText: "Gửi xác nhận tham dự",
    thankYouPrefix: "Trân trọng cảm ơn",
    successMessages: {
      yes: "CLB đã ghi nhận {count} {unit} đại diện tham dự. Tập thể {shortName} rất hân hạnh được đón tiếp {pronoun} tại buổi lễ!",
      maybe: "CLB đã ghi nhận phản hồi của {pronoun} ({label} • {count} {unit}). Rất mong sẽ được đón tiếp {pronoun} tại buổi lễ!",
      no: "Rất tiếc vì {pronoun} chưa thể sắp xếp tham dự lần này. Xin chân thành cảm ơn tình cảm của {pronoun} dành cho {shortName}!",
    },
  },

  thanks: {
    headline: "TRÂN TRỌNG CẢM ƠN",
    title: "XIN CẢM ƠN {guestUpper} ĐÃ LUÔN ĐỒNG HÀNH VÀ KẾT NỐI CÙNG CHÚNG MÌNH!",
    message:
      "Tập thể CLB Kỹ sư Kinh tế (CEM - EEC) xin gửi lời cảm ơn chân thành tới {pronoun} vì sự quan tâm, gắn bó và những kỷ niệm đẹp giữa các CLB trong thời gian qua.",
    subMessage:
      "Chúc {pronoun} ngày càng phát triển vững mạnh, gặt hái thật nhiều thành công và tiếp tục đồng hành cùng {shortName} trên những chặng đường mới!",
    receptionTitle: "Phụ trách đón tiếp",
    copyrightYear: 2026,
  },
};
