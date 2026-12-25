import React from 'react';
import { Download, ShieldAlert, KeyRound, CheckCircle2, Smartphone } from 'lucide-react';

interface InstallGuideSectionProps {
  apkDownloadUrl?: string;
  releaseVersion?: string;
}

export const InstallGuideSection: React.FC<InstallGuideSectionProps> = ({
  apkDownloadUrl = 'https://github.com/QuickAttend-Team/QuickAttend/releases/latest',
  releaseVersion = 'v1.0.0',
}) => {
  const steps = [
    {
      step: '01',
      title: 'Tải file Android APK',
      desc: `Nhấn nút tải xuống để lấy file QuickAttend-${releaseVersion}.apk trực tiếp từ GitHub Release công khai.`,
    },
    {
      step: '02',
      title: 'Cho phép cài từ nguồn không xác định',
      desc: 'Mở file APK vừa tải. Nếu Android yêu cầu quyền, chọn Cài đặt → bật "Cho phép từ nguồn này" (Install unknown apps) cho trình duyệt hoặc Trình quản lý tệp.',
    },
    {
      step: '03',
      title: 'Cấp quyền Vị trí (GPS) & Camera',
      desc: 'Mở ứng dụng QuickAttend và cấp quyền Vị trí chính xác (GPS) để xác thực phạm vi phòng học, cùng quyền Camera để quét mã QR phiên điểm danh.',
    },
    {
      step: '04',
      title: 'Đăng nhập hoặc tự đăng ký nhanh',
      desc: 'Sử dụng tài khoản trải nghiệm hoặc tự tạo tài khoản mới ngay trong ứng dụng theo vai trò Giảng viên hoặc Sinh viên.',
    },
  ];

  return (
    <section
      id="cai-dat"
      className="install-guide__section_01"
      data-component="InstallGuideSection"
    >
      <div className="install-guide__container_01">
        <div className="install-guide__header_01">
          <div className="install-guide__badge_01">
            <Smartphone size={14} className="install-guide__badge_icon_01" />
            <span>HƯỚNG DẪN CÀI ĐẶT & TRẢI NGHIỆM</span>
          </div>
          <h2 className="install-guide__title_01">
            Cài đặt Android APK
          </h2>
          <p className="install-guide__subtitle_01">
            Hướng dẫn chi tiết người dùng mới tự cài đặt độc lập trên Android và trải nghiệm ứng dụng.
          </p>
        </div>

        <div className="install-guide__layout_01">
          {/* Left: 4 Installation Steps */}
          <div className="install-guide__steps_grid_01">
            {steps.map((item) => (
              <div key={item.step} className="install-guide__step_card_01">
                <span className="install-guide__step_num_01">{item.step}</span>
                <h3 className="install-guide__step_title_01">{item.title}</h3>
                <p className="install-guide__step_desc_01">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right: Demo Accounts & Download Card */}
          <div className="install-guide__info_card_01">
            <div className="install-guide__info_header_01">
              <KeyRound size={20} className="install-guide__info_icon_01" />
              <h3 className="install-guide__info_title_01">
                Tài khoản trải nghiệm & Cách đăng ký
              </h3>
            </div>

            <div className="install-guide__account_box_01">
              <div className="install-guide__account_row_01">
                <span className="install-guide__account_role_01">Giảng viên</span>
                <p className="install-guide__account_text_01">
                  Demo: <code>giangvien@hcmut.edu.vn</code> / <code>QuickAttend@2026</code> (có sẵn mẫu ca học CO3043), hoặc tự đăng ký bằng email <code>.edu</code> / <code>.edu.vn</code>.
                </p>
              </div>
              <div className="install-guide__account_divider_01" />
              <div className="install-guide__account_row_01">
                <span className="install-guide__account_role_01">Sinh viên</span>
                <p className="install-guide__account_text_01">
                  Demo: <code>nhan.nguyen@hcmut.edu.vn</code> / <code>QuickAttend@2026</code>, hoặc tự đăng ký bằng email cá nhân (tự động gắn Hardware UUID 1 máy / 1 SV).
                </p>
              </div>
            </div>

            <div className="install-guide__note_01">
              <ShieldAlert size={16} className="install-guide__note_icon_01" />
              <span>
                Bản phát hành <strong>{releaseVersion}</strong> không yêu cầu server cục bộ hay Expo Go.
              </span>
            </div>

            <div className="install-guide__checklist_01">
              <div className="install-guide__check_item_01">
                <CheckCircle2 size={15} className="install-guide__check_icon_01" />
                <span>Tương thích Android 13 trở lên</span>
              </div>
              <div className="install-guide__check_item_01">
                <CheckCircle2 size={15} className="install-guide__check_icon_01" />
                <span>Hỗ trợ điểm danh ngoại tuyến</span>
              </div>
            </div>

            <a
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="install-guide__download_btn_01"
            >
              <Download size={17} />
              <span>Tải xuống Android APK ({releaseVersion})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
