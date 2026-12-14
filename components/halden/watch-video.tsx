"use client"

import { Play, X } from "lucide-react"
import { useRef } from "react"

/* "Watch it work": the 35-second walkthrough in a glass modal. */
export function WatchVideo() {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  function open() {
    dialog.current?.showModal()
    video.current?.play().catch(() => {})
  }
  function close() {
    video.current?.pause()
    dialog.current?.close()
  }

  return (
    <>
      <button
        type="button"
        className="hd-btn hd-btn--glass hd-watch"
        onClick={open}
      >
        <Play aria-hidden="true" />
        Watch it work
        <span className="hd-watch-len">0:35</span>
      </button>
      <dialog
        ref={dialog}
        className="hd-video"
        aria-label="How Aureole works, 35 second video"
        onClose={() => video.current?.pause()}
        onClick={(e) => {
          if (e.target === dialog.current) close()
        }}
      >
        <div className="hd-video-frame hd-lg">
          <button
            type="button"
            className="hd-video-x"
            onClick={close}
            aria-label="Close video"
          >
            <X aria-hidden="true" />
          </button>
          <video
            ref={video}
            src="/video/walkthrough.mp4"
            poster="/video/walkthrough-poster.jpg"
            controls
            playsInline
            preload="none"
          />
        </div>
      </dialog>
    </>
  )
}
