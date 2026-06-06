"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

export function OxideHeader() {
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Dimensions for morphing
  const [dimensions, setDimensions] = useState<{
    width: number
    height: number
    left: number
  }>({ width: 0, height: 0, left: 0 })

  const navRef = useRef<HTMLDivElement>(null)
  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Refs for tracking target elements
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const navItemRefs = useRef<{ [key: number]: HTMLLIElement | null }>({})

  const handleMouseEnter = (targetId: string, index: number) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
    }

    setActiveIndex(index)

    // Calculate dimensions
    const targetSection = sectionRefs.current[targetId]
    const navItem = navItemRefs.current[index]
    const navContainer = navRef.current

    if (targetSection && navItem && navContainer) {
      const width = targetSection.offsetWidth
      const height = targetSection.offsetHeight

      const itemRect = navItem.getBoundingClientRect()
      const navRect = navContainer.getBoundingClientRect()

      // Calculate exact left position relative to navbar container
      const relativeLeft = itemRect.left - navRect.left
      let leftPosition = relativeLeft + itemRect.width / 2 - width / 2
      if (leftPosition < 32) leftPosition = 32

      setDimensions({
        width,
        height,
        left: leftPosition,
      })

      setIsDropdownOpen(true)
    }
  }

  const handleMouseLeave = () => {
    leaveTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false)
      setActiveIndex(-1)
    }, 200)
  }

  const handleOverlayMouseEnter = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
    }
  }

  useEffect(() => {
    return () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current)
      }
    }
  }, [])

  // Track if previously open to prevent/enable transitions
  const [wasOpen, setWasOpen] = useState(false)
  useEffect(() => {
    if (isDropdownOpen) {
      setWasOpen(true)
    } else {
      const t = setTimeout(() => setWasOpen(false), 200)
      return () => clearTimeout(t)
    }
  }, [isDropdownOpen])

  const transitionSettings =
    "width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
  const fadeSettings =
    "opacity 0.2s ease, visibility 0.2s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)"

  const bgStyle = {
    width: `${dimensions.width}px`,
    height: `${dimensions.height}px`,
    transform: `translateX(${dimensions.left}px) translateY(${isDropdownOpen ? 0 : 10}px)`,
    transition: wasOpen ? `${transitionSettings}, ${fadeSettings}` : "none",
  }

  const getSectionStyle = (idx: number) => {
    const isActive = activeIndex === idx
    let translateX = 0
    if (activeIndex !== -1) {
      if (idx < activeIndex) translateX = -15
      if (idx > activeIndex) translateX = 15
    }

    return {
      position: "absolute" as const,
      top: 0,
      left: 0,
      width: "max-content",
      pointerEvents: isActive ? ("auto" as const) : ("none" as const),
      opacity: isActive ? 1 : 0,
      transform: `translateX(${translateX}px)`,
      transition: isActive
        ? "opacity 0.3s ease 0.1s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
        : "opacity 0.2s ease, transform 0.2s ease",
    }
  }

  return (
    <div className="relative z-50 w-full bg-[#0f1115]" ref={navRef}>

      <nav className="relative flex items-center h-16 px-8 border-b border-[#272a30] bg-[#0f1115] z-50">
        <ul className="flex gap-2 list-none m-0 p-0">
          <li
            ref={(el) => {
              navItemRefs.current[0] = el
            }}
            className="relative"
            onMouseEnter={() => handleMouseEnter("dropdown-products", 0)}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={cn(
                "bg-transparent border-none text-zinc-400 font-sans text-[13px] font-semibold tracking-wider cursor-pointer px-4 h-16 flex items-center transition-colors duration-200 hover:text-white outline-none",
                activeIndex === 0 && "bg-white/5 text-white",
              )}
            >
              PRODUCTS
              <svg
                className={cn(
                  "w-3.5 h-3.5 ml-1.5 opacity-60 transition-all duration-300 stroke-2",
                  activeIndex === 0 && "rotate-180 opacity-100",
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </li>
          <li
            ref={(el) => {
              navItemRefs.current[1] = el
            }}
            className="relative"
            onMouseEnter={() => handleMouseEnter("dropdown-solutions", 1)}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={cn(
                "bg-transparent border-none text-zinc-400 font-sans text-[13px] font-semibold tracking-wider cursor-pointer px-4 h-16 flex items-center transition-colors duration-200 hover:text-white outline-none",
                activeIndex === 1 && "bg-white/5 text-white",
              )}
            >
              SOLUTIONS
              <svg
                className={cn(
                  "w-3.5 h-3.5 ml-1.5 opacity-60 transition-all duration-300 stroke-2",
                  activeIndex === 1 && "rotate-180 opacity-100",
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </li>
          <li
            ref={(el) => {
              navItemRefs.current[2] = el
            }}
            className="relative"
            onMouseEnter={() => handleMouseEnter("dropdown-resources", 2)}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={cn(
                "bg-transparent border-none text-zinc-400 font-sans text-[13px] font-semibold tracking-wider cursor-pointer px-4 h-16 flex items-center transition-colors duration-200 hover:text-white outline-none",
                activeIndex === 2 && "bg-white/5 text-white",
              )}
            >
              RESOURCES
              <svg
                className={cn(
                  "w-3.5 h-3.5 ml-1.5 opacity-60 transition-all duration-300 stroke-2",
                  activeIndex === 2 && "rotate-180 opacity-100",
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </li>
          <li
            ref={(el) => {
              navItemRefs.current[3] = el
            }}
            className="relative"
            onMouseEnter={() => handleMouseEnter("dropdown-company", 3)}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={cn(
                "bg-transparent border-none text-zinc-400 font-sans text-[13px] font-semibold tracking-wider cursor-pointer px-4 h-16 flex items-center transition-colors duration-200 hover:text-white outline-none",
                activeIndex === 3 && "bg-white/5 text-white",
              )}
            >
              COMPANY
              <svg
                className={cn(
                  "w-3.5 h-3.5 ml-1.5 opacity-60 transition-all duration-300 stroke-2",
                  activeIndex === 3 && "rotate-180 opacity-100",
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </li>
        </ul>

        {/* Morphing Dropdown Overlay */}
        <div
          className="absolute top-16 left-0 right-0 pointer-events-none z-40"
          onMouseEnter={handleOverlayMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={cn(
              "absolute top-1 bg-[#181b21] border border-[#272a30] rounded-lg shadow-[0_12px_48px_rgba(0,0,0,0.6)] origin-top-left",
              isDropdownOpen
                ? "opacity-100 visible pointer-events-auto"
                : "opacity-0 invisible",
            )}
            style={bgStyle}
          ></div>
          <div
            className={cn(
              "absolute top-1 overflow-hidden origin-top-left",
              isDropdownOpen
                ? "opacity-100 visible pointer-events-auto"
                : "opacity-0 invisible",
            )}
            style={bgStyle}
          >
            {/* 1. Products Menu */}
            <div
              ref={(el) => {
                sectionRefs.current["dropdown-products"] = el
              }}
              style={getSectionStyle(0)}
              id="dropdown-products"
            >
              <div className="p-8 flex gap-8">
                <div className="w-[200px] shrink-0">
                  <h3 className="text-lg font-normal text-white mb-2 tracking-wide">
                    Product
                  </h3>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    Cloud software and rack-level hardware designed together
                  </p>
                  <button className="bg-[#3bff89]/10 text-[#3bff89] border border-[#3bff89]/15 px-4 py-2 rounded font-mono text-[11px] font-semibold tracking-widest cursor-pointer mt-6 uppercase hover:bg-[#3bff89]/20 transition-all duration-200">
                    TRY IT NOW
                  </button>
                </div>
                <div className="w-px bg-[#272a30] self-stretch -my-8"></div>
                <div className="grid grid-cols-4 gap-4 w-[760px]">
                  <a
                    href="#"
                    className="flex flex-col p-4 rounded-lg no-underline transition-colors duration-200 border border-transparent hover:bg-white/5 hover:border-white/5 group"
                  >
                    <div className="font-mono text-[#3bff89] text-[11px] leading-tight whitespace-pre mb-6 font-semibold tracking-wider transition-all duration-200 group-hover:drop-shadow-[0_0_8px_rgba(59,255,137,0.4)]">
                      {`\\/\\/\\/\\/\\/\\/\\/\\/\\/
\\/\\/\\/\\/\\/\\/\\/\\/\\/
\\/\\ [VM1] [VM2] \\/
\\/\\ [][][] [][][] \\/
\\/\\ [][][] [][][] \\/
\\/\\ [][][] [][][] \\/
\\/\\             \\/
\\/\\/\\/\\/\\/\\/\\/\\/\\/
\\/\\/\\/\\/\\/\\/\\/\\/\\/`}
                    </div>
                    <div className="text-zinc-200 font-medium text-sm transition-colors duration-200 group-hover:text-white">
                      Compute
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex flex-col p-4 rounded-lg no-underline transition-colors duration-200 border border-transparent hover:bg-white/5 hover:border-white/5 group"
                  >
                    <div className="font-mono text-[#3bff89] text-[11px] leading-tight whitespace-pre mb-6 font-semibold tracking-wider transition-all duration-200 group-hover:drop-shadow-[0_0_8px_rgba(59,255,137,0.4)]">
                      {`++++++++++++++++++
++++++++++++++++++
+++++        +++++
+++++ [][][][] +++++
+++++ [][][][] +++++
+++++        +++++
++++++++++++++++++
++++++++++++++++++
++++++++++++++++++`}
                    </div>
                    <div className="text-zinc-200 font-medium text-sm transition-colors duration-200 group-hover:text-white">
                      Storage
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex flex-col p-4 rounded-lg no-underline transition-colors duration-200 border border-transparent hover:bg-white/5 hover:border-white/5 group"
                  >
                    <div className="font-mono text-[#3bff89] text-[11px] leading-tight whitespace-pre mb-6 font-semibold tracking-wider transition-all duration-200 group-hover:drop-shadow-[0_0_8px_rgba(59,255,137,0.4)]">
                      {`| | : | | | | | |
| | : | | | | | |
| | : | FD00:99::2/128
+---+-----------+
|NAT|           |
+---+-----------+
| | : | 10.169.10.30
| | : | | | | | |
| | : | | | | | |`}
                    </div>
                    <div className="text-zinc-200 font-medium text-sm transition-colors duration-200 group-hover:text-white">
                      Networking
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex flex-col p-4 rounded-lg no-underline transition-colors duration-200 border border-transparent hover:bg-white/5 hover:border-white/5 group"
                  >
                    <div className="font-mono text-[#3bff89] text-[11px] leading-tight whitespace-pre mb-6 font-semibold tracking-wider transition-all duration-200 group-hover:drop-shadow-[0_0_8px_rgba(59,255,137,0.4)]">
                      {`------------------
  |--------->
    >----
    >----
    >----
    >----
------------------
------------------
------------------`}
                    </div>
                    <div className="text-zinc-200 font-medium text-sm transition-colors duration-200 group-hover:text-white">
                      Specifications
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. Solutions Menu */}
            <div
              ref={(el) => {
                sectionRefs.current["dropdown-solutions"] = el
              }}
              style={getSectionStyle(1)}
              id="dropdown-solutions"
            >
              <div className="p-8 flex gap-8" style={{ width: "720px" }}>
                <div className="shrink-0 w-[200px]">
                  <span className="block text-base font-medium text-white mb-6 tracking-wide">
                    By industry
                  </span>
                  <div className="flex flex-col gap-4">
                    <a
                      href="#"
                      className="flex items-center gap-3 text-zinc-100 hover:text-white py-1 text-sm no-underline transition-colors duration-150"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#3bff89] w-[18px] h-[18px]"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                      </svg>
                      Finance
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 text-zinc-100 hover:text-white py-1 text-sm no-underline transition-colors duration-150"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#3bff89] w-[18px] h-[18px]"
                      >
                        <path d="M19 8h-1V6c0-1.1-.9-2-2-2h-2V3c0-.55-.45-1-1-1h-2c-.55 0-1 .45-1 1v1H8c-1.1 0-2 .9-2 2v2H5c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1h1v2c0 1.1.9 2 2 2h2v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h2c1.1 0 2-.9 2-2v-2h1c.55 0 1-.45 1-1v-2c0-.55-.45-1-1-1zm-3 8H8V6h8v10zm-2-2h-4v-2h4v2zm0-4h-4V8h4v2z" />
                      </svg>
                      Technology
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 text-zinc-100 hover:text-white py-1 text-sm no-underline transition-colors duration-150"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#3bff89] w-[18px] h-[18px]"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      Life Sciences
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 text-zinc-100 hover:text-white py-1 text-sm no-underline transition-colors duration-150"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#3bff89] w-[18px] h-[18px]"
                      >
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                      </svg>
                      Public Sector
                    </a>
                  </div>
                </div>
                <div className="w-px bg-[#272a30] self-stretch -my-8"></div>
                <div style={{ flexGrow: 1 }}>
                  <span className="block text-base font-medium text-white mb-2 tracking-wide">
                    By use case
                  </span>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    See how teams are using Oxide to modernize their
                    infrastructure
                  </p>

                  <div className="flex flex-col mt-4">
                    <div className="grid grid-cols-2 gap-8 border-b border-[#272a30] last:border-b-0">
                      <a
                        href="#"
                        className="py-3 block text-zinc-400 no-underline text-sm transition-colors duration-150 hover:text-white"
                      >
                        Cloud Repatriation
                      </a>
                      <a
                        href="#"
                        className="py-3 block text-zinc-400 no-underline text-sm transition-colors duration-150 hover:text-white"
                      >
                        Sovereign Cloud
                      </a>
                    </div>
                    <div className="grid grid-cols-2 gap-8 border-b border-[#272a30] last:border-b-0">
                      <a
                        href="#"
                        className="py-3 block text-white no-underline text-sm transition-colors duration-150"
                      >
                        VMware Exit
                      </a>
                      <a
                        href="#"
                        className="py-3 block text-zinc-400 no-underline text-sm transition-colors duration-150 hover:text-white"
                      >
                        CI/CD
                      </a>
                    </div>
                    <div className="grid grid-cols-2 gap-8 border-b border-[#272a30] last:border-b-0">
                      <a
                        href="#"
                        className="py-3 block text-zinc-400 no-underline text-sm transition-colors duration-150 hover:text-white"
                      >
                        AI / Machine Learning
                      </a>
                      <a
                        href="#"
                        className="py-3 block text-zinc-400 no-underline text-sm transition-colors duration-150 hover:text-white"
                      >
                        HPC
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Resources Menu */}
            <div
              ref={(el) => {
                sectionRefs.current["dropdown-resources"] = el
              }}
              style={getSectionStyle(2)}
              id="dropdown-resources"
            >
              <div className="p-8 flex gap-8" style={{ width: "860px" }}>
                <div style={{ flexGrow: 1, width: "480px" }}>
                  <span className="block text-base font-medium text-white mb-6 tracking-wide">
                    Docs
                  </span>
                  <div className="grid grid-cols-2 gap-4">
                    <a
                      href="#"
                      className="flex flex-col gap-2 p-5 border border-[#272a30] rounded-md no-underline transition-all duration-150 hover:bg-white/5 hover:border-white/10 group"
                    >
                      <div className="text-white font-medium text-sm flex items-center">
                        <span className="text-[#3bff89] font-mono font-bold mr-2 text-sm">
                          &gt;_
                        </span>{" "}
                        API
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed">
                        Reference documentation for the Oxide API
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex flex-col gap-2 p-5 border border-[#272a30] rounded-md no-underline transition-all duration-150 hover:bg-white/5 hover:border-white/10 group"
                    >
                      <div className="text-white font-medium text-sm flex items-center">
                        <span className="text-[#3bff89] font-mono font-bold mr-2 text-sm">
                          &gt;_
                        </span>{" "}
                        Guides
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed">
                        Articles about using and operating Oxide
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex flex-col gap-2 p-5 border border-[#272a30] rounded-md no-underline transition-all duration-150 hover:bg-white/5 hover:border-white/10 group"
                    >
                      <div className="text-white font-medium text-sm flex items-center">
                        <span className="text-[#3bff89] font-mono font-bold mr-2 text-sm">
                          &gt;_
                        </span>{" "}
                        CLI
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed">
                        Command-line interface to the Oxide API
                      </div>
                    </a>
                    <a
                      href="#"
                      className="flex flex-col gap-2 p-5 border border-[#272a30] rounded-md no-underline transition-all duration-150 hover:bg-white/5 hover:border-white/10 group"
                    >
                      <div className="text-white font-medium text-sm flex items-center">
                        <span
                          className="text-[#3bff89] font-mono font-bold mr-2 text-sm flex items-center"
                          style={{ marginTop: "2px" }}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            style={{ display: "inline-block" }}
                          >
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                          </svg>
                        </span>
                        Security
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed">
                        Announcements, advisories, and reporting guidelines
                      </div>
                    </a>
                  </div>
                </div>
                <div className="w-px bg-[#272a30] self-stretch -my-8"></div>
                <div style={{ width: "280px" }} className="shrink-0">
                  <span className="block text-base font-medium text-white mb-2 tracking-wide">
                    RFDs
                  </span>
                  <p className="text-xs text-zinc-400 mb-10 leading-relaxed">
                    Living documents that drive our architectural and design
                    decisions
                  </p>

                  <span className="font-mono text-[11px] text-zinc-400 tracking-widest mb-4 block uppercase">
                    Public RFDs
                  </span>

                  <div className="flex flex-col gap-6">
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      <div>The Oximeter Query Language</div>
                      <div className="font-mono text-[11px] text-zinc-400 tracking-widest mt-1.5 block uppercase">
                        RFD 463
                      </div>
                    </a>
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      <div>Storage Architecture Considerations</div>
                      <div className="font-mono text-[11px] text-zinc-400 tracking-widest mt-1.5 block uppercase">
                        RFD 60
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Company Menu */}
            <div
              ref={(el) => {
                sectionRefs.current["dropdown-company"] = el
              }}
              style={getSectionStyle(3)}
              id="dropdown-company"
            >
              <div className="p-8 flex gap-16 w-[520px]">
                <div>
                  <span className="block text-base font-medium text-white mb-6 tracking-wide">
                    Company
                  </span>
                  <div className="flex flex-col gap-4">
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      About Us
                    </a>
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      Careers
                    </a>
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      Contact
                    </a>
                  </div>
                </div>
                <div>
                  <span className="block text-base font-medium text-white mb-6 tracking-wide">
                    Press
                  </span>
                  <div className="flex flex-col gap-4">
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      THECUBE + NYSE WIRED
                    </a>
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      AI Factories - Data Centers of the Future
                    </a>
                    <a
                      href="#"
                      className="block text-zinc-400 no-underline text-sm transition-colors duration-150 whitespace-nowrap hover:text-white"
                    >
                      TechCrunch Startup Review
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
