export function getYouTubeResource(href) {
  if (!href) return null

  try {
    const url = new URL(href)
    const playlistId = url.searchParams.get("list")
    const videoId = url.hostname.includes("youtu.be")
      ? url.pathname.replace("/", "")
      : url.searchParams.get("v")

    if (!url.hostname.includes("youtube.com") && !url.hostname.includes("youtu.be")) {
      return null
    }

    if (playlistId) return { type: "playlist", playlistId }
    if (videoId) return { type: "video", videoId }
  } catch {
    return null
  }

  return null
}
