import { useEffect, useRef, useState } from "react"

function getSavedIndex(storageKey) {
  const savedIndex = Number(window.localStorage.getItem(storageKey))
  return Number.isFinite(savedIndex) && savedIndex >= 0 ? savedIndex : 0
}

function saveIndex(storageKey, index) {
  if (Number.isFinite(index) && index >= 0) {
    window.localStorage.setItem(storageKey, String(index))
  }
}

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (window.revisionXYouTubeApiReady) return window.revisionXYouTubeApiReady

  window.revisionXYouTubeApiReady = new Promise((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady

    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === "function") previousReady()
      resolve(window.YT)
    }

    const script = document.createElement("script")
    script.src = "https://www.youtube.com/iframe_api"
    document.body.appendChild(script)
  })

  return window.revisionXYouTubeApiReady
}

function YouTubePlaylistPlayer({ resource, storageKey, title }) {
  const playerNode = useRef(null)
  const player = useRef(null)
  const [videos, setVideos] = useState([])
  const [currentIndex, setCurrentIndex] = useState(() => getSavedIndex(storageKey))
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    const savedIndex = getSavedIndex(storageKey)

    loadYouTubeApi().then(() => {
      if (cancelled || !playerNode.current) return

      player.current = new window.YT.Player(playerNode.current, {
        width: "100%",
        height: "100%",
        playerVars: {
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
        },
        events: {
          onReady: (event) => {
            if (resource.type === "playlist") {
              event.target.cuePlaylist({
                listType: "playlist",
                list: resource.playlistId,
                index: savedIndex,
              })
            } else {
              event.target.cueVideoById(resource.videoId)
            }
          },
          onStateChange: (event) => {
            const activePlayer = event.target
            const playlist = activePlayer.getPlaylist?.() || []
            const playlistIndex = activePlayer.getPlaylistIndex?.()

            if (playlist.length) setVideos(playlist)

            if (Number.isFinite(playlistIndex) && playlistIndex >= 0) {
              setCurrentIndex(playlistIndex)
              saveIndex(storageKey, playlistIndex)
            }
          },
        },
      })
    })

    return () => {
      cancelled = true
      player.current?.destroy?.()
      player.current = null
    }
  }, [resource, storageKey])

  const playVideo = (index) => {
    player.current?.playVideoAt?.(index)
    setCurrentIndex(index)
    saveIndex(storageKey, index)
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="aspect-video overflow-hidden rounded-md border border-[color-mix(in_srgb,var(--rx-accent)_30%,transparent)] bg-black">
        <div ref={playerNode} className="h-full w-full" title={`${title} playlist player`} />
      </div>

      {videos.length > 0 && !isPlaylistOpen && (
        <div className="flex items-center justify-between gap-3 rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-2">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={`https://img.youtube.com/vi/${videos[currentIndex] || videos[0]}/mqdefault.jpg`}
              alt=""
              className="aspect-video w-24 shrink-0 rounded object-cover"
              loading="lazy"
            />
            <div className="min-w-0">
              <p className="text-sm font-black text-[var(--rx-text)]">Video {currentIndex + 1}</p>
              <p className="mt-1 text-xs font-bold text-[var(--rx-subtle)]">
                {videos.length} videos in playlist
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaylistOpen(true)}
            className="rx-action shrink-0 rounded-md bg-[var(--rx-secondary)] px-3 py-2 text-xs font-black text-[var(--rx-contrast)] hover:bg-[var(--rx-accent)]"
          >
            Open playlist
          </button>
        </div>
      )}

      {videos.length > 0 && isPlaylistOpen && (
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--rx-accent)]">
                Playlist videos
              </p>
              <p className="mt-1 text-xs font-bold text-[var(--rx-subtle)]">
                Last watched: Video {currentIndex + 1}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsPlaylistOpen(false)}
              className="rx-action rounded-md border border-[var(--rx-border-strong)] px-3 py-2 text-xs font-black text-[var(--rx-text)] hover:border-[var(--rx-accent)] hover:text-[var(--rx-accent)]"
            >
              Hide playlist
            </button>
          </div>

          <div className="grid max-h-80 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
            {videos.map((videoId, index) => (
              <button
                key={`${videoId}-${index}`}
                type="button"
                onClick={() => playVideo(index)}
                className={`grid grid-cols-[88px_1fr] items-center gap-3 rounded-md border p-2 text-left transition ${
                  index === currentIndex
                    ? "border-[var(--rx-accent)] bg-[color-mix(in_srgb,var(--rx-accent)_14%,transparent)]"
                    : "border-[var(--rx-border)] bg-[var(--rx-surface-deep)] hover:border-[var(--rx-secondary)]"
                }`}
              >
                <img
                  src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                  alt=""
                  className="aspect-video w-full rounded object-cover"
                  loading="lazy"
                />
                <span>
                  <span className="block text-sm font-black text-[var(--rx-text)]">Video {index + 1}</span>
                  <span className="mt-1 block text-xs font-bold text-[var(--rx-subtle)]">
                    {index === currentIndex ? "Currently selected" : "Play this video"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {videos.length === 0 && (
        <div className="rounded-md border border-[var(--rx-border)] bg-[var(--rx-surface-deep)] p-4 text-sm text-[var(--rx-faint)]">
          Playlist load ho rahi hai. Player ready hote hi video list yahan dikhegi.
        </div>
      )}
    </div>
  )
}

export default YouTubePlaylistPlayer
