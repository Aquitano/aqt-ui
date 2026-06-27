import {
  OxideHeader,
  type OxideNavItem,
} from "@/registry/new-york/items/oxide-header/components/oxide-header"
import {
  ComputeAscii,
  IndustryIcon,
  NetworkingAscii,
  SpecificationsAscii,
  StorageAscii,
} from "./oxide-art"

const productCards = [
  { label: "Compute", art: <ComputeAscii /> },
  { label: "Storage", art: <StorageAscii /> },
  { label: "Networking", art: <NetworkingAscii /> },
  { label: "Specifications", art: <SpecificationsAscii /> },
] as const

const industryLinks = [
  { label: "Finance", type: "finance" },
  { label: "Technology", type: "technology" },
  { label: "Life Sciences", type: "life" },
  { label: "Public Sector", type: "public" },
] as const

const useCaseRows = [
  ["Cloud Repatriation", "Sovereign Cloud"],
  ["VMware Exit", "CI/CD"],
  ["AI / Machine Learning", "HPC"],
] as const

const docs = [
  ["API", "Reference documentation for the Oxide API"],
  ["Guides", "Articles about using and operating Oxide"],
  ["CLI", "Command-line interface to the Oxide API"],
  ["Security", "Announcements, advisories, and reporting guidelines"],
] as const

function ProductMenu() {
  return (
    <div className="flex">
      <div className="w-[200px] shrink-0 px-4 py-5">
        <h3 className="mb-1 text-[17px] font-normal text-[var(--oxide-fg)]">
          Product
        </h3>
        <p className="mb-16 text-[15px] leading-[1.25] text-[var(--oxide-fg-muted)]">
          Cloud software and rack-level hardware designed together
        </p>
        <button className="cursor-pointer border-none bg-[var(--oxide-accent-bg)] px-3 py-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[var(--oxide-accent)] uppercase transition-colors duration-150 hover:bg-[var(--oxide-accent-bg-hover)]">
          TRY IT NOW
        </button>
      </div>

      <div className="w-px self-stretch bg-[var(--oxide-border)]" />

      <div className="grid w-[800px] grid-cols-4">
        {productCards.map(card => (
          <a
            key={card.label}
            href="#"
            className="group flex min-h-[226px] flex-col justify-between border-r border-[var(--oxide-border)] px-4 py-5 no-underline transition-colors duration-150 last:border-r-0 hover:bg-[var(--oxide-hover-subtle)]"
          >
            {card.art}
            <div className="text-[15px] font-normal text-[var(--oxide-fg)] transition-colors duration-150 group-hover:text-white">
              {card.label}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

function SolutionsMenu() {
  return (
    <div className="flex w-[680px]">
      <div className="w-[192px] shrink-0 px-4 py-5">
        <span className="mb-8 block text-[16px] font-normal text-[var(--oxide-fg)]">
          By industry
        </span>

        <div className="flex flex-col gap-3">
          {industryLinks.map(link => (
            <a
              key={link.label}
              href="#"
              className="group flex items-center gap-2 py-1 text-[15px] text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
            >
              <IndustryIcon type={link.type} />
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="w-px self-stretch bg-[var(--oxide-border)]" />

      <div className="grow px-4 py-5">
        <span className="mb-2 block text-[16px] font-normal text-[var(--oxide-fg)]">
          By use case
        </span>
        <p className="mb-10 text-[15px] leading-[1.25] text-[var(--oxide-fg-muted)]">
          See how teams are using Oxide to modernize their infrastructure
        </p>

        <div className="flex flex-col">
          {useCaseRows.map(row => (
            <div
              key={row.join("-")}
              className="grid grid-cols-2 gap-8 border-b border-[var(--oxide-border)]"
            >
              {row.map(item => (
                <a
                  key={item}
                  href="#"
                  className="block py-2.5 text-[15px] text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ResourcesMenu() {
  return (
    <div className="flex w-[860px]">
      <div className="grow px-4 py-5">
        <span className="mb-5 block text-[16px] font-normal text-[var(--oxide-fg)]">
          Docs
        </span>

        <div className="grid grid-cols-2 border-t border-l border-[var(--oxide-border)]">
          {docs.map(([title, description]) => (
            <a
              key={title}
              href="#"
              className="group flex flex-col gap-2 border-r border-b border-[var(--oxide-border)] p-4 no-underline transition-colors duration-150 hover:bg-[var(--oxide-hover-subtle)]"
            >
              <div className="flex items-center text-[15px] font-normal text-[var(--oxide-fg)]">
                <span className="mr-2 font-mono text-[13px] font-bold text-[var(--oxide-accent)]">
                  &gt;_
                </span>
                {title}
              </div>
              <div className="text-[13px] leading-[1.35] text-[var(--oxide-fg-subtle)]">
                {description}
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="w-px self-stretch bg-[var(--oxide-border)]" />

      <div className="w-[280px] shrink-0 px-4 py-5">
        <span className="mb-2 block text-[16px] font-normal text-[var(--oxide-fg)]">
          RFDs
        </span>
        <p className="mb-9 text-[15px] leading-[1.25] text-[var(--oxide-fg-muted)]">
          Living documents that drive our architectural and design decisions
        </p>

        <span className="mb-4 block font-mono text-[11px] tracking-[0.12em] text-[var(--oxide-fg-subtle)] uppercase">
          Public RFDs
        </span>

        <div className="flex flex-col gap-6">
          <a
            href="#"
            className="block text-[15px] whitespace-nowrap text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
          >
            <div>The Oximeter Query Language</div>
            <div className="mt-1.5 block font-mono text-[11px] tracking-[0.12em] text-[var(--oxide-fg-subtle)] uppercase">
              RFD 463
            </div>
          </a>

          <a
            href="#"
            className="block text-[15px] whitespace-nowrap text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
          >
            <div>Storage Architecture Considerations</div>
            <div className="mt-1.5 block font-mono text-[11px] tracking-[0.12em] text-[var(--oxide-fg-subtle)] uppercase">
              RFD 60
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

function CompanyMenu() {
  return (
    <div className="flex w-[520px]">
      <div className="w-1/2 px-4 py-5">
        <span className="mb-5 block text-[16px] font-normal text-[var(--oxide-fg)]">
          Company
        </span>

        <div className="flex flex-col gap-3">
          {["About Us", "Careers", "Contact"].map(item => (
            <a
              key={item}
              href="#"
              className="block text-[15px] whitespace-nowrap text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      <div className="w-px self-stretch bg-[var(--oxide-border)]" />

      <div className="w-1/2 px-4 py-5">
        <span className="mb-5 block text-[16px] font-normal text-[var(--oxide-fg)]">
          Press
        </span>

        <div className="flex flex-col gap-3">
          {[
            "THECUBE + NYSE WIRED",
            "AI Factories - Data Centers of the Future",
            "TechCrunch Startup Review",
          ].map(item => (
            <a
              key={item}
              href="#"
              className="block text-[15px] text-[var(--oxide-fg-muted)] no-underline transition-colors duration-150 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

const navItems: OxideNavItem[] = [
  { label: "PRODUCT", content: <ProductMenu /> },
  { label: "SOLUTIONS", content: <SolutionsMenu /> },
  { label: "RESOURCES", content: <ResourcesMenu /> },
  { label: "COMPANY", content: <CompanyMenu /> },
]

export function BasicOxideHeader() {
  return (
    <div className="min-h-[400px] w-full overflow-visible rounded-md border border-[#272a30] bg-[#0f1115]">
      <OxideHeader items={navItems} />
    </div>
  )
}
