import React from 'react';
import { Download } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface NavbarProps {
  figmaUrl: string;
  behanceUrl: string;
  wikiUrl?: string;
  apkDownloadUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  figmaUrl,
  behanceUrl,
  wikiUrl = 'https://github.com/QuickAttend-Team/QuickAttend/wiki',
  apkDownloadUrl = 'https://github.com/QuickAttend-Team/QuickAttend/releases/latest',
}) => {
  return (
    <header className="navbar__header_01" data-component="Navbar">
      <div className="navbar__inner_01">
        {/* Brand: quickattend. official logo image */}
        <a href="#" className="navbar__brand_01" aria-label="quickattend.">
          <img
            src={logoImg}
            alt="quickattend."
            className="navbar__logo_img_01"
          />
        </a>

        {/* Navigation Links: Flat single-line layout without gray container */}
        <nav className="navbar__nav_01" aria-label="Điều hướng chính">
          <a href="#giai-phap" className="navbar__nav_link_01">Giải pháp</a>
          <a href="#anh-thuc-te" className="navbar__nav_link_01">Ảnh thực tế</a>
          <a href="#cai-dat" className="navbar__nav_link_01">Cài đặt APK</a>
          <a href="#gop-y" className="navbar__nav_link_01">Góp ý</a>
          <a href="#doi-ngu" className="navbar__nav_link_01">Đội ngũ</a>
        </nav>

        {/* Actions & CTAs: Reference links + Download Android APK primary pill */}
        <div className="navbar__actions_01">
          <a
            href={wikiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__button_text_01"
            title="Xem GitHub Wiki đồ án CO3043"
          >
            <span>Wiki</span>
          </a>

          <a
            href={behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__button_text_01"
            title="Xem Case Study Behance"
          >
            <span>Behance</span>
          </a>

          <a
            href={figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__button_text_01"
            title="Dùng thử Figma Prototype"
          >
            <span>Figma</span>
          </a>

          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__button_cta_01"
            title="Tải xuống Android APK (Android 13 / API 33)"
          >
            <Download size={14} />
            <span>Tải Android APK</span>
          </a>
        </div>
      </div>
    </header>
  );
};
