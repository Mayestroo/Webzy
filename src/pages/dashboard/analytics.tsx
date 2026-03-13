import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Eye, 
  MousePointerClick, 
  ShoppingBag,
  Smartphone,
  Monitor,
  Tablet,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  mockDailyViews, 
  trafficSources, 
  topProducts, 
  deviceBreakdown, 
  recentVisitors,
  statsOverview 
} from "@/data/mock-analytics"

const chartConfig = {
  views: {
    label: "Page Views",
    color: "#5C6EFF",
  },
  visitors: {
    label: "Unique Visitors",
    color: "#B14FFF",
  },
  mobile: {
    label: "Mobile",
    color: "#5C6EFF",
  },
  desktop: {
    label: "Desktop",
    color: "#B14FFF",
  },
  tablet: {
    label: "Tablet",
    color: "#82ca9d",
  },
  direct: {
    label: "Direct",
    color: "#5C6EFF",
  },
  social: {
    label: "Social Media",
    color: "#B14FFF",
  },
  search: {
    label: "Search",
    color: "#3b82f6",
  },
  referral: {
    label: "Referral",
    color: "#10b981",
  },
} satisfies ChartConfig

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("30d")

  const filteredData = mockDailyViews.slice(
    period === "today" ? -1 : 
    period === "7d" ? -7 : 
    period === "30d" ? -30 : -90
  )

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">
            Track your store performance and visitor behavior.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Tabs defaultValue="30d" className="w-[400px]" onValueChange={setPeriod}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="7d">7 Days</TabsTrigger>
              <TabsTrigger value="30d">30 Days</TabsTrigger>
              <TabsTrigger value="90d">90 Days</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Page Views" 
          value={statsOverview.pageViews.value} 
          change={statsOverview.pageViews.change} 
          trend={statsOverview.pageViews.trend}
          icon={<Eye className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard 
          title="Unique Visitors" 
          value={statsOverview.uniqueVisitors.value} 
          change={statsOverview.uniqueVisitors.change} 
          trend={statsOverview.uniqueVisitors.trend}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard 
          title="Product Views" 
          value={statsOverview.productViews.value} 
          change={statsOverview.productViews.change} 
          trend={statsOverview.productViews.trend}
          icon={<ShoppingBag className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard 
          title="Order Clicks" 
          value={statsOverview.orderClicks.value} 
          change={statsOverview.orderClicks.change} 
          trend={statsOverview.orderClicks.trend}
          icon={<MousePointerClick className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Page Views Over Time */}
        <Card className="col-span-4 border-white/5 bg-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Page Views Over Time</CardTitle>
            <CardDescription>
              Daily traffic for the selected period.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <AreaChart data={filteredData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-views)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-views)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-muted/20" />
                <XAxis 
                  dataKey="date" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="views" 
                  stroke="var(--color-views)" 
                  fillOpacity={1} 
                  fill="url(#colorViews)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card className="col-span-3 border-white/5 bg-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your visitors are coming from.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={trafficSources}
                  dataKey="value"
                  nameKey="key"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {trafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {trafficSources.map((source) => (
                <div key={source.name} className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: source.fill }} />
                  <span className="text-xs font-medium">{source.name}</span>
                  <span className="text-xs text-muted-foreground">{source.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Top Products */}
        <Card className="col-span-4 border-white/5 bg-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
            <CardDescription>Most viewed products in your store.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart
                data={topProducts.slice(0, 5)}
                layout="vertical"
                margin={{ left: 40 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  fontSize={12}
                  width={150}
                />
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Bar 
                  dataKey="views" 
                  fill="var(--color-views)" 
                  radius={[0, 4, 4, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Device Breakdown */}
        <Card className="col-span-3 border-white/5 bg-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Device Breakdown</CardTitle>
            <CardDescription>Devices used to access your store.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={deviceBreakdown}
                  dataKey="value"
                  nameKey="key"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {deviceBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-4 flex flex-col gap-2">
              <DeviceItem 
                icon={<Smartphone className="h-4 w-4" />} 
                label="Mobile" 
                value="65%" 
                color="var(--color-mobile)" 
              />
              <DeviceItem 
                icon={<Monitor className="h-4 w-4" />} 
                label="Desktop" 
                value="30%" 
                color="var(--color-desktop)" 
              />
              <DeviceItem 
                icon={<Tablet className="h-4 w-4" />} 
                label="Tablet" 
                value="5%" 
                color="var(--color-tablet)" 
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Products Table */}
      <Card className="border-white/5 bg-white/5 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Product Performance</CardTitle>
          <CardDescription>Detailed metrics for your top 10 products.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-white/10">
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead className="text-right">Views</TableHead>
                <TableHead className="text-right">Order Clicks</TableHead>
                <TableHead className="text-right">Conv. Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topProducts.map((product, index) => (
                <TableRow key={product.name} className="border-white/5 hover:bg-white/5">
                  <TableCell className="font-medium">#{index + 1}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell className="text-right">{product.views.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{product.clicks}</TableCell>
                  <TableCell className="text-right">
                    <span className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-500">
                      {product.conversion}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Visitors */}
      <Card className="border-white/5 bg-white/5 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Visitors</CardTitle>
          <CardDescription>Live feed of visitor activity.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-white/10">
                <TableHead>Time</TableHead>
                <TableHead>Page Viewed</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentVisitors.map((visitor) => (
                <TableRow key={visitor.id} className="border-white/5 hover:bg-white/5">
                  <TableCell className="text-muted-foreground">{visitor.time}</TableCell>
                  <TableCell className="font-medium">{visitor.page}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {visitor.device === "Mobile" && <Smartphone className="h-3 w-3" />}
                      {visitor.device === "Desktop" && <Monitor className="h-3 w-3" />}
                      {visitor.device === "Tablet" && <Tablet className="h-3 w-3" />}
                      {visitor.device}
                    </div>
                  </TableCell>
                  <TableCell>{visitor.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ title, value, change, trend, icon }: { 
  title: string, 
  value: string, 
  change: string, 
  trend: "up" | "down",
  icon: React.ReactNode
}) {
  return (
    <Card className="border-white/5 bg-white/5 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">
          <span className={cn(
            "inline-flex items-center font-medium mr-1",
            trend === "up" ? "text-green-500" : "text-red-500"
          )}>
            {trend === "up" ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
            {change}
          </span>
          from last period
        </p>
      </CardContent>
    </Card>
  )
}

function DeviceItem({ icon, label, value, color }: { 
  icon: React.ReactNode, 
  label: string, 
  value: string,
  color: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-white/5 text-muted-foreground">
          {icon}
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold">{value}</span>
        <div className="h-1.5 w-12 rounded-full bg-white/5 overflow-hidden">
          <div 
            className="h-full rounded-full" 
            style={{ backgroundColor: color, width: value }} 
          />
        </div>
      </div>
    </div>
  )
}
