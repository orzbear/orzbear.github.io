import { useState } from "react"

type FlipTileProps = {
  front: string
  back: string
  frontAlt: string
  backAlt: string
  frontContain?: boolean
  backContain?: boolean
  className?: string
  label: string
}

export default function FlipTile({
  front,
  back,
  frontAlt,
  backAlt,
  frontContain = false,
  backContain = false,
  className = "",
  label,
}: FlipTileProps) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [toggled, setToggled] = useState(false)
  const flipped = hovered || focused || toggled

  return (
    <button
      type="button"
      className={`flip-tile ${flipped ? "is-flipped" : ""} ${className}`}
      aria-label={`${label}. Activate to flip between images.`}
      aria-pressed={toggled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onClick={() => setToggled((current) => !current)}
    >
      <span className="flip-tile-inner">
        <span className="flip-tile-face flip-tile-front">
          <img src={front} alt={frontAlt} className={frontContain ? "flip-tile-image is-contain" : "flip-tile-image"} />
        </span>
        <span className="flip-tile-face flip-tile-back" aria-hidden="true">
          <img src={back} alt={backAlt} className={backContain ? "flip-tile-image is-contain" : "flip-tile-image"} />
        </span>
      </span>
    </button>
  )
}
