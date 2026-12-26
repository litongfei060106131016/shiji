'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  Eye,
  ExternalLink,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  Menu,
  MousePointerClick,
  Package,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import { assetPath } from '@/lib/asset-path';
import { cn } from '@/lib/utils';
import {
  activityItems,
  adminContacts,
  adminKpis,
  adminProducts,
  adminServices,
  dailyBarData,
  initialTodos,
  lastMonthVisits,
  managedBrands,
  managedUsers,
  monthlyVisits,
  newUsersByPeriod,
  userOverview,
  visitDetails,
  type PeriodKey,
} from '@/lib/admin-data';

type MenuKey = 'home' | 'products' | 'serviceHelp' | 'contact' | 'users' | 'brands';

type MenuEntry = { key: MenuKey; label: string; icon: React.ComponentType<{ className?: string }> };

const menuItems: MenuEntry[] = [
  { key: 'home', label: '首页', icon: LayoutDashboard },
  { key: 'products', label: '产品', icon: Package },
  { key: 'serviceHelp', label: '服务帮助', icon: LifeBuoy },
  { key: 'contact', label: '联系', icon: Mail },
];

const systemMenus: MenuEntry[] = [
  { key: 'users', label: '用户管理', icon: ShieldCheck },
  { key: 'brands', label: '品牌管理', icon: Sparkles },
];

const allMenus: MenuEntry[] = [...menuItems, ...systemMenus];

const periodLabels: Record<PeriodKey, string> = {
  month: '本月',
  lastMonth: '上月',
  year: '今年',
};

const kpiIcons = {
  eye: Eye,
  users: Users,
  mouse: MousePointerClick,
  userPlus: UserPlus,
};

function VisitTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-medium text-slate-500">{label}</div>
      <div className="flex items-center gap-2 font-semibold text-slate-800">
        <span className="h-2 w-2 rounded-full bg-blue-500" />
        访问人次：<span className="text-blue-600">{payload[0].value}</span>
      </div>
      {payload[1] && (
        <div className="mt-0.5 flex items-center gap-2 text-slate-500">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          去年同期：{payload[1].value}
        </div>
      )}
    </div>
  );
}

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <div className="text-slate-500">{label} 日</div>
      <div className="font-semibold text-blue-600">访问 {payload[0].value} 人次</div>
    </div>
  );
}

