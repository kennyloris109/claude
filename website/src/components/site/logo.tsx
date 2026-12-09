import { cn } from "@/lib/utils"

const src = (tone: "navy" | "white") => `${import.meta.env.BASE_URL}brand/logo-anchor-${tone}.png`

// The anchor-and-star mark. "auto" cross-fades white (over photos) to navy (on chart paper).
export function Logo({
  tone,
  onDark = false,
  className = "",
}: {
  tone: "navy" | "white" | "auto"
  onDark?: boolean
  className?: string
}) {
  if (tone !== "auto") {
    return <img src={src(tone)} alt="" aria-hidden="true" width={569} height={710} className={cn("h-9 w-auto", className)} />
  }
  return (
    <span className={cn("relative inline-block h-9 w-[29px] shrink-0", className)} aria-hidden="true">
      <img
        src={src("white")}
        alt=""
        width={569}
        height={710}
        className={cn("absolute inset-0 size-full transition-opacity duration-300", onDark ? "opacity-100" : "opacity-0")}
      />
      <img
        src={src("navy")}
        alt=""
        width={569}
        height={710}
        className={cn("absolute inset-0 size-full transition-opacity duration-300", onDark ? "opacity-0" : "opacity-100")}
      />
    </span>
  )
}
