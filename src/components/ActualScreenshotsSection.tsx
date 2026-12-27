import React, { useState } from 'react';
import { Smartphone, Camera } from 'lucide-react';

interface ScreenshotItem {
  id: string;
  title: string;
  roleTag: string;
  caption: string;
  src: string;
  fileHint: string;
}

const SCREENSHOT_ITEMS: ScreenshotItem[] = [
  {
    id: 'host-dashboard',
    title: 'Quản lý mẫu ca học',
    roleTag: 'GIẢNG VIÊN (HOST)',
    caption: 'Danh sách mẫu điểm danh lưu sẵn GPS (20m/50m/100m), mở phiên 1-chạm và bàn giao quyền dạy thay.',
    /* Old: src: './screenshots/host-dashboard.png', fileHint: 'public/screenshots/host-dashboard.png' */
    src: './screenshots/host-dashboard.jpg',
    fileHint: 'public/screenshots/host-dashboard.jpg',
  },
  {
    id: 'active-session',
    title: 'Phiên điểm danh đang mở',
    roleTag: 'GIẢNG VIÊN (HOST)',
    caption: 'Mã phiên 6 số, mã QR phóng to, đồng hồ đếm ngược đồng bộ Server và nút gia hạn +5 phút.',
    /* Old: src: './screenshots/active-session.png', fileHint: 'public/screenshots/active-session.png' */
    src: './screenshots/active-session.jpg',
    fileHint: 'public/screenshots/active-session.jpg',
  },
  {
    id: 'guest-checkin',
    title: 'Điểm danh 1-chạm GPS',
    roleTag: 'SINH VIÊN (GUEST)',
    caption: 'Xác thực tọa độ GPS thời gian thực, khóa Hardware UUID 1 máy/1 SV và xem lịch sử điểm danh.',
    /* Old: src: './screenshots/guest-checkin.png', fileHint: 'public/screenshots/guest-checkin.png' */
    src: './screenshots/guest-checkin.jpg',
    fileHint: 'public/screenshots/guest-checkin.jpg',
  },
  {
    id: 'offline-sync',
    title: 'Quét QR & Offline Queue',
    roleTag: 'SINH VIÊN (GUEST)',
    caption: 'Quét mã QR / nhập mã phiên thủ công, tự động lưu cục bộ khi mất mạng và đồng bộ khi có mạng lại.',
    /* Old: src: './screenshots/offline-sync.png', fileHint: 'public/screenshots/offline-sync.png' */
    src: './screenshots/offline-sync.jpg',
    fileHint: 'public/screenshots/offline-sync.jpg',
  },
];

export const ActualScreenshotsSection: React.FC = () => {
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setMissingImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="anh-thuc-te"
      className="screenshots__section_01"
      data-component="ActualScreenshotsSection"
    >
      <div className="screenshots__container_01">
        <div className="screenshots__header_01">
          <div className="screenshots__badge_01">
            <Smartphone size={14} className="screenshots__badge_icon_01" />
            <span>ANDROID 13 (API 33) • ACTUAL SCREENSHOTS</span>
          </div>
          <h2 className="screenshots__title_01">
            Ảnh chụp màn hình ứng dụng thực tế
          </h2>
          <p className="screenshots__subtitle_01">
            Giao diện thực tế của QuickAttend chạy trực tiếp trên thiết bị thật, không qua Expo Go.
          </p>
        </div>

        <div className="screenshots__grid_01">
          {SCREENSHOT_ITEMS.map((item) => {
            const isMissing = Boolean(missingImages[item.id]);
            return (
              <article key={item.id} className="screenshots__card_01">
                <div className="screenshots__frame_01">
                  {!isMissing ? (
                    <img
                      src={item.src}
                      alt={`${item.title} - QuickAttend Android`}
                      className="screenshots__img_01"
                      loading="lazy"
                      onError={() => handleImageError(item.id)}
                    />
                  ) : (
                    <div className="screenshots__placeholder_01">
                      <Camera size={28} className="screenshots__placeholder_icon_01" />
                      <span className="screenshots__placeholder_title_01">
                        Ảnh chụp thực tế từ APK
                      </span>
                      <code className="screenshots__placeholder_hint_01">
                        {item.fileHint}
                      </code>
                    </div>
                  )}
                </div>

                <div className="screenshots__meta_01">
                  <span className="screenshots__role_tag_01">{item.roleTag}</span>
                  <h3 className="screenshots__card_title_01">{item.title}</h3>
                  <p className="screenshots__card_desc_01">{item.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
