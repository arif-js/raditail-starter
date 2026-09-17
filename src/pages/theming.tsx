import { useState } from 'react'
import { Check, Contrast, Moon, Palette, RotateCcw, Sun, Wand2 } from 'lucide-react'
import {
  Avatar,
  Button,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
  cn,
} from 'raditail'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { PageHeader } from '../components/ui/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { paletteLabels, paletteSwatches, palettes, tokenStyle } from '../lib/palettes'
import type { PaletteName, RadiusName } from '../lib/palettes'
import { useTheme } from '../theme/theme-context'
import { useToast } from '../theme/toast-context'

const semanticTokenRows = [
  { token: '--rt-primary', role: 'Solid buttons, focus rings, active navigation' },
  { token: '--rt-accent', role: 'Secondary highlights and gradients' },
  { token: '--rt-background', role: 'Page and card surfaces' },
  { token: '--rt-foreground', role: 'Primary text and icons' },
  { token: '--rt-muted', role: 'Subtle fills, hover states, table stripes' },
  { token: '--rt-muted-foreground', role: 'Secondary text and placeholders' },
  { token: '--rt-border', role: 'Dividers, card outlines, input borders' },
  { token: '--rt-success', role: 'Positive deltas and confirmations' },
  { token: '--rt-warning', role: 'Pending states and warnings' },
  { token: '--rt-destructive', role: 'Destructive actions and failures' },
]

const brandShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

/** Tokens this app writes to <html>, plus the shape scale. */
const writtenTokens = [
  '--rt-primary',
  '--rt-accent',
  '--rt-ring',
  '--rt-radius-sm',
  '--rt-radius-md',
  '--rt-radius-lg',
]

