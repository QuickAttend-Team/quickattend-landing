import { useState, useEffect } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ProblemSolution } from './components/ProblemSolution';
import { WorkflowSection } from './components/WorkflowSection';
import { ActualScreenshotsSection } from './components/ActualScreenshotsSection';
import { UserStoriesSection } from './components/UserStoriesSection';
import { InstallGuideSection } from './components/InstallGuideSection';
import { FeedbackSection } from './components/FeedbackSection';
import { TestimonialSection } from './components/TestimonialSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { Footer } from './components/Footer';

const RELEASE_VERSION = 'v1.0.1';
const DEFAULT_APK_URL = 'https://github.com/QuickAttend-Team/QuickAttend/releases/latest';
const DEFAULT_REPO_URL = 'https://github.com/QuickAttend-Team/QuickAttend';
const DEFAULT_ISSUES_URL = 'https://github.com/QuickAttend-Team/QuickAttend/issues/new';
const DEFAULT_FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScvWamEe1AetIMh-UtWjLjxYv9QupSzPy3G4Ih8cbQVeaUJOA/viewform?usp=header';
const DEFAULT_FIGMA_URL = 'https://www.figma.com/proto/8xurgCtCj8ft46yGnAIMkU/QuickAttend?node-id=3-365&p=f&t=SxWYwvveouxwpJ6b-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A365&show-proto-sidebar=1';
const DEFAULT_BEHANCE_URL = 'https://www.behance.net/gallery/259027739/QuickAttend-Dim-danh-mt-chm';
const DEFAULT_WIKI_URL = 'https://github.com/QuickAttend-Team/QuickAttend/wiki';

function App() {
  const [figmaUrl] = useState<string>(() => {
    const saved = localStorage.getItem('quickattend_figma_url');
    if (!saved || saved.includes('QuickAttend-App-Prototype')) return DEFAULT_FIGMA_URL;
    return saved;
  });

  const [behanceUrl] = useState<string>(() => {
    const saved = localStorage.getItem('quickattend_behance_url');
    if (!saved || saved.includes('QuickAttend-Smart-Attendance-System') || saved.includes('portfolio/editor')) return DEFAULT_BEHANCE_URL;
    return saved;
  });

  const [wikiUrl] = useState<string>(() => {
    const saved = localStorage.getItem('quickattend_wiki_url');
    return saved || DEFAULT_WIKI_URL;
  });

  useEffect(() => {
    localStorage.setItem('quickattend_figma_url', figmaUrl);
  }, [figmaUrl]);

  useEffect(() => {
    localStorage.setItem('quickattend_behance_url', behanceUrl);
  }, [behanceUrl]);

  useEffect(() => {
    localStorage.setItem('quickattend_wiki_url', wikiUrl);
  }, [wikiUrl]);

  // Ngăn vô tình thu nhỏ (pinch-to-zoom trên trackpad/touch, Ctrl + cuộn chuột, Ctrl + '-')
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '-' || e.key === '_' || e.key === '=' || e.key === '+')) {
        e.preventDefault();
      }
    };

    const handleGesture = (e: Event) => {
      e.preventDefault();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('gesturestart', handleGesture);
    window.addEventListener('gesturechange', handleGesture);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('gesturestart', handleGesture);
      window.removeEventListener('gesturechange', handleGesture);
    };
  }, []);

  return (
    <div className="landing-root__container_01" data-component="QuickAttendApp">
      {/* Top Sticky Navigation Bar */}
      <Navbar
        figmaUrl={figmaUrl}
        behanceUrl={behanceUrl}
        wikiUrl={wikiUrl}
        apkDownloadUrl={DEFAULT_APK_URL}
      />

      <main className="landing-main__content_01">
        {/* Section 0: Hero Section with Release Badge, APK CTA & Interactive Phone Mockups */}
        <HeroSection
          figmaUrl={figmaUrl}
          behanceUrl={behanceUrl}
          apkDownloadUrl={DEFAULT_APK_URL}
          releaseVersion={RELEASE_VERSION}
        />

        {/* Section 1: Trust / Universities Logo Cloud */}
        <TrustSection />

        {/* Section 2: 3 Anti-fraud Core Solutions (Geofence, Hardware UUID, Session Delegation) */}
        <ProblemSolution />

        {/* Section 3: 3-Step Rapid In-Class Workflow */}
        <WorkflowSection />

        {/* Section 4: Actual Android Screenshots Gallery */}
        <ActualScreenshotsSection />

        {/* Section 5: Target Personas & All 8 Core User Stories (US01 - US08) */}
        <UserStoriesSection />

        {/* Section 6: APK Installation Guide & Demo Accounts */}
        <InstallGuideSection
          apkDownloadUrl={DEFAULT_APK_URL}
          releaseVersion={RELEASE_VERSION}
        />

        {/* Section 7: User Feedback & Bug Reporting Channels */}
        <FeedbackSection
          githubIssuesUrl={DEFAULT_ISSUES_URL}
          feedbackFormUrl={DEFAULT_FEEDBACK_URL}
        />

        {/* Section 8: Real-world Testimonial */}
        <TestimonialSection />

        {/* Section 9: Bottom Call to Action Banner */}
        <CtaBannerSection
          figmaUrl={figmaUrl}
          behanceUrl={behanceUrl}
          apkDownloadUrl={DEFAULT_APK_URL}
          releaseVersion={RELEASE_VERSION}
        />
      </main>

      {/* Global Footer with CO3043 Team Information */}
      <Footer
        wikiUrl={wikiUrl}
        repoUrl={DEFAULT_REPO_URL}
        apkDownloadUrl={DEFAULT_APK_URL}
      />
    </div>
  );
}

export default App;

/*
================================================================================
HISTORICAL IMPLEMENTATION BACKUP (Monolithic Version):
================================================================================
The previous monolithic App.tsx contained single-file sections for hero, problem analysis,
UVP cards, and 8 user stories without module decomposition. It has been refactored
into clean modular components in src/components/ matching the Stitch Desktop specification
while strictly adhering to {Block}__{Element}_{Index} functional class naming conventions.
================================================================================
*/
