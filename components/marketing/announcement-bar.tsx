"use client"

import { X } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

import { BRAND } from "@/lib/brand"
import {
  ANNOUNCEMENT_DISMISS_ATTR,
  ANNOUNCEMENT_STORAGE_KEY,
} from "@/lib/announcement"

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY) === "1") {
        setDismissed(true)
      }
    } catch {
      setDismissed(false)
    }
  }, [])

  function dismiss() {
    try {
      localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, "1")
    } catch {
      // session-only hide when storage is blocked
    }
    document.documentElement.setAttribute(ANNOUNCEMENT_DISMISS_ATTR, "off")
    setDismissed(true)
  }

  if (dismissed) return null

  return (
    <div
      data-announcement-bar
      role="region"
      aria-label="Announcement"
      className="announce-bar"
    >
      <div className="mx-auto flex max-w-[1480px] items-start gap-2 px-3 py-2 text-[13px] leading-snug sm:items-center sm:px-6">
        <p className="min-w-0 flex-1 text-pretty">
          There is no {BRAND.ticker} airdrop or eligibility checker, and we
          never DM first.{" "}
          <Link href="/links" className="font-medium">
            Use official links only
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md sm:mt-0"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