export function ThemingPage() {
  const { palette, setPalette, mode, setMode, radius, setRadius, tokens } = useTheme()
  const { toast } = useToast()
  const [radiusPreview, setRadiusPreview] = useState<RadiusName>(radius)

  return (
    <>
      <PageHeader
        title="Theming"
        description="Raditail components read every visual decision from CSS variables. Change them here and watch the whole panel follow."
        actions={
          <>
            <ToggleGroup
              type="single"
              value={mode}
              onValueChange={(value) => value && setMode(value as 'light' | 'dark')}
              aria-label="Color mode"
              className="gap-1 rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] p-1"
            >
              <ToggleGroupItem
                value="light"
                className="gap-2 data-[state=on]:bg-brand-600 data-[state=on]:text-white"
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </ToggleGroupItem>
              <ToggleGroupItem
                value="dark"
                className="gap-2 data-[state=on]:bg-brand-600 data-[state=on]:text-white"
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </ToggleGroupItem>
            </ToggleGroup>
            <Button
              variant="outline"
              icon={<RotateCcw className="h-4 w-4" />}
              onClick={() => {
                setPalette('violet')
                setRadius('default')
                setMode('light')
                toast({ title: 'Theme reset', description: 'Back to the shipped defaults.' })
              }}
            >
              Reset
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Brand palette
            </CardTitle>
            <CardDescription>
              Each swatch rewrites <code className="font-mono text-xs">--brand-*</code> and the
              semantic <code className="font-mono text-xs">--rt-primary</code> tokens.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(Object.keys(paletteLabels) as PaletteName[]).map((name) => {
                const active = palette === name
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setPalette(name)}
                    aria-pressed={active}
                    className={cn(
                      'flex flex-col gap-3 rounded-[var(--rt-radius-lg)] border p-4 text-left transition-all',
                      active
                        ? 'border-brand-500 bg-brand-500/5 ring-2 ring-brand-500/40'
                        : 'border-[var(--rt-border-color)] hover:border-brand-400/60 hover:bg-[var(--rt-muted-bg)]',
                    )}
                  >
                    <span className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--rt-fg)]">{paletteLabels[name]}</span>
                      {active ? (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : null}
                    </span>
                    <span className="flex gap-1">
                      {[300, 400, 500, 600, 700].map((shade) => (
                        <span
                          key={shade}
                          className="h-5 flex-1 rounded-[var(--rt-radius-sm)]"
                          style={{ backgroundColor: `rgb(${palettes[name][shade]})` }}
                        />
                      ))}
                    </span>
                    <span className="font-mono text-xs text-[var(--rt-muted-fg)]">
                      {paletteSwatches[name].toLowerCase()} · brand-600
                    </span>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-4 w-4" />
              Radius scale
            </CardTitle>
            <CardDescription>
              Buttons, inputs, cards and menus all read{' '}
              <code className="font-mono text-xs">--rt-radius-*</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup
              value={radiusPreview}
              onValueChange={(value) => {
                const next = value as RadiusName
                setRadiusPreview(next)
                // Applied immediately: the preview and the live app stay in step.
                setRadius(next)
              }}
              className="gap-2"
            >
              {[
                { value: 'sharp' as RadiusName, label: 'Sharp', hint: '0.125rem – 0.375rem' },
                { value: 'default' as RadiusName, label: 'Default', hint: '0.375rem – 0.75rem' },
                { value: 'round' as RadiusName, label: 'Round', hint: '0.625rem – 1.25rem' },
              ].map((option) => (
                <label
                  key={option.value}
                  htmlFor={`radius-${option.value}`}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-[var(--rt-radius-md)] border p-3 transition-colors',
                    radius === option.value
                      ? 'border-brand-500 bg-brand-500/5'
                      : 'border-[var(--rt-border-color)]',
                  )}
                >
                  <RadioGroupItem id={`radius-${option.value}`} value={option.value} />
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm font-medium text-[var(--rt-fg)]">{option.label}</span>
                    <span className="font-mono text-xs text-[var(--rt-muted-fg)]">{option.hint}</span>
                  </span>
                  <span
                    className={cn(
                      'h-8 w-8 border-2 border-brand-500 bg-brand-500/20',
                      option.value === 'sharp'
                        ? 'rounded-[0.125rem]'
                        : option.value === 'round'
                          ? 'rounded-[0.875rem]'
                          : 'rounded-[0.5rem]',
                    )}
                  />
                </label>
              ))}
            </RadioGroup>

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <Button colorScheme="primary">Primary</Button>
              <Button variant="outline">Outline</Button>
              <Input placeholder="Sample input" aria-label="Sample input" />
              <div className="rounded-[var(--rt-radius-lg)] border border-[var(--rt-border-color)] p-3 text-center text-sm text-[var(--rt-muted-fg)]">
                Card corner
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Contrast className="h-4 w-4" />
              Scoped theming
            </CardTitle>
            <CardDescription>
              The same components rendered twice: light tokens on the left, dark tokens scoped to the
              right panel.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div
              className="space-y-3 rounded-[var(--rt-radius-lg)] border border-[var(--rt-border-color)] p-4"
              style={{ ...tokenStyle(palette, 'light'), backgroundColor: 'rgb(var(--rt-background))', color: 'rgb(var(--rt-foreground))' }}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">Light scope</p>
              <Button colorScheme="primary" className="w-full">
                Primary action
              </Button>
              <Input placeholder="Email address" aria-label="Email address" />
              <div className="flex items-center gap-2">
                <Badge colorScheme="success">Active</Badge>
                <Badge variant="outline">Draft</Badge>
              </div>
              <Progress value={62} size="sm" />
              <div className="flex items-center gap-2">
                <Avatar initials="AO" className="h-8 w-8" />
                <Switch defaultChecked aria-label="Sample switch" />
                <Slider defaultValue={[40]} className="flex-1" aria-label="Sample slider" />
              </div>
            </div>

            <div
              className="dark space-y-3 rounded-[var(--rt-radius-lg)] border border-[var(--rt-border-color)] p-4"
              style={{ ...tokenStyle(palette, 'dark'), backgroundColor: 'rgb(var(--rt-background))', color: 'rgb(var(--rt-foreground))' }}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">Dark scope</p>
              <Button colorScheme="primary" className="w-full">
                Primary action
              </Button>
              <Input placeholder="Email address" aria-label="Email address dark" />
              <div className="flex items-center gap-2">
                <Badge colorScheme="success">Active</Badge>
                <Badge variant="outline">Draft</Badge>
              </div>
              <Progress value={62} size="sm" />
              <div className="flex items-center gap-2">
                <Avatar initials="AO" className="h-8 w-8" />
                <Switch defaultChecked aria-label="Sample switch dark" />
                <Slider defaultValue={[40]} className="flex-1" aria-label="Sample slider dark" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Live token values</CardTitle>
            <CardDescription>
              Read straight from the provider, so what you see is exactly what is applied to{' '}
              <code className="font-mono text-xs">&lt;html&gt;</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
                Brand scale
              </p>
              <div className="flex gap-1">
                {brandShades.map((shade) => (
                  <span
                    key={shade}
                    title={`--brand-${shade}: ${tokens[`--brand-${shade}`]}`}
                    className="h-10 flex-1 rounded-[var(--rt-radius-sm)] border border-[var(--rt-border-color)]"
                    style={{ backgroundColor: `rgb(${tokens[`--brand-${shade}`]})` }}
                  />
                ))}
              </div>
              <div className="flex justify-between font-mono text-[10px] text-[var(--rt-muted-fg)]">
                <span>50</span>
                <span>500</span>
                <span>950</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-2">
              {writtenTokens.map((token) => (
                <div key={token} className="rounded-[var(--rt-radius-sm)] bg-[var(--rt-muted-bg)] p-2">
                  <dt className="font-mono text-[10px] text-[var(--rt-muted-fg)]">{token}</dt>
                  <dd className="flex items-center gap-2 font-mono text-[11px] text-[var(--rt-fg)]">
                    {token.includes('radius') ? null : (
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-[var(--rt-border-color)]"
                        style={{ backgroundColor: `rgb(${tokens[token]})` }}
                      />
                    )}
                    <span className="truncate">{tokens[token]}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <Separator />

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rt-muted-fg)]">
                Semantic tokens from raditail/theme/styles.css
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Token</TableHead>
                    <TableHead>Resolved</TableHead>
                    <TableHead>Used for</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semanticTokenRows.map((row) => (
                    <TableRow key={row.token}>
                      <TableCell className="font-mono text-xs">{row.token}</TableCell>
                      <TableCell>
                        {/* The browser resolves the variable, so the swatch tracks the theme with no JS read. */}
                        <span
                          className="block h-4 w-10 rounded-[var(--rt-radius-sm)] border border-[var(--rt-border-color)]"
                          style={{ backgroundColor: `rgb(var(${row.token}))` }}
                        />
                      </TableCell>
                      <TableCell className="text-xs text-[var(--rt-muted-fg)]">{row.role}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Wiring it into a new project</CardTitle>
          <CardDescription>Three steps: preset, content glob and one CSS import.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="tw">
            <TabsList>
              <TabsTrigger value="tw">tailwind.config.ts</TabsTrigger>
              <TabsTrigger value="css">globals.css</TabsTrigger>
              <TabsTrigger value="entry">main.tsx</TabsTrigger>
            </TabsList>
            <TabsContent value="tw">
              <pre className="overflow-x-auto rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--rt-fg)]">
{`import { raditailPreset } from 'raditail/theme'

export default {
  content: [
    './src/**/*.{ts,tsx}',
    // Component styles live in the published build.
    './node_modules/raditail/dist/**/*.{js,mjs}',
  ],
  presets: [raditailPreset],
}`}
              </pre>
            </TabsContent>
            <TabsContent value="css">
              <pre className="overflow-x-auto rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--rt-fg)]">
{`:root {
  /* Rebrand without touching component source. */
  --rt-primary: 124 58 237;
  --rt-ring: 124 58 237;
  --rt-radius-md: 0.5rem;
}

[data-theme='dark'] {
  --rt-primary: 167 139 250;
}`}
              </pre>
            </TabsContent>
            <TabsContent value="entry">
              <pre className="overflow-x-auto rounded-[var(--rt-radius-md)] bg-[var(--rt-muted-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--rt-fg)]">
{`import 'raditail/theme/styles.css'
import './index.css'

// Tokens are plain CSS variables, so this is all it takes.
root.style.setProperty('--rt-primary', '124 58 237')`}
              </pre>
            </TabsContent>
          </Tabs>

          <Separator className="my-5" />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="subtle" colorScheme="primary">
              Active palette: {paletteLabels[palette]}
            </Badge>
            <Badge variant="outline">Radius: {radius}</Badge>
            <Badge variant="outline">Mode: {mode}</Badge>
            <Button
              variant="subtle"
              size="sm"
              className="ml-auto"
              onClick={() =>
                toast({
                  title: 'Tokens copied',
                  description: 'Paste them into your global stylesheet.',
                  colorScheme: 'primary',
                })
              }
            >
              Copy token overrides
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
