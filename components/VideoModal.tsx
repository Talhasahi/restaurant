"use client";

import { useStore } from "@/context/StoreContext";

export default function VideoModal() {
  const { videoId, setVideoId } = useStore();

  return (
    <div
      id="videoOv"
      className={videoId ? "open" : ""}
      onClick={(e) => {
        if (e.target === e.currentTarget) setVideoId(null);
      }}
    >
      <div className="vpbox">
        <button className="vpclose" aria-label="Close video" onClick={() => setVideoId(null)}>
          <i className="fas fa-times" />
        </button>
        {videoId && (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
