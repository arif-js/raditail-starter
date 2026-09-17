import { useState } from 'react'
import {
  AlertCircle,
  Bold,
  Check,
  ChevronDown,
  Clipboard,
  Copy,
  Italic,
  Link,
  Mail,
  MousePointerClick,
  Search,
  Trash2,
  Underline,
  User,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ScrollArea,
  ScrollBar,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  buttonVariants,
  cn,
  progressVariants,
} from 'raditail'
import type { ReactNode } from 'react'
import { Badge } from '../components/ui/badge'
import { MenuShortcut } from '../components/ui/menu-shortcut'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { useToast } from '../theme/toast-context'

const avatarImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='%237C3AED'/%3E%3Ccircle cx='48' cy='38' r='16' fill='%23fff' opacity='0.9'/%3E%3Crect x='20' y='62' width='56' height='34' rx='17' fill='%23fff' opacity='0.9'/%3E%3C/svg%3E"

const variants = ['solid', 'outline', 'ghost', 'subtle'] as const
const colorSchemes = ['default', 'primary', 'secondary', 'destructive', 'success', 'warning'] as const
const sizes = ['sm', 'md', 'lg'] as const

export function GalleryPage() {
  const { toast } = useToast()
  const [checked, setChecked] = useState(true)
  const [switchOn, setSwitchOn] = useState(true)
  const [radio, setRadio] = useState('team')
  const [single, setSingle] = useState('center')
  const [multi, setMulti] = useState<string[]>(['bold'])
  const [slider, setSlider] = useState([40])
  const [range, setRange] = useState([25, 70])
  const [collapsibleOpen, setCollapsibleOpen] = useState(false)
  const [checkboxItem, setCheckboxItem] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [lastAction, setLastAction] = useState('No actions yet')

  return (
    <>
      <PageHeader
        title="Component gallery"
        description="Every component Raditail exports, rendered with the current brand tokens. Change the palette on the Theming page and watch this whole page follow."
        actions={
          <Badge variant="subtle" colorScheme="primary">
            24 component families
          </Badge>
        }
      />

      <Showcase
        title="Button"
        description="Four variants across six color schemes and three sizes, plus loading, icon and asChild states."
      >
        <div className="space-y-6">
          {variants.map((variant) => (
            <div key={variant} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
                variant=&quot;{variant}&quot;
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {colorSchemes.map((colorScheme) => (
                  <Button key={colorScheme} variant={variant} colorScheme={colorScheme}>
                    {colorScheme}
                  </Button>
                ))}
              </div>
            </div>
          ))}

          <Separator />

          <div className="flex flex-wrap items-center gap-3">
            {sizes.map((size) => (
              <Button key={size} size={size} colorScheme="primary">
                Size {size}
              </Button>
            ))}
            <Button colorScheme="primary" isLoading>
              Loading
            </Button>
            <Button colorScheme="primary" icon={<Mail className="h-4 w-4" />}>
              Icon left
            </Button>
            <Button
              colorScheme="primary"
              variant="outline"
              icon={<ChevronDown className="h-4 w-4" />}
              iconPosition="right"
            >
              Icon right
            </Button>
            <Button disabled>Disabled</Button>
            <Button
              variant="outline"
              asChild
            >
              <a href="#/gallery">asChild anchor</a>
            </Button>
          </div>
        </div>
      </Showcase>

      <Showcase
        title="Badge & Avatar"
        description="Badge is composed here from the same tokens; Avatar ships with Raditail and handles image, initials, icon and fallback states."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {(['solid', 'subtle', 'outline'] as const).map((variant) => (
              <div key={variant} className="flex flex-wrap items-center gap-2">
                <span className="w-16 text-xs text-[var(--rt-muted-fg)]">{variant}</span>
                {colorSchemes.map((colorScheme) => (
                  <Badge key={colorScheme} variant={variant} colorScheme={colorScheme}>
                    {colorScheme}
                  </Badge>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Avatar src={avatarImage} alt="Image avatar" className="h-12 w-12">
              <AvatarImage src={avatarImage} alt="Image avatar" />
              <AvatarFallback>IM</AvatarFallback>
            </Avatar>
            <Avatar initials="AO" className="h-12 w-12" />
            <Avatar icon={<User className="h-5 w-5" />} className="h-12 w-12" />
            <Avatar fallback="Fallback" className="h-12 w-12 text-xs" />
            <Avatar initials="XL" className="h-16 w-16 text-lg" />
          </div>
        </div>
      </Showcase>

      <Showcase
        title="Input, Checkbox & Radio"
        description="Text entry with sizes, plus checkbox placement options and a radio card group."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rt-muted-fg)]" />
              <Input placeholder="Search with icon" className="pl-9" aria-label="Search with icon" />
            </div>
            {sizes.map((size) => (
              <Input key={size} size={size} placeholder={`size="${size}"`} aria-label={`Size ${size}`} />
            ))}
            <Input placeholder="Disabled" disabled aria-label="Disabled input" />
            <Input type="password" defaultValue="hunter2" aria-label="Password" />
          </div>

          <div className="space-y-5">
            {sizes.map((size) => (
              <Checkbox
                key={size}
                size={size}
                checked={checked}
                onCheckedChange={(value) => setChecked(value === true)}
                label={`size="${size}" checkbox`}
              />
            ))}
            <Checkbox label="Label on the left" placement="left" defaultChecked />
            <Checkbox label="Disabled" disabled />
            <Checkbox
              label="Without a label"
              wrapperClassName="w-fit"
              defaultChecked
            />
          </div>

          <RadioGroup value={radio} onValueChange={setRadio} className="gap-3">
            {[
              { value: 'free', label: 'Free', hint: '1 seat, community support' },
              { value: 'pro', label: 'Pro', hint: '1 seat, email support' },
              { value: 'team', label: 'Team', hint: 'Shared billing and roles' },
            ].map((option) => (
              <label
                key={option.value}
                htmlFor={`gallery-${option.value}`}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-[var(--rt-radius-md)] border p-3 transition-colors',
                  radio === option.value ? 'border-brand-500 bg-brand-500/5' : 'border-[var(--rt-border-color)]',
                )}
              >
                <RadioGroupItem id={`gallery-${option.value}`} value={option.value} />
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--rt-fg)]">{option.label}</span>
                  <span className="text-xs text-[var(--rt-muted-fg)]">{option.hint}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </div>
      </Showcase>

      <Showcase
        title="Select, Slider & Switch"
        description="Grouped select with labels and separators, single and range sliders, and switch sizes."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4">
            <Select defaultValue="us-east">
              <SelectTrigger className="w-full" aria-label="Region">
                <SelectValue placeholder="Choose a region" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Americas</SelectLabel>
                  <SelectItem value="us-east">US East</SelectItem>
                  <SelectItem value="us-west">US West</SelectItem>
                  <SelectItem value="sa-east">São Paulo</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectGroup>
                  <SelectLabel>Europe</SelectLabel>
                  <SelectItem value="eu-west">EU West</SelectItem>
                  <SelectItem value="eu-central">EU Central</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectItem value="ap-south" disabled>
                  AP South (coming soon)
                </SelectItem>
              </SelectContent>
            </Select>
            {sizes.map((size) => (
              <Select key={size}>
                <SelectTrigger size={size} className="w-full" aria-label={`${size} select`}>
                  <SelectValue placeholder={`size="${size}"`} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a">Option A</SelectItem>
                  <SelectItem value="b">Option B</SelectItem>
                </SelectContent>
              </Select>
            ))}
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Single thumb</span>
                <span className="tabular-nums text-[var(--rt-muted-fg)]">{slider[0]}</span>
              </div>
              <Slider value={slider} max={100} step={1} onValueChange={setSlider} aria-label="Single thumb slider" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Range</span>
                <span className="tabular-nums text-[var(--rt-muted-fg)]">
                  {range[0]} – {range[1]}
                </span>
              </div>
              <Slider value={range} max={100} step={5} onValueChange={setRange} aria-label="Range slider" />
            </div>
            <div className="space-y-2">
              <span className="text-sm font-medium">Disabled</span>
              <Slider defaultValue={[60]} disabled aria-label="Disabled slider" />
            </div>
          </div>

          <div className="space-y-5">
            {sizes.map((size) => (
              <div key={size} className="flex items-center justify-between">
                <span className="text-sm text-[var(--rt-muted-fg)]">size=&quot;{size}&quot;</span>
                <Switch size={size} defaultChecked aria-label={`${size} switch`} />
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--rt-muted-fg)]">Controlled</span>
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} aria-label="Controlled switch" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--rt-muted-fg)]">Disabled</span>
              <Switch disabled aria-label="Disabled switch" />
            </div>
            <p className="text-xs text-[var(--rt-muted-fg)]">
              Controlled value: <span className="font-mono">{String(switchOn)}</span>
            </p>
          </div>
        </div>
      </Showcase>

      <Showcase
        title="ToggleGroup & Tabs"
        description="Single and multiple selection groups, then tabbed panels."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-medium">type=&quot;single&quot;</p>
              <ToggleGroup
                type="single"
                value={single}
                onValueChange={(value) => value && setSingle(value)}
                aria-label="Text alignment"
                className="gap-1 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-1"
              >
                <ToggleGroupItem value="left" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  Left
                </ToggleGroupItem>
                <ToggleGroupItem value="center" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  Center
                </ToggleGroupItem>
                <ToggleGroupItem value="right" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  Right
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">type=&quot;multiple&quot;</p>
              <ToggleGroup
                type="multiple"
                value={multi}
                onValueChange={setMulti}
                aria-label="Text formatting"
                className="gap-1 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-1"
              >
                <ToggleGroupItem value="bold" aria-label="Bold" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  <Bold className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label="Italic" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  <Italic className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline" aria-label="Underline" className="data-[state=on]:bg-brand-600 data-[state=on]:text-white">
                  <Underline className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <p className="text-xs text-[var(--rt-muted-fg)]">
              Selected: <span className="font-mono">{multi.join(', ') || 'none'}</span>
            </p>
          </div>

          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
              <TabsTrigger value="api">API</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="pt-4 text-sm text-[var(--rt-muted-fg)]">
                Tabs are keyboard navigable: arrow keys move between triggers, and the panel is linked
                through <span className="font-mono text-xs">aria-controls</span>.
              </p>
            </TabsContent>
            <TabsContent value="usage">
              <pre className="mt-4 overflow-x-auto rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-4 font-mono text-xs">
{`<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>`}
              </pre>
            </TabsContent>
            <TabsContent value="api">
              <p className="pt-4 text-sm text-[var(--rt-muted-fg)]">
                Props mirror the Radix primitive, so anything the primitive supports works here too.
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </Showcase>

      <Showcase
        title="Progress, Separator & ScrollArea"
        description="Three progress sizes, both separator orientations, and scroll areas with custom scrollbars."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-5">
            {sizes.map((size, index) => (
              <div key={size} className="space-y-2">
                <div className="flex justify-between text-xs text-[var(--rt-muted-fg)]">
                  <span>size=&quot;{size}&quot;</span>
                  <span>{[35, 60, 85][index]}%</span>
                </div>
                <Progress size={size} value={[35, 60, 85][index]} />
              </div>
            ))}
            <p className="font-mono text-xs text-[var(--rt-muted-fg)]">
              progressVariants({'{ size: "lg" }'}) → {progressVariants({ size: 'lg' }).split(' ').slice(0, 3).join(' ')}…
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-[var(--rt-muted-fg)]">Horizontal</p>
            <Separator />
            <p className="text-sm text-[var(--rt-muted-fg)]">Vertical, inside a flex row</p>
            <div className="flex h-16 items-stretch gap-4">
              <span className="text-sm text-[var(--rt-muted-fg)]">Left</span>
              <Separator orientation="vertical" />
              <span className="text-sm text-[var(--rt-muted-fg)]">Right</span>
            </div>
            <Separator />
            <p className="font-mono text-xs text-[var(--rt-muted-fg)]">
              buttonVariants({'{ variant: "outline" }'})
            </p>
            <span className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>Utility class</span>
          </div>

          <div className="space-y-4">
            <ScrollArea className="h-32 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
              <ul className="space-y-2 text-sm">
                {Array.from({ length: 12 }, (_, index) => (
                  <li key={index} className="flex justify-between">
                    <span>Row {index + 1}</span>
                    <span className="text-[var(--rt-muted-fg)]">value {index * 7}</span>
                  </li>
                ))}
              </ul>
            </ScrollArea>

            <ScrollArea className="w-full rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
              <div className="flex gap-3 pb-3">
                {Array.from({ length: 10 }, (_, index) => (
                  <div
                    key={index}
                    className="flex h-20 w-32 shrink-0 items-center justify-center rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] text-sm text-[var(--rt-muted-fg)]"
                  >
                    Card {index + 1}
                  </div>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        </div>
      </Showcase>

      <Showcase
        title="Dialog, AlertDialog & Sheet"
        description="Modal surfaces: three dialog sizes, a confirmation flow, and sheets on all four sides."
      >
        <div className="flex flex-wrap items-center gap-2">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Dialog key={size}>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog {size}</Button>
              </DialogTrigger>
              <DialogContent
                size={size}
                footer={
                  <>
                    <Button variant="ghost">Close</Button>
                    <Button colorScheme="primary">Save</Button>
                  </>
                }
              >
                <DialogHeader>
                  <DialogTitle>size=&quot;{size}&quot;</DialogTitle>
                  <DialogDescription>
                    DialogContent already composes the portal and overlay, so you only render the content.
                  </DialogDescription>
                </DialogHeader>
                <p className="py-2 text-sm text-[var(--rt-muted-fg)]">
                  Content for the {size} dialog. Try pressing Escape or clicking the overlay.
                </p>
              </DialogContent>
            </Dialog>
          ))}

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">No dismiss</Button>
            </DialogTrigger>
            <DialogContent dismissable={false} showCloseButton={false} size="sm">
              <DialogHeader>
                <DialogTitle>Explicit close only</DialogTitle>
                <DialogDescription>
                  Escape and outside clicks are ignored until you press the button.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button colorScheme="primary">Got it</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button colorScheme="destructive" variant="outline" icon={<Trash2 className="h-4 w-4" />}>
                AlertDialog
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  AlertDialog has no close button: the user must choose an action, which makes it right for
                  destructive confirmations.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                <AlertDialogAction colorScheme="destructive">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="subtle">Sheet {side}</Button>
              </SheetTrigger>
              <SheetContent side={side} className="w-full sm:max-w-sm">
                <SheetHeader>
                  <SheetTitle>Sheet from the {side}</SheetTitle>
                  <SheetDescription>
                    Sheets reuse the dialog primitive with a directional slide.
                  </SheetDescription>
                </SheetHeader>
                <div className="py-4 text-sm text-[var(--rt-muted-fg)]">
                  Panels are useful for filters, detail views and mobile navigation.
                </div>
                <SheetFooter>
                  <Button variant="outline">Dismiss</Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          ))}
        </div>
      </Showcase>

      <Showcase
        title="Popover, Tooltip & HoverCard"
        description="Three layered surfaces: click-triggered popovers, hover tooltips with placements and rich hover cards."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Open popover</Button>
            </PopoverTrigger>
            <PopoverContent placement="bottom" className="w-72">
              <p className="text-sm font-semibold text-[var(--rt-fg)]">Popover content</p>
              <p className="mt-1 text-sm text-[var(--rt-muted-fg)]">
                Anchored to the trigger and collision-aware near viewport edges.
              </p>
              <Separator className="my-3" />
              <div className="flex justify-between">
                <Button variant="ghost" size="sm">
                  Dismiss
                </Button>
                <Button size="sm" colorScheme="primary">
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {(['top', 'right', 'bottom', 'left'] as const).map((placement) => (
            <Tooltip key={placement}>
              <TooltipTrigger asChild>
                <Button variant="subtle">Tooltip {placement}</Button>
              </TooltipTrigger>
              <TooltipContent content={`Placement: ${placement}`} placement={placement} />
            </Tooltip>
          ))}

          {(['default', 'primary', 'success', 'destructive'] as const).map((colorScheme) => (
            <Tooltip key={colorScheme}>
              <TooltipTrigger asChild>
                <Badge variant="outline">{colorScheme}</Badge>
              </TooltipTrigger>
              <TooltipContent colorScheme={colorScheme} content={`colorScheme="${colorScheme}"`} placement="top" />
            </Tooltip>
          ))}

          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="ghost" icon={<User className="h-4 w-4" />}>
                Hover for profile
              </Button>
            </HoverCardTrigger>
            <HoverCardContent placement="top" className="w-72">
              <div className="flex items-center gap-3">
                <Avatar initials="AO" className="h-10 w-10" />
                <div>
                  <p className="text-sm font-semibold text-[var(--rt-fg)]">Amara Okafor</p>
                  <p className="text-xs text-[var(--rt-muted-fg)]">Platform lead · Lagos</p>
                </div>
              </div>
              <Separator className="my-3" />
              <p className="text-xs text-[var(--rt-muted-fg)]">
                Hover cards open on focus too, so keyboard users get the same preview.
              </p>
            </HoverCardContent>
          </HoverCard>
        </div>
      </Showcase>

      <Showcase
        title="DropdownMenu & ContextMenu"
        description="Both APIs: the generated menuItems convenience prop, and the full composable primitive with submenus, checkbox and radio items."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pattern</TableHead>
              <TableHead>Trigger</TableHead>
              <TableHead className="text-right">Last action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="text-sm">Generated menuItems</TableCell>
              <TableCell>
                <DropdownMenu
                  trigger={
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" icon={<ChevronDown className="h-4 w-4" />} iconPosition="right">
                        Actions
                      </Button>
                    </DropdownMenuTrigger>
                  }
                  menuItems={[
                    { type: 'label', label: 'Generated items' },
                    { type: 'separator' },
                    { label: 'Duplicate', onSelect: () => setLastAction('Duplicate') },
                    { label: 'Rename', onSelect: () => setLastAction('Rename') },
                    { label: 'Archive', disabled: true },
                    { type: 'separator' },
                    { label: 'Delete', onSelect: () => setLastAction('Delete') },
                  ]}
                />
              </TableCell>
              <TableCell className="text-right text-sm text-[var(--rt-muted-fg)]">{lastAction}</TableCell>
            </TableRow>

            <TableRow>
              <TableCell className="text-sm">Composable items</TableCell>
              <TableCell>
                <DropdownMenu
                  trigger={
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" icon={<ChevronDown className="h-4 w-4" />} iconPosition="right">
                        Full API
                      </Button>
                    </DropdownMenuTrigger>
                  }
                >
                  <DropdownMenuContent alignment="left" className="w-64">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Workspace</DropdownMenuLabel>
                      <DropdownMenuItem onSelect={() => setLastAction('Open settings')}>
                        Open settings
                        <MenuShortcut>⌘,</MenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => setLastAction('Invite member')}>
                        Invite member
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem
                      checked={checkboxItem}
                      onCheckedChange={(value) => setCheckboxItem(Boolean(value))}
                    >
                      Show archived
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuRadioGroup
                      value={viewMode}
                      onValueChange={(value) => setViewMode(value)}
                    >
                      <DropdownMenuRadioItem value="grid">Grid view</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="list">List view</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="board">Board view</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem onSelect={() => setLastAction('Copy link')}>
                          <Link className="mr-2 h-4 w-4" />
                          Copy link
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => setLastAction('Copy embed')}>
                          <Clipboard className="mr-2 h-4 w-4" />
                          Copy embed
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
              <TableCell className="text-right text-sm text-[var(--rt-muted-fg)]">
                view: {viewMode}
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell className="text-sm">ContextMenu</TableCell>
              <TableCell>
                <ContextMenu>
                  <ContextMenuTrigger asChild>
                    <div className="flex h-16 w-56 cursor-context-menu items-center justify-center gap-2 rounded-[var(--rt-radius-md)] border border-dashed border-[var(--rt-border-color)] text-sm text-[var(--rt-muted-fg)]">
                      <MousePointerClick className="h-4 w-4" />
                      Right-click me
                    </div>
                  </ContextMenuTrigger>
                  <ContextMenuContent className="w-56">
                    <ContextMenuLabel inset>Row actions</ContextMenuLabel>
                    <ContextMenuSeparator />
                    <ContextMenuGroup>
                      <ContextMenuItem inset onSelect={() => setLastAction('Context: open')}>
                        Open
                        <ContextMenuShortcut>⏎</ContextMenuShortcut>
                      </ContextMenuItem>
                      <ContextMenuItem inset onSelect={() => setLastAction('Context: copy')}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                      </ContextMenuItem>
                    </ContextMenuGroup>
                    <ContextMenuSeparator />
                    <ContextMenuRadioGroup value={viewMode} onValueChange={setViewMode}>
                      <ContextMenuRadioItem value="grid">Grid</ContextMenuRadioItem>
                      <ContextMenuRadioItem value="list">List</ContextMenuRadioItem>
                    </ContextMenuRadioGroup>
                    <ContextMenuSeparator />
                    <ContextMenuSub>
                      <ContextMenuSubTrigger inset>Move to</ContextMenuSubTrigger>
                      <ContextMenuSubContent>
                        <ContextMenuItem inset onSelect={() => setLastAction('Move: archive')}>
                          Archive
                        </ContextMenuItem>
                        <ContextMenuItem inset onSelect={() => setLastAction('Move: trash')}>
                          Trash
                        </ContextMenuItem>
                      </ContextMenuSubContent>
                    </ContextMenuSub>
                    <ContextMenuSeparator />
                    <ContextMenuItem
                      inset
                      className="text-[var(--rt-destructive-color)]"
                      onSelect={() => setLastAction('Context: delete')}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              </TableCell>
              <TableCell className="text-right text-sm text-[var(--rt-muted-fg)]">
                <Check className="ml-auto h-4 w-4 text-[var(--rt-success-color)]" />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Showcase>

      <Showcase
        title="Accordion & Collapsible"
        description="Single and multiple accordion modes (animated with the preset's keyframes), plus an inline collapsible."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
              type=&quot;single&quot; collapsible
            </p>
            <Accordion type="single" collapsible defaultValue="one">
              {[
                { id: 'one', title: 'Single mode', body: 'Only one panel stays open at a time; collapsible lets you close the open one by clicking it again.' },
                { id: 'two', title: 'Keyboard support', body: 'Arrow keys move between triggers, Home and End jump to the ends of the list.' },
                { id: 'three', title: 'Animated height', body: 'The preset ships accordion-down and accordion-up keyframes that read Radix\u2019s measured content height.' },
              ].map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.title}</AccordionTrigger>
                  <AccordionContent>
                    <p className="pb-4 text-sm text-[var(--rt-muted-fg)]">{item.body}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
              type=&quot;multiple&quot;
            </p>
            <Accordion type="multiple" defaultValue={['a', 'b']}>
              <AccordionItem value="a">
                <AccordionTrigger>Multiple panels open</AccordionTrigger>
                <AccordionContent>
                  <p className="pb-4 text-sm text-[var(--rt-muted-fg)]">
                    Every panel toggles independently in multiple mode.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>Second panel</AccordionTrigger>
                <AccordionContent>
                  <p className="pb-4 text-sm text-[var(--rt-muted-fg)]">
                    Useful for settings pages where users compare sections.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen}>
              <div className="flex items-center justify-between rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-3">
                <span className="text-sm font-medium text-[var(--rt-fg)]">Collapsible details</span>
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Toggle details"
                    icon={<ChevronDown className={cn('h-4 w-4 transition-transform', collapsibleOpen && 'rotate-180')} />}
                  />
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent>
                <div className="mt-2 rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-3 text-sm text-[var(--rt-muted-fg)]">
                  Collapsible is the lower-level primitive: it gives you the open state and does not care
                  what you render as the trigger.
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </Showcase>

      <Showcase
        title="Toast"
        description="Toasts stack in the viewport, auto-dismiss, and accept an action button. Each color scheme is a variant."
      >
        <div className="flex flex-wrap gap-2">
          {colorSchemes.map((colorScheme) => (
            <Button
              key={colorScheme}
              variant="outline"
              onClick={() =>
                toast({
                  title: `Toast · ${colorScheme}`,
                  description: 'Rendered by the Raditail Toast primitives.',
                  colorScheme,
                })
              }
            >
              {colorScheme}
            </Button>
          ))}
          <Button
            colorScheme="primary"
            onClick={() =>
              toast({
                title: 'Deployment started',
                description: 'v0.2.1 is rolling out to production.',
                colorScheme: 'primary',
                action: {
                  label: 'Rollback',
                  altText: 'Roll back the deployment',
                  onClick: () => setLastAction('Rollback requested'),
                },
              })
            }
          >
            With action
          </Button>
        </div>
        <p className="mt-4 text-sm text-[var(--rt-muted-fg)]">
          A single <span className="font-mono text-xs">ToastProvider</span> and{' '}
          <span className="font-mono text-xs">ToastViewport</span> are mounted once in{' '}
          <span className="font-mono text-xs">src/theme/toast-provider.tsx</span>, which also composes{' '}
          <span className="font-mono text-xs">Toast</span>,{' '}
          <span className="font-mono text-xs">ToastTitle</span>,{' '}
          <span className="font-mono text-xs">ToastDescription</span>,{' '}
          <span className="font-mono text-xs">ToastAction</span> and{' '}
          <span className="font-mono text-xs">ToastClose</span>.
        </p>
      </Showcase>

      <Showcase
        title="TooltipProvider"
        description="Tooltips need a provider ancestor: this app wraps the shell in one, which is why the icon buttons in the topbar show help text."
      >
        <TooltipProvider delayDuration={200}>
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  Fast tooltips
                </Button>
              </TooltipTrigger>
              <TooltipContent content="delayDuration 200ms" />
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" icon={<AlertCircle className="h-4 w-4" />} aria-label="Info" />
              </TooltipTrigger>
              <TooltipContent content="Icon-only buttons should always carry a tooltip" placement="right" />
            </Tooltip>
          </div>
        </TooltipProvider>
      </Showcase>
    </>
  )
}

function Showcase({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent className="pt-5">{children}</CardContent>
    </Card>
  )
}
