import Image, { type StaticImageData } from "next/image";

interface BrowserFrameProps {
  url: string;
  accentColor: string;
  projectTitle: string;
  projectSubtitle: string;
  image: string | StaticImageData;
}

/**
 * BrowserFrame — browser chrome mockup wrapping a stylised project preview.
 * Renders a real screenshot of the project using next/image.
 */
export default function BrowserFrame({
  url,
  accentColor,
  projectTitle,
  projectSubtitle,
  image,
}: BrowserFrameProps) {
  return (
    <div className="browser-frame">
      {/* Chrome bar */}
      <div className="browser-frame__bar">
        <div className="browser-frame__dots" aria-hidden="true">
          <span className="browser-dot browser-dot--red" />
          <span className="browser-dot browser-dot--yellow" />
          <span className="browser-dot browser-dot--green" />
        </div>
        <div className="browser-frame__url-bar" aria-label={`URL: ${url}`}>
          <span className="browser-frame__url-lock" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </span>
          <span className="browser-frame__url-text">{url}</span>
        </div>
      </div>

      {/* Content / mockup area */}
      <div
        className="browser-frame__content"
        style={{ "--project-accent": accentColor } as React.CSSProperties}
        aria-label={`Preview do projeto ${projectTitle}`}
      >
        <Image
          src={image}
          alt={`Screenshot do projeto ${projectTitle}`}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  );
}
