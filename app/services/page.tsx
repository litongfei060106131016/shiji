import { Palette, Code2, Settings2, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { ServiceCard, ServicesGrid } from '@/components/ui/service-card';
import { HeroBanner } from '@/components/hero-banner';
import { StatsSection } from '@/components/ui/stats-section';
import { CTASection } from '@/components/ui/cta-section';
import { services } from '@/lib/site-data';

const serviceIcons: Record<string, React.ReactNode> = {
  palette: <Palette className="h-6 w-6" />,
  code: <Code2 className="h-6 w-6" />,
  settings: <Settings2 className="h-6 w-6" />,
  graduation: <GraduationCap className="h-6 w-6" />,
};

const stats = [
  { value: '10', label: '款数字化产品' },
  { value: '4', label: '项专业服务' },
  { value: 'WEB+手机', label: '多端协同' },
  { value: '免费', label: '部署 · 调试 · 备份' },
];

const process = [
  { title: '需求沟通', body: '随时与我们的产品经理沟通，明确院校的定制化需求。' },
  { title: '定制设计', body: '由 UI、前端设计师为产品量身打造符合需求的外观皮肤。' },
  { title: '开发与部署', body: '按需求定制开发，并提供免费部署、调试与备份服务。' },
  { title: '培训与运维', body: '为每个用户提供使用前培训，合约期内免费系统升级。' },
];

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* Hero Section：日式极简大图 Banner */}
      <HeroBanner
        badge="OUR SERVERS"
        title="我们的服务"
        description="定制设计、定制开发、运维服务与用户培训，为院校信息化提供完整支撑。"
        primaryButton={{ text: '查看服务', href: '#service-list' }}
        secondaryButton={{ text: '联系我们', href: '/contact' }}
        image="/images/page-products-focus.png"
        scrollTarget="#service-list"
        overlayClassName="bg-slate-950/40"
      />

      {/* Services Grid */}
      <section id="service-list" className="scroll-mt-20 bg-muted/50 pb-10">
        <div className="container mx-auto px-4">
          <ServicesGrid title="服务内容" description="从定制设计到用户培训，为院校信息化提供完整支撑。">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={serviceIcons[service.icon]}
              />
            ))}
          </ServicesGrid>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">服务流程</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              从沟通到交付，每一个环节都围绕院校的实际使用场景展开。
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div key={step.title} className="bg-background rounded-lg border p-6 shadow-sm">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-4 font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection stats={stats} />

      <CTASection
        icon={<Sparkles className="h-12 w-12 text-primary" />}
        heading="想了解更多服务细节？"
        description="欢迎与我们联系，我们会根据您的需求提供具体的方案说明。"
        badgeText="定制设计与开发"
        primaryButton={{
          text: '联系我们',
          url: '/contact',
          icon: <ArrowRight className="h-4 w-4" />,
        }}
        secondaryButton={{ text: '查看产品', url: '/products' }}
      />
    </div>
  );
}
