export type PeriodKey = 'month' | 'lastMonth' | 'year';

export interface VisitPoint {
  label: string;
  visits: number;
  lastYear?: number;
}

export interface KpiItem {
  key: string;
  title: string;
  value: string;
  delta: string;
  positive: boolean;
  icon: 'eye' | 'users' | 'mouse' | 'userPlus';
}

export interface NewUserRow {
  name: string;
  region: string;
  gender: '女' | '男';
  progress: number;
}

export interface ActivityItem {
  user: string;
  action: string;
  target: string;
  time: string;
}

export interface TodoItem {
  id: string;
  text: string;
  time: string;
  done: boolean;
}

// 参考后台仪表盘示例数据；实际接入统计接口后可直接替换
export const adminKpis: Record<PeriodKey, KpiItem[]> = {
  month: [
    { key: 'total', title: '总访问次数', value: '9,120', delta: '+30%', positive: true, icon: 'eye' },
    { key: 'online', title: '在线活跃数', value: '182', delta: '+10%', positive: true, icon: 'users' },
    { key: 'clicks', title: '点击量', value: '9,520', delta: '-12%', positive: false, icon: 'mouse' },
    { key: 'newUsers', title: '新用户', value: '156', delta: '+30%', positive: true, icon: 'userPlus' },
  ],
  lastMonth: [
    { key: 'total', title: '总访问次数', value: '7,018', delta: '+18%', positive: true, icon: 'eye' },
    { key: 'online', title: '在线活跃数', value: '165', delta: '+6%', positive: true, icon: 'users' },
    { key: 'clicks', title: '点击量', value: '10,820', delta: '+9%', positive: true, icon: 'mouse' },
    { key: 'newUsers', title: '新用户', value: '120', delta: '+15%', positive: true, icon: 'userPlus' },
  ],
  year: [
    { key: 'total', title: '总访问次数', value: '108,640', delta: '+42%', positive: true, icon: 'eye' },
    { key: 'online', title: '在线活跃数', value: '318', delta: '+21%', positive: true, icon: 'users' },
    { key: 'clicks', title: '点击量', value: '126,300', delta: '+28%', positive: true, icon: 'mouse' },
    { key: 'newUsers', title: '新用户', value: '2,480', delta: '+36%', positive: true, icon: 'userPlus' },
  ],
};

// 访问人次折线图：按月统计（1-12 月）
export const monthlyVisits: VisitPoint[] = [
  { label: '1月', visits: 58, lastYear: 40 },
  { label: '2月', visits: 27, lastYear: 32 },
  { label: '3月', visits: 44, lastYear: 38 },
  { label: '4月', visits: 21, lastYear: 30 },
  { label: '5月', visits: 73, lastYear: 52 },
  { label: '6月', visits: 41, lastYear: 45 },
  { label: '7月', visits: 69, lastYear: 58 },
  { label: '8月', visits: 36, lastYear: 42 },
  { label: '9月', visits: 64, lastYear: 50 },
  { label: '10月', visits: 38, lastYear: 35 },
  { label: '11月', visits: 44, lastYear: 39 },
  { label: '12月', visits: 52, lastYear: 43 },
];

// 上月访问人次（折线图切换用）
export const lastMonthVisits: VisitPoint[] = [
  { label: '1日', visits: 34 },
  { label: '4日', visits: 46 },
  { label: '7日', visits: 28 },
  { label: '10日', visits: 55 },
  { label: '13日', visits: 41 },
  { label: '16日', visits: 62 },
  { label: '19日', visits: 37 },
  { label: '22日', visits: 51 },
  { label: '25日', visits: 44 },
  { label: '28日', visits: 58 },
  { label: '30日', visits: 49 },
];

// 近 9 日柱状图
export const dailyBarData = [
  { label: '1', value: 162 },
  { label: '2', value: 98 },
  { label: '3', value: 152 },
  { label: '4', value: 86 },
  { label: '5', value: 188 },
  { label: '6', value: 110 },
  { label: '7', value: 178 },
  { label: '8', value: 138 },
  { label: '9', value: 172 },
];

export const userOverview = [
  { value: '32k', label: '总用户量' },
  { value: '128k', label: '自动访问' },
  { value: '1.2k', label: '自动用量' },
  { value: '+5%', label: '周同比' },
];

export const newUsersByPeriod: Record<PeriodKey, NewUserRow[]> = {
  month: [
    { name: '中小鱼', region: '北京', gender: '女', progress: 60 },
    { name: '李文博', region: '上海', gender: '男', progress: 85 },
    { name: '王晓晨', region: '广东', gender: '女', progress: 42 },
    { name: '陈思远', region: '浙江', gender: '男', progress: 74 },
  ],
  lastMonth: [
    { name: '张佳宁', region: '江苏', gender: '女', progress: 92 },
    { name: '刘宇航', region: '山东', gender: '男', progress: 55 },
    { name: '赵一诺', region: '四川', gender: '女', progress: 68 },
    { name: '周明轩', region: '湖北', gender: '男', progress: 38 },
  ],
  year: [
    { name: '孙可欣', region: '北京', gender: '女', progress: 78 },
    { name: '吴泽宇', region: '福建', gender: '男', progress: 64 },
    { name: '郑雅雯', region: '河南', gender: '女', progress: 90 },
    { name: '马浩然', region: '陕西', gender: '男', progress: 47 },
  ],
};

