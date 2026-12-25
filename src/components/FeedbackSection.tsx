import React from 'react';
import { MessageSquarePlus, Bug, ExternalLink } from 'lucide-react';

interface FeedbackSectionProps {
  githubIssuesUrl?: string;
  feedbackFormUrl?: string;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  githubIssuesUrl = 'https://github.com/QuickAttend-Team/QuickAttend/issues/new',
  feedbackFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScvWamEe1AetIMh-UtWjLjxYv9QupSzPy3G4Ih8cbQVeaUJOA/viewform?usp=header',
}) => {
  return (
    <section
      id="gop-y"
      className="feedback__section_01"
      data-component="FeedbackSection"
    >
      <div className="feedback__container_01">
        <div className="feedback__header_01">
          <h2 className="feedback__title_01">Kênh phản hồi & Báo lỗi người dùng</h2>
          <p className="feedback__subtitle_01">
            Mọi góp ý về trải nghiệm, sai số GPS hoặc lỗi phát sinh trong quá trình dùng thử APK đều được nhóm ghi nhận để cải thiện cho các phiên bản tiếp theo.
          </p>
        </div>

        <div className="feedback__grid_01">
          <div className="feedback__card_01">
            <div className="feedback__icon_wrap_01">
              <Bug size={22} className="feedback__icon_01" />
            </div>
            <h3 className="feedback__card_title_01">Báo lỗi kỹ thuật trên GitHub Issues</h3>
            <p className="feedback__card_desc_01">
              Gửi báo cáo lỗi trực tiếp vào GitHub Issue Tracker của QuickAttend (kèm dòng máy, phiên bản APK và bước tái hiện lỗi).
            </p>
            <a
              href={githubIssuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="feedback__btn_primary_01"
            >
              <span>Tạo Issue báo lỗi</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="feedback__card_01">
            <div className="feedback__icon_wrap_01">
              <MessageSquarePlus size={22} className="feedback__icon_01" />
            </div>
            <h3 className="feedback__card_title_01">Gửi phản hồi trải nghiệm sử dụng</h3>
            <p className="feedback__card_desc_01">
              Chia sẻ mức độ hài lòng, tính dễ dùng và đề xuất cải tiến sau khi trực tiếp thao tác trên ứng dụng QuickAttend.
            </p>
            <a
              href={feedbackFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="feedback__btn_secondary_01"
            >
              <span>Gửi góp ý người dùng</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