export default function AdminPage() {
  const [activeMenu, setActiveMenu] = React.useState<MenuKey>('home');
  const [period, setPeriod] = React.useState<PeriodKey>('month');
  const [todos, setTodos] = React.useState(initialTodos);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [refreshTick, setRefreshTick] = React.useState(0);
  const [mounted, setMounted] = React.useState(false);
  const [visitKeyword, setVisitKeyword] = React.useState('');
  const { loggedIn, user, openLogin, logout } = useAuth();

  React.useEffect(() => setMounted(true), []);

  const currentMenu = allMenus.find((item) => item.key === activeMenu)!;
  const currentGroup = systemMenus.some((item) => item.key === activeMenu) ? '系统管理' : '工作台';
  const filteredVisits = visitDetails.filter(
    (row) =>
      !visitKeyword.trim() ||
      row.ip.includes(visitKeyword.trim()) ||
      row.region.includes(visitKeyword.trim()) ||
      row.time.includes(visitKeyword.trim())
  );
  const kpis = adminKpis[period];
  const chartData = period === 'lastMonth' ? lastMonthVisits : monthlyVisits;
  const newUsers = newUsersByPeriod[period];

  const toggleTodo = (id: string) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const renderMenu = (items: MenuEntry[]) => (
    <nav className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeMenu === item.key;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setActiveMenu(item.key);
              setSidebarOpen(false);
            }}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
              active
                ? 'bg-blue-50 text-blue-600 shadow-[inset_3px_0_0_0_#3b82f6]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <Icon className={cn('h-[18px] w-[18px]', active ? 'text-blue-600' : 'text-slate-400')} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-100 px-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assetPath('/images/logo.png')} alt="世纪源创" className="h-9 w-9 rounded-md object-contain" />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-slate-900">世纪源创</span>
          <span className="text-[10px] text-slate-400">管理后台</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="ml-auto rounded p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <div className="px-3 pb-2 text-[11px] font-medium tracking-wider text-slate-400">工作台</div>
        {renderMenu(menuItems)}

        <div className="mt-7 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-1.5 px-3 pb-2 text-[11px] font-medium tracking-wider text-slate-400">
            <Settings2 className="h-3 w-3" />
            系统管理
          </div>
          {renderMenu(systemMenus)}
        </div>

        <div className="mt-7 border-t border-slate-100 pt-5">
          <div className="px-3 pb-2 text-[11px] font-medium tracking-wider text-slate-400">快捷入口</div>
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <ExternalLink className="h-[18px] w-[18px] text-slate-400" />
            返回官网首页
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-100 p-4">
        {loggedIn ? (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
              {(user?.email || user?.phone || '管').slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-slate-800">
                {user?.email || user?.phone || '管理员'}
              </div>
              <div className="text-[11px] text-slate-400">已登录</div>
            </div>
            <button type="button" onClick={logout} title="退出登录" className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => openLogin('/admin')}
            className="w-full rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
          >
            登录管理账号
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900">
      {/* 左侧固定导航栏 */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-slate-200/80 lg:block">
        {sidebar}
      </aside>

      {/* 移动端抽屉 */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 shadow-xl">{sidebar}</aside>
        </div>
      )}

      {/* 右侧主区域 */}
      <div className="lg:pl-60">
        {/* 顶部工具栏 */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-slate-400">{currentGroup}</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
              <span className="font-semibold text-slate-800">{currentMenu.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-400 md:flex">
              <Search className="h-3.5 w-3.5" />
              <span>搜索功能或数据</span>
            </div>
            <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
              {(Object.keys(periodLabels) as PeriodKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPeriod(key)}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-medium transition-colors',
                    period === key ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  {periodLabels[key]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setRefreshTick((n) => n + 1)}
              title="刷新数据"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="通知"
              className="relative rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            <Link
              href="/"
              className="hidden items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 sm:inline-flex"
            >
              官网
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] space-y-5 p-4 sm:p-6">
          {activeMenu === 'home' && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-slate-900">工作台首页</h1>
                  <p className="mt-1 text-xs text-slate-500">
                    访问数据概览与访问人次趋势统计 · {periodLabels[period]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  同比增长 +13%
                </span>
              </div>

              {/* 四个统计卡片 */}
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {kpis.map((kpi) => {
                  const Icon = kpiIcons[kpi.icon];
                  return (
                    <div
                      key={kpi.key}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5"
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">{kpi.title}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                        {kpi.value}
                      </div>
                      <div
                        className={cn(
                          'mt-2 flex items-center gap-1 text-[11px] font-medium',
                          kpi.positive ? 'text-emerald-600' : 'text-rose-500'
                        )}
                      >
                        较上周 {kpi.delta}
                        {kpi.positive ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 核心：访问人次折线图 */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-slate-900">访问量</h2>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600">
                        同比增长 +13%
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      折线统计访问人次{period === 'lastMonth' ? '（按日）' : '（1—12 月）'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      访问人次
                    </span>
                    {period !== 'lastMonth' && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                        去年同期
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-[300px] w-full sm:h-[340px]">
                  {mounted && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                        <defs>
                          <linearGradient id="visitGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.28} />
                            <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e9edf3" strokeDasharray="3 4" vertical={false} />
                        <XAxis
                          dataKey="label"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#94a3b8', fontSize: 11 }}
                          dy={8}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#94a3b8', fontSize: 11 }}
                          domain={[0, 80]}
                          ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
                        />
                        <Tooltip content={<VisitTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="visits"
                          stroke="#3b82f6"
                          strokeWidth={2.5}
                          fill="url(#visitGradient)"
                          activeDot={{ r: 5, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
                        />
                        {period !== 'lastMonth' && (
                          <Area
                            type="monotone"
                            dataKey="lastYear"
                            stroke="#cbd5e1"
                            strokeWidth={1.5}
                            strokeDasharray="4 4"
                            fill="transparent"
                            dot={false}
                          />
                        )}
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </section>

              {/* 访问详情表格：访问 IP / 访问地区 / 访问时间 */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">访问详情</h2>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      共 {filteredVisits.length} 条访问记录 · 访问 IP / 访问地区 / 访问时间
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-400">
                    <Search className="h-3.5 w-3.5" />
                    <input
                      value={visitKeyword}
                      onChange={(e) => setVisitKeyword(e.target.value)}
                      placeholder="搜索 IP、地区或时间"
                      className="w-40 bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none sm:w-48"
                    />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/60 text-slate-500">
                        <th className="px-4 py-3 font-semibold">访问 IP</th>
                        <th className="px-4 py-3 font-semibold">访问地区</th>
                        <th className="px-4 py-3 font-semibold">访问时间</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {filteredVisits.map((row) => (
                        <tr key={`${row.ip}-${row.time}`} className="hover:bg-blue-50/30">
                          <td className="px-4 py-3 font-mono text-slate-700">{row.ip}</td>
                          <td className="px-4 py-3 text-slate-600">{row.region}</td>
                          <td className="px-4 py-3 font-mono text-slate-500">{row.time}</td>
                        </tr>
                      ))}
                      {filteredVisits.length === 0 && (
                        <tr>
                          <td colSpan={3} className="px-4 py-8 text-center text-slate-400">
                            没有匹配的访问记录
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 柱状图 + 用户概述 */}
              <div className="grid gap-4 lg:grid-cols-2">
                <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">近 9 日访问分布</h2>
                      <p className="mt-0.5 text-[11px] text-slate-400">每日访问人次对比</p>
                    </div>
                    <span className="text-[11px] text-slate-400">单位：人次</span>
                  </div>
                  <div className="h-[200px] w-full">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailyBarData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                          <CartesianGrid stroke="#eef1f6" strokeDasharray="3 4" vertical={false} />
                          <XAxis
                            dataKey="label"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            domain={[0, 210]}
                            ticks={[0, 30, 60, 90, 120, 150, 180, 210]}
                          />
                          <Tooltip content={<BarTooltip />} cursor={{ fill: '#f1f5f9' }} />
                          <Bar dataKey="value" fill="#93c5fd" radius={[4, 4, 0, 0]} maxBarSize={28} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </section>

                <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                  <div className="mb-5">
                    <h2 className="text-sm font-semibold text-slate-900">用户概述</h2>
                    <p className="mt-0.5 text-[11px] text-slate-400">比上周 +28%，我们为你创建了多个选项</p>
                  </div>
                  <div className="grid grid-cols-2 divide-y divide-slate-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {userOverview.map((item) => (
                      <div key={item.label} className="px-2 py-3 text-center first:pl-0">
                        <div className="text-2xl font-bold text-slate-900">{item.value}</div>
                        <div className="mt-1.5 text-[11px] text-slate-400">{item.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-lg bg-blue-50/60 px-4 py-3 text-xs text-blue-700">
                    当前统计图表展示示例数据，接入服务端统计接口后可直接替换为真实访问人次。
                  </div>
                </section>
              </div>

              {/* 新用户 / 动态 / 待办事项 */}
              <div className="grid gap-4 xl:grid-cols-12">
                <section className="rounded-xl border border-slate-200/80 bg-white p-5 xl:col-span-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">新用户</h2>
                      <p className="mt-0.5 text-[11px] text-slate-400">这个月新增 +30%</p>
                    </div>
                    <div className="flex rounded-md bg-slate-100 p-0.5 text-[11px]">
                      {(Object.keys(periodLabels) as PeriodKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPeriod(key)}
                          className={cn(
                            'rounded px-2 py-1 font-medium',
                            period === key ? 'bg-blue-600 text-white' : 'text-slate-500'
                          )}
                        >
                          {periodLabels[key]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400">
                          <th className="pb-2.5 font-medium">头像</th>
                          <th className="pb-2.5 font-medium">地区</th>
                          <th className="pb-2.5 font-medium">性别</th>
                          <th className="pb-2.5 font-medium">进度</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {newUsers.map((row, idx) => (
                          <tr key={row.name} className="text-slate-700">
                            <td className="py-2.5">
                              <div className="flex items-center gap-2">
                                <span
                                  className={cn(
                                    'flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white',
                                    ['bg-blue-500', 'bg-indigo-400', 'bg-sky-400', 'bg-cyan-500'][idx % 4]
                                  )}
                                >
                                  {row.name.slice(0, 1)}
                                </span>
                                <span className="font-medium">{row.name}</span>
                              </div>
                            </td>
                            <td className="py-2.5 text-slate-500">{row.region}</td>
                            <td className="py-2.5 text-slate-500">{row.gender}</td>
                            <td className="py-2.5">
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                                  <div
                                    className="h-full rounded-full bg-blue-500"
                                    style={{ width: `${row.progress}%` }}
                                  />
                                </div>
                                <span className="text-[11px] text-slate-500">{row.progress}%</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="rounded-xl border border-slate-200/80 bg-white p-5 xl:col-span-3">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-900">动态</h2>
                    <span className="text-[11px] text-slate-400">新增 +8</span>
                  </div>
                  <ul className="space-y-3.5">
                    {activityItems.map((item) => (
                      <li key={`${item.user}-${item.target}`} className="text-xs">
                        <div className="font-medium text-slate-700">
                          {item.user}{' '}
                          <span className="font-normal text-slate-400">{item.action}</span>{' '}
                          <span className="text-blue-600">{item.target}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{item.time}</div>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-xl border border-slate-200/80 bg-white p-5 xl:col-span-3">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-900">待办事项</h2>
                    <span className="text-[11px] text-slate-400">剩 {todos.filter((t) => !t.done).length} 项</span>
                  </div>
                  <ul className="space-y-3">
                    {todos.map((todo) => (
                      <li key={todo.id} className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleTodo(todo.id)}
                          className={cn(
                            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                            todo.done
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-300 bg-white hover:border-blue-500'
                          )}
                        >
                          {todo.done && <Check className="h-3 w-3" />}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div
                            className={cn(
                              'text-xs font-medium',
                              todo.done ? 'text-slate-400 line-through' : 'text-slate-700'
                            )}
                          >
                            {todo.text}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">{todo.time}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          )}

          {activeMenu === 'products' && (
            <>
              <div>
                <h1 className="text-xl font-bold text-slate-900">产品管理</h1>
                <p className="mt-1 text-xs text-slate-500">各产品访问人次与注册用户概览</p>
              </div>
              <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400">
                        <th className="pb-3 font-medium">产品名称</th>
                        <th className="pb-3 font-medium">访问人次</th>
                        <th className="pb-3 font-medium">用户数</th>
                        <th className="pb-3 font-medium">占比</th>
                        <th className="pb-3 font-medium">状态</th>
                        <th className="pb-3 font-medium">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {adminProducts.map((p) => (
                        <tr key={p.name} className="hover:bg-slate-50/60">
                          <td className="py-3 font-medium text-slate-800">{p.name}</td>
                          <td className="py-3 text-slate-600">{p.visits.toLocaleString()}</td>
                          <td className="py-3 text-slate-600">{p.users}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className="h-full rounded-full bg-blue-500"
                                  style={{ width: `${Math.round((p.visits / 1860) * 100)}%` }}
                                />
                              </div>
                              <span className="text-[11px] text-slate-500">
                                {Math.round((p.visits / 1860) * 100)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3">
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
                              {p.status}
                            </span>
                          </td>
                          <td className="py-3">
                            <Link href="/products" className="text-blue-600 hover:underline">
                              查看前台
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {activeMenu === 'serviceHelp' && (
            <>
              <div>
                <h1 className="text-xl font-bold text-slate-900">服务帮助</h1>
                <p className="mt-1 text-xs text-slate-500">服务浏览量与帮助文档统计</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {adminServices.map((s) => (
                  <div key={s.name} className="rounded-xl border border-slate-200/80 bg-white p-5">
                    <div className="flex items-start justify-between">
                      <h2 className="text-sm font-semibold text-slate-900">{s.name}</h2>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600">
                        {s.docs} 篇文档
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold text-slate-900">{s.views.toLocaleString()}</span>
                      <span className="text-xs text-slate-400">浏览人次</span>
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{ width: `${Math.round((s.views / 1240) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
                >
                  前往服务页
                </Link>
                <Link
                  href="/help"
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  前往帮助中心
                </Link>
              </div>
            </>
          )}

          {activeMenu === 'contact' && (
            <>
              <div>
                <h1 className="text-xl font-bold text-slate-900">联系与留言</h1>
                <p className="mt-1 text-xs text-slate-500">近期咨询记录与处理状态</p>
              </div>
              <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400">
                        <th className="pb-3 font-medium">姓名</th>
                        <th className="pb-3 font-medium">咨询主题</th>
                        <th className="pb-3 font-medium">渠道</th>
                        <th className="pb-3 font-medium">时间</th>
                        <th className="pb-3 font-medium">状态</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {adminContacts.map((c) => (
                        <tr key={`${c.name}-${c.subject}`} className="hover:bg-slate-50/60">
                          <td className="py-3 font-medium text-slate-800">{c.name}</td>
                          <td className="py-3 text-slate-600">{c.subject}</td>
                          <td className="py-3 text-slate-500">{c.channel}</td>
                          <td className="py-3 text-slate-400">{c.time}</td>
                          <td className="py-3">
                            <span
                              className={cn(
                                'rounded-full px-2 py-0.5 text-[11px] font-medium',
                                c.status === '已完成'
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : c.status === '处理中'
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'bg-amber-50 text-amber-600'
                              )}
                            >
                              {c.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
              >
                查看官网联系页
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}

          {activeMenu === 'users' && (
            <>
              <div>
                <h1 className="text-xl font-bold text-slate-900">用户管理</h1>
                <p className="mt-1 text-xs text-slate-500">后台账号与角色权限一览</p>
              </div>
              <section className="rounded-xl border border-slate-200/80 bg-white p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/60 text-slate-500">
                        <th className="px-4 py-3 font-semibold">姓名</th>
                        <th className="px-4 py-3 font-semibold">账号</th>
                        <th className="px-4 py-3 font-semibold">联系方式</th>
                        <th className="px-4 py-3 font-semibold">角色</th>
                        <th className="px-4 py-3 font-semibold">状态</th>
                        <th className="px-4 py-3 font-semibold">最近登录</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {managedUsers.map((u) => (
                        <tr key={u.account} className="hover:bg-blue-50/30">
                          <td className="px-4 py-3 font-medium text-slate-800">{u.name}</td>
                          <td className="px-4 py-3 font-mono text-slate-600">{u.account}</td>
                          <td className="px-4 py-3 text-slate-500">{u.contact}</td>
                          <td className="px-4 py-3 text-slate-600">{u.role}</td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                'rounded-full px-2 py-0.5 text-[11px] font-medium',
                                u.status === '启用'
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : 'bg-slate-100 text-slate-500'
                              )}
                            >
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-slate-400">{u.lastLogin}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {activeMenu === 'brands' && (
            <>
              <div>
                <h1 className="text-xl font-bold text-slate-900">品牌管理</h1>
                <p className="mt-1 text-xs text-slate-500">品牌配置与关联产品统计</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {managedBrands.map((b) => (
                  <div key={b.code} className="rounded-xl border border-slate-200/80 bg-white p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-sm font-semibold text-slate-900">{b.name}</h2>
                        <span className="mt-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                          {b.code}
                        </span>
                      </div>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[11px] font-medium',
                          b.status === '启用'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-slate-100 text-slate-500'
                        )}
                      >
                        {b.status}
                      </span>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                      <span className="text-slate-500">
                        关联产品 <strong className="text-slate-800">{b.products}</strong> 个
                      </span>
                      <span className="text-slate-400">主题：{b.theme}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