export const activityItems: ActivityItem[] = [
  { user: '中小鱼', action: '关注了', target: '教务管理系统', time: '上午 09:30' },
  { user: '李文博', action: '查看了', target: '实习易使用指南', time: '上午 10:12' },
  { user: '王晓晨', action: '提交了', target: '校园报修反馈', time: '下午 14:25' },
  { user: '陈思远', action: '注册了', target: '管理后台账号', time: '下午 16:48' },
];

export const initialTodos: TodoItem[] = [
  { id: 't1', text: '查看今天工作内容', time: '上午 09:30', done: false },
  { id: 't2', text: '核对本月访问统计报表', time: '下午 15:00', done: false },
  { id: 't3', text: '回复用户留言与帮助反馈', time: '下午 17:30', done: false },
];

export const adminProducts = [
  { name: '教务管理系统', visits: 1860, users: 428, status: '运行中' },
  { name: '院长助手', visits: 1420, users: 315, status: '运行中' },
  { name: '实习易', visits: 1295, users: 286, status: '运行中' },
  { name: '德育管理系统', visits: 1120, users: 254, status: '运行中' },
  { name: '校园报修系统', visits: 980, users: 212, status: '运行中' },
  { name: '学生成长档案', visits: 760, users: 178, status: '运行中' },
  { name: '宿舍管理系统', visits: 640, users: 146, status: '运行中' },
  { name: '教材管理系统', visits: 525, users: 118, status: '运行中' },
];

export const adminServices = [
  { name: '数字化校园整体方案', views: 1240, docs: 12 },
  { name: '系统实施与部署', views: 980, docs: 9 },
  { name: '数据与接口对接', views: 760, docs: 7 },
  { name: '运维培训与技术支持', views: 650, docs: 15 },
];

export const adminContacts = [
  { name: '中小鱼', subject: '教务系统排课咨询', channel: '在线咨询', status: '待处理', time: '今天 09:30' },
  { name: '李文博', subject: '实习易数据导出', channel: '邮件', status: '处理中', time: '今天 10:12' },
  { name: '王晓晨', subject: '校园报修流程建议', channel: '电话', status: '已完成', time: '昨天 16:40' },
  { name: '陈思远', subject: '试用账号申请', channel: '在线咨询', status: '待处理', time: '昨天 14:05' },
];

export interface VisitDetailRow {
  ip: string;
  region: string;
  time: string;
}

export const visitDetails: VisitDetailRow[] = [
  { ip: '114.242.158.76', region: '北京市 朝阳区', time: '2026-12-27 09:32:15' },
  { ip: '116.228.91.142', region: '上海市 徐汇区', time: '2026-12-27 09:28:43' },
  { ip: '113.108.220.35', region: '广东省 广州市', time: '2026-12-27 09:21:08' },
  { ip: '115.236.171.69', region: '浙江省 杭州市', time: '2026-12-27 09:14:52' },
  { ip: '119.147.45.118', region: '广东省 深圳市', time: '2026-12-27 09:06:31' },
  { ip: '123.125.114.203', region: '北京市 海淀区', time: '2026-12-27 08:55:19' },
  { ip: '61.144.56.92', region: '广东省 佛山市', time: '2026-12-27 08:47:06' },
  { ip: '222.73.218.44', region: '上海市 浦东新区', time: '2026-12-27 08:39:27' },
  { ip: '117.136.38.171', region: '江苏省 南京市', time: '2026-12-27 08:25:50' },
  { ip: '182.140.227.15', region: '四川省 成都市', time: '2026-12-27 08:12:34' },
  { ip: '111.206.145.88', region: '北京市 丰台区', time: '2026-12-27 07:58:11' },
  { ip: '124.79.166.203', region: '山东省 济南市', time: '2026-12-27 07:41:29' },
];

export const managedUsers = [
  { name: '中小鱼', account: 'zhongxy', contact: '138****6621', role: '超级管理员', status: '启用', lastLogin: '2026-12-27 09:32' },
  { name: '李文博', account: 'liwb', contact: 'liwb@example.com', role: '管理员', status: '启用', lastLogin: '2026-12-27 09:12' },
  { name: '王晓晨', account: 'wangxc', contact: '159****3408', role: '教师', status: '启用', lastLogin: '2026-12-26 17:45' },
  { name: '陈思远', account: 'chensy', contact: 'chensy@example.com', role: '教师', status: '停用', lastLogin: '2026-12-24 14:20' },
  { name: '张佳宁', account: 'zhangjn', contact: '186****9012', role: '学生', status: '启用', lastLogin: '2026-12-26 20:08' },
];

export const managedBrands = [
  { name: '世纪源创', code: 'SJCODE', products: 10, theme: '日式极简', status: '启用' },
  { name: '教务云', code: 'JWYUN', products: 3, theme: '蓝色商务', status: '启用' },
  { name: '实习易', code: 'SHIXIYI', products: 2, theme: '清新校园', status: '启用' },
  { name: '职教数字平台', code: 'ZJPLAT', products: 4, theme: '极简白', status: '停用' },
];
