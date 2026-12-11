"use client";

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <div
      className={`loading-screen${visible ? "" : " is-hidden"}`}
      aria-hidden={!visible}
    >
      <div className="loading-brand">
        <span className="loading-title">Newa Khaja</span>
        <span className="loading-sub">Fine Dining Restaurant</span>
      </div>
    </div>
  );
}
