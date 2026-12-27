import React from 'react';
import {
  Download,
  ExternalLink,
  CheckCircle2,
  Lock,
  ArrowLeftRight,
} from 'lucide-react';

interface HeroSectionProps {
  figmaUrl: string;
  behanceUrl: string;
  apkDownloadUrl?: string;
  releaseVersion?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  figmaUrl,
  behanceUrl,
  apkDownloadUrl = 'https://github.com/QuickAttend-Team/QuickAttend/releases/latest',
  releaseVersion = 'v1.0.0',
}) => {
  /* Previous interactive mockup states (attended, sessionActive, attendeeCount) removed
     after replacing simulated HTML cards with real Android test screenshots. */

  return (
    <section id="tinh-nang" className="hero__section_01" data-component="HeroSection">
      {/* Ambient background glows */}
      <div className="hero__ambient_glow_01" aria-hidden="true"></div>
      <div className="hero__ambient_glow_02" aria-hidden="true"></div>

      <div className="hero__container_01">
        {/* Release Status Badge */}
       {/*  <div className="hero__badge_01">
          <span className="hero__badge_dot_01" />
          <span className="hero__badge_text_01">
            Phiên bản phát hành {releaseVersion} • Hỗ trợ Android 13 (API 33)
          </span>
        </div>
 */}
        {/* Main Headline */}
        <h1 className="hero__title_01">
          Điểm danh trong 1 giây.<br className="hero__title_br_01" />
          <span className="hero__title_highlight_01">Chống gian lận tuyệt đối.</span>
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle_01">
          QuickAttend tích hợp GPS Geofence, 1 máy cho mỗi 1 sinh viên, đồng bộ ngoại tuyến và bàn giao quyền phiên dạy tức thì.
        </p>

        {/* Main Call-to-Action Buttons */}
        <div className="hero__cta_group_01">
          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__cta_button_primary_01"
            id="btn-download-apk-hero"
          >
            <Download size={18} />
            <span>Tải xuống Android APK ({releaseVersion})</span>
          </a>

          <a
            href={figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__cta_button_secondary_01"
            id="btn-figma-hero"
          >
            <span>Figma Prototype</span>
            <ExternalLink size={16} />
          </a>

          <a
            href={behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__cta_button_secondary_01"
            id="btn-behance-hero"
          >
            <span>Behance Case Study</span>
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Live Telemetry KPI Bar */}
        <div className="hero__kpi_bar_01">
          <div className="hero__kpi_item_01">
            <span className="hero__kpi_value_01">99.8%</span>
            <span className="hero__kpi_label_01">Tỷ lệ chính xác GPS</span>
          </div>
          <div className="hero__kpi_item_01">
            <span className="hero__kpi_value_01 hero__kpi_value_emerald_01">&lt; 2s</span>
            <span className="hero__kpi_label_01">Tốc độ điểm danh/SV</span>
          </div>
          <div className="hero__kpi_item_01">
            <span className="hero__kpi_value_01">0%</span>
            <span className="hero__kpi_label_01">Điểm danh hộ gian lận</span>
          </div>
          <div className="hero__kpi_item_01">
            <span className="hero__kpi_value_01">12K+</span>
            <span className="hero__kpi_label_01">Lượt quét mỗi ngày</span>
          </div>
        </div>

        {/* HERO VISUAL: Synced Dual-Device Real Screenshots Showcase */}
        <div className="hero__showcase_wrapper_01">
          <div className="hero__showcase_container_01">
            {/* Device 1: Lecturer (Host) */}
            <div className="hero__device_column_01">
              <div className="hero__device_role_badge_01 hero__device_role_badge_host_01">
                <span className="hero__device_role_dot_01" />
                <span>GIẢNG VIÊN (HOST) • PHIÊN ĐANG MỞ</span>
              </div>
              <div className="hero__device_frame_01">
                <img
                  src="./screenshots/hero-host.jpg"
                  alt="Màn hình Giảng viên theo dõi phiên điểm danh QuickAttend theo thời gian thực"
                  className="hero__device_img_01"
                />
              </div>
            </div>

            {/* Center Realtime Sync Connector */}
            <div
              className="hero__sync_bridge_01"
              aria-label="Đồng bộ thời gian thực giữa Giảng viên và Sinh viên"
            >
              <span className="hero__sync_line_01" aria-hidden="true" />
              <div className="hero__sync_pill_01">
                <ArrowLeftRight size={15} className="hero__sync_icon_01" />
                <div className="hero__sync_text_group_01">
                  <span className="hero__sync_label_01">Đồng bộ tức thì</span>
                  <span className="hero__sync_time_01">20:58:31 • ~1m</span>
                </div>
              </div>
              <span className="hero__sync_line_01" aria-hidden="true" />
            </div>

            {/* Device 2: Student (Guest) */}
            <div className="hero__device_column_01">
              <div className="hero__device_role_badge_01 hero__device_role_badge_guest_01">
                <CheckCircle2 size={14} className="hero__device_role_icon_01" />
                <span>SINH VIÊN (GUEST) • ĐIỂM DANH 1-CHẠM</span>
              </div>
              <div className="hero__device_frame_01">
                <img
                  src="./screenshots/hero-guest.jpg"
                  alt="Màn hình Sinh viên xác nhận điểm danh thành công trên QuickAttend"
                  className="hero__device_img_01"
                />
              </div>
            </div>
          </div>

          {/* Verification Status Chips (placed cleanly below devices, zero overlap) */}
          <div className="hero__trust_chips_01">
            <div className="hero__trust_chip_01">
              <span className="hero__floater_pulse_01" />
              <span className="hero__floater_text_01">Geofence: Bán kính 50m Hợp lệ</span>
            </div>
            <div className="hero__trust_chip_02">
              <Lock size={15} className="hero__floater_lock_01" />
              <span className="hero__floater_text_02">Đã gắn mã phần cứng thiết bị</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

