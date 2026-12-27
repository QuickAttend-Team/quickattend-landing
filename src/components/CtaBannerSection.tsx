import React, { useState } from 'react';
import { Download, ExternalLink, Sparkles, Smartphone } from 'lucide-react';

interface CtaBannerSectionProps {
  figmaUrl: string;
  behanceUrl: string;
  apkDownloadUrl?: string;
  releaseVersion?: string;
  mockupImageSrc?: string;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({
  figmaUrl,
  behanceUrl,
  apkDownloadUrl = 'https://github.com/QuickAttend-Team/QuickAttend/releases/latest',
  releaseVersion = 'v1.0.0',
  mockupImageSrc = './screenshots/cta-phone-mockup.jpg',
}) => {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section className="cta-banner__section_01" data-component="CtaBannerSection">
      <div className="cta-banner__container_01">
        <div className="cta-banner__card_01">
          {/* Clipped background layer so ambient glows stay inside rounded corners */}
          <div className="cta-banner__bg_clip_01" aria-hidden="true">
            <div className="cta-banner__glow_01"></div>
            <div className="cta-banner__glow_02"></div>
          </div>

          <div className="cta-banner__content_01">
            <div className="cta-banner__badge_01">
              <Sparkles size={14} className="cta-banner__badge_icon_01" />
              <span>BẢN PHÁT HÀNH {releaseVersion.toUpperCase()} • ANDROID 13 (API 33)</span>
            </div>

            <h2 className="cta-banner__title_01">
              Cài đặt ngay QuickAttend trên thiết bị của bạn
            </h2>

            <p className="cta-banner__desc_01">
              Tải trực tiếp file APK từ GitHub Release công khai, không cần đăng nhập để tải. Trải nghiệm đầy đủ luồng Giảng viên mở phiên 1-chạm, Sinh viên điểm danh GPS Geofence và đồng bộ ngoại tuyến.
            </p>

            <div className="cta-banner__btn_group_01">
              <a
                href={apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-banner__btn_primary_01"
              >
                <Download size={18} />
                <span>Tải xuống Android APK ({releaseVersion})</span>
              </a>

              <a
                href={figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-banner__btn_secondary_01"
              >
                <span>Figma Prototype</span>
                <ExternalLink size={16} />
              </a>

              <a
                href={behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-banner__btn_secondary_01"
              >
                <span>Behance Case Study</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Right-side Breakout 3D Tilted Android Phone Mockup */}
          <div className="cta-banner__mockup_stage_01" aria-label="Khung mockup ứng dụng QuickAttend 3D">
            <div className="cta-banner__phone_3d_01">
              {/* Side hardware buttons */}
              <span className="cta-banner__phone_btn_power_01" aria-hidden="true" />
              <span className="cta-banner__phone_btn_vol_01" aria-hidden="true" />

              {/* Inner Screen */}
              <div className="cta-banner__phone_screen_01">
                {/* Punch-hole front camera */}
                <span className="cta-banner__phone_camera_01" aria-hidden="true" />

                {!imageMissing ? (
                  <img
                    src={mockupImageSrc}
                    alt="Giao diện ứng dụng QuickAttend trên Android"
                    className="cta-banner__phone_img_01"
                    loading="lazy"
                    onError={() => setImageMissing(true)}
                  />
                ) : (
                  <div className="cta-banner__phone_placeholder_01">
                    <div className="cta-banner__phone_placeholder_icon_wrap_01">
                      <Smartphone size={50} className="cta-banner__phone_placeholder_icon_01" />
                    </div>
                    <span className="cta-banner__phone_placeholder_brand_01">
                      quickattend<span className="cta-banner__phone_placeholder_dot_01">.</span>
                    </span>
                    <span className="cta-banner__phone_placeholder_label_01">
                      Khung Mockup 3D sẵn sàng
                    </span>
                    <code className="cta-banner__phone_placeholder_hint_01">
                      {/* Old: public/screenshots/cta-phone-mockup.png */}
                      public/screenshots/cta-phone-mockup.jpg
                    </code>
                  </div>
                )}

                {/* Subtle glass reflection overlay */}
                <div className="cta-banner__phone_glare_01" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
