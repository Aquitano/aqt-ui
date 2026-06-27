"use client"

import { cn } from "@/lib/utils"
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"

function Chevron({ active }: Readonly<{ active: boolean }>) {
  return (
    <svg
      className={cn(
        "ml-1.5 h-3 w-3 stroke-2 opacity-60 transition-all duration-200",
        active && "rotate-180 opacity-100",
      )}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export type OxideNavItem = {
  label: string
  content: ReactNode
}

// CSS variables so `items` content shares the palette and consumers can retheme.
const oxideTheme = {
  "--oxide-nav-bg": "#0b0e12",
  "--oxide-panel-bg": "#111418",
  "--oxide-border": "#262b31",
  "--oxide-fg": "#d4d7db",
  "--oxide-fg-muted": "#b5b9bf",
  "--oxide-fg-subtle": "#8b9097",
  "--oxide-accent": "#00ffd1",
  "--oxide-accent-bg": "#003b34",
  "--oxide-accent-bg-hover": "#064c43",
  "--oxide-art-dim": "oklch(27.4% 0.006 286.033)",
  "--oxide-hover": "rgba(255, 255, 255, 0.06)",
  "--oxide-hover-subtle": "rgba(255, 255, 255, 0.025)",
} as CSSProperties

const easing = "cubic-bezier(0.16, 1, 0.3, 1)"
const morphTransition = `width 0.24s ${easing}, height 0.24s ${easing}, transform 0.24s ${easing}`
const fadeTransition = `opacity 0.16s ease, visibility 0.16s, transform 0.24s ${easing}`

export function OxideHeader({
  items,
  className,
  style,
}: Readonly<{
  items: OxideNavItem[]
  className?: string
  style?: CSSProperties
}>) {
  const [activeIndex, setActiveIndex] = useState(-1)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [wasOpen, setWasOpen] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0, left: 0 })

  const navRef = useRef<HTMLDivElement>(null)
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sectionRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const navItemRefs = useRef<Record<number, HTMLLIElement | null>>({})

  const clearLeaveTimeout = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
      leaveTimeoutRef.current = null
    }
  }

  const handleMouseEnter = (index: number) => {
    clearLeaveTimeout()
    setActiveIndex(index)

    const targetSection = sectionRefs.current[index]
    const navItem = navItemRefs.current[index]
    const navContainer = navRef.current

    if (!targetSection || !navItem || !navContainer) return

    const width = targetSection.offsetWidth
    const height = targetSection.offsetHeight
    const itemRect = navItem.getBoundingClientRect()
    const navRect = navContainer.getBoundingClientRect()

    const relativeLeft = itemRect.left - navRect.left
    const left = Math.max(16, relativeLeft + itemRect.width / 2 - width / 2)

    setDimensions({ width, height, left })
    setIsDropdownOpen(true)
    setWasOpen(true)
  }

  const handleMouseLeave = () => {
    leaveTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false)
      setActiveIndex(-1)
    }, 160)
  }

  useEffect(() => () => clearLeaveTimeout(), [])

  // Suppress transitions until first open, so the panel doesn't animate from a zero-size box.
  useEffect(() => {
    if (isDropdownOpen) return
    const timer = setTimeout(() => setWasOpen(false), 200)
    return () => clearTimeout(timer)
  }, [isDropdownOpen])

  const bgStyle: CSSProperties = {
    width: `${dimensions.width}px`,
    height: `${dimensions.height}px`,
    transform: `translateX(${dimensions.left}px) translateY(${isDropdownOpen ? 0 : 6}px)`,
    transition: wasOpen ? `${morphTransition}, ${fadeTransition}` : "none",
  }

  const getSectionStyle = (index: number): CSSProperties => {
    const isActive = activeIndex === index
    let translateX = 0
    if (activeIndex !== -1) {
      if (index < activeIndex) translateX = -10
      if (index > activeIndex) translateX = 10
    }

    return {
      position: "absolute",
      top: 0,
      left: 0,
      width: "max-content",
      pointerEvents: isActive ? "auto" : "none",
      opacity: isActive ? 1 : 0,
      transform: `translateX(${translateX}px)`,
      transition: isActive
        ? `opacity 0.22s ease 0.06s, transform 0.24s ${easing}`
        : "opacity 0.14s ease, transform 0.16s ease",
    }
  }

  const visibilityClass = isDropdownOpen
    ? "pointer-events-auto visible opacity-100"
    : "invisible opacity-0"

  const navButtonClass =
    "flex h-[46px] cursor-pointer items-center border-none bg-transparent px-4 font-mono text-[12px] font-semibold tracking-[0.12em] text-[var(--oxide-fg-subtle)] uppercase outline-none transition-colors duration-150 hover:text-[var(--oxide-fg)]"

  return (
    <div
      ref={navRef}
      style={{ ...oxideTheme, ...style }}
      className={cn("relative z-50 w-full bg-[var(--oxide-nav-bg)]", className)}
    >
      <nav className="relative z-50 flex h-[46px] items-center border-b border-[var(--oxide-border)] bg-[var(--oxide-nav-bg)] px-16">
        <ul className="m-0 flex list-none gap-0 p-0">
          {items.map((item, index) => (
            <li
              key={item.label}
              ref={el => {
                navItemRefs.current[index] = el
              }}
              className="relative"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={cn(
                  navButtonClass,
                  activeIndex === index &&
                    "bg-[var(--oxide-hover)] text-[var(--oxide-fg)]",
                )}
              >
                {item.label}
                <Chevron active={activeIndex === index} />
              </button>
            </li>
          ))}
        </ul>

        <div
          className="pointer-events-none absolute top-[46px] right-0 left-0 z-40"
          onMouseEnter={clearLeaveTimeout}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={cn(
              "absolute top-0 origin-top-left border border-[var(--oxide-border)] bg-[var(--oxide-panel-bg)]",
              visibilityClass,
            )}
            style={bgStyle}
          />

          <div
            className={cn(
              "absolute top-0 origin-top-left overflow-hidden",
              visibilityClass,
            )}
            style={bgStyle}
          >
            {items.map((item, index) => (
              <div
                key={item.label}
                ref={el => {
                  sectionRefs.current[index] = el
                }}
                style={getSectionStyle(index)}
              >
                {item.content}
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}
