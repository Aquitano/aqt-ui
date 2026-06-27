import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { Loader2Icon, Maximize2Icon, XIcon } from "lucide-react"
import { lazy, Suspense, type ReactNode } from "react"

export type Demo =
  | "action-button/basic"
  | "action-button/default"
  | "action-button/error"
  | "action-button/require-are-you-sure"
  | "loading-swap/basic"
  | "loading-swap/large-component"
  | "multi-select/basic"
  | "multi-select/customize-badges"
  | "multi-select/form"
  | "multi-select/overflow-behavior"
  | "multi-select/search-configuration"
  | "multi-select/selection-mode"
  | "number-input/basic"
  | "number-input/input-group"
  | "number-input/form"
  | "password-input/basic"
  | "password-input/form"
  | "password-input/password-strength"
  | "oxide-header/basic"

// Per-demo overrides for previews that overflow the default box; `content` also applies in the dialog.
type PreviewLayout = { card?: string; content?: string }
const previewLayouts: Partial<Record<Demo, PreviewLayout>> = {
  "oxide-header/basic": {
    card: "h-[520px] overflow-x-auto",
    content: "items-start justify-start p-0",
  },
}

const previewFallback = <Loader2Icon className="size-16 animate-spin" />

export function CodePreviewInternal({
  demo,
  children,
}: {
  demo: Demo
  children: ReactNode
}) {
  const componentName = demo.split("/")[0]
  const Component = getComponent(componentName, demo.split("/")[1])
  const layout = previewLayouts[demo]

  return (
    <Tabs defaultValue="preview" className="not-content">
      <div className="relative">
        <TabsList className="w-full">
          <TabsTrigger value="preview" className="flex-grow-0">
            Preview
          </TabsTrigger>
          <TabsTrigger value="code" className="flex-grow-0">
            Code
          </TabsTrigger>
        </TabsList>
        <FullscreenPreview
          Component={Component}
          name={componentName}
          contentClassName={layout?.content}
        />
      </div>
      <Card
        className={cn(
          "no-scrollbar h-[450px] overflow-y-auto rounded-lg bg-transparent p-0",
          layout?.card,
        )}
      >
        <CardContent className="h-full p-0">
          <TabsContent
            value="preview"
            className={cn(
              "flex h-full items-center justify-center p-4",
              layout?.content,
            )}
          >
            <Suspense fallback={previewFallback}>
              {/* eslint-disable-next-line react-hooks/static-components */}
              <Component />
            </Suspense>
          </TabsContent>
          <TabsContent value="code" className="h-full">
            {children}
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  )
}

function FullscreenPreview({
  Component,
  name,
  contentClassName,
}: {
  Component: ReturnType<typeof getComponent>
  name: string
  contentClassName?: string
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Open preview fullscreen"
          className="absolute top-1/2 right-1 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Maximize2Icon className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="flex h-[90vh] w-[95vw] max-w-[95vw] flex-col gap-0 overflow-hidden p-0 sm:max-w-[95vw]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b bg-muted/30 px-4 py-2.5">
          <div className="flex items-baseline gap-2">
            <DialogTitle className="text-sm font-medium">Preview</DialogTitle>
            <span className="text-sm text-muted-foreground capitalize">
              {name.replace(/-/g, " ")}
            </span>
          </div>
          <DialogClose asChild>
            <Button variant="outline" size="sm">
              <XIcon />
              Close
            </Button>
          </DialogClose>
        </div>
        <div
          className={cn(
            "flex flex-1 items-center justify-center overflow-auto p-6",
            contentClassName,
          )}
        >
          <Suspense fallback={previewFallback}>
            {/* eslint-disable-next-line react-hooks/static-components */}
            <Component />
          </Suspense>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function getComponent(component: string, demo: string) {
  return lazy(async () => {
    const module = await import(
      `../../../registry/new-york/examples/${component}/${demo}.tsx`
    )
    const namedExport = Object.keys(module).find(
      key => typeof module[key] === "function",
    )
    return {
      default:
        module.default ?? (namedExport ? module[namedExport] : undefined),
    }
  })
}
