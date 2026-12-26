'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { contactInfo } from '@/lib/site-data';
import { HeroBanner } from '@/components/hero-banner';

const formSchema = z.object({
  name: z.string().min(2, '请填写至少 2 个字符的称呼'),
  email: z.string().email('请输入有效的邮箱地址'),
  phone: z.string().min(6, '请填写有效的联系电话'),
  message: z.string().min(10, '请至少填写 10 个字符的需求描述'),
});

const contactCards = [
  { icon: Mail, title: '邮件地址', value: contactInfo.email, note: '发邮件时请注明您的需求', link: `mailto:${contactInfo.email}`, linkText: '写一封邮件 →' },
  { icon: Phone, title: '联系电话', value: contactInfo.phone, note: '谢绝推销', link: `tel:${contactInfo.phone.replace(/-/g, '')}`, linkText: '拨打电话 →' },
  { icon: MapPin, title: '地址', value: contactInfo.address, note: '北京市平谷区', link: '', linkText: '' },
  { icon: Clock, title: '咨询时间', value: contactInfo.hours, note: '', link: '', linkText: '' },
];

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', phone: '', message: '' },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setTimeout(() => setIsSubmitted(true), 600);
  }

  return (
    <div className="flex flex-col">
      {/* Hero：日式极简大图 Banner */}
      <HeroBanner
        badge="CONTACT US"
        title="联系我们"
        description="每个客户对我们都至关重要，您的需求是我们努力的动力！！"
        primaryButton={{ text: '发送需求', href: '#contact-form' }}
        secondaryButton={{ text: '查看帮助', href: '/help' }}
        image="/images/page-products-focus.png"
        scrollTarget="#contact-form"
        overlayClassName="bg-slate-950/40"
      />

      {/* Contact Form & Info */}
      <section id="contact-form" className="scroll-mt-20 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-bold tracking-tight">今天天气不错吗？</h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  欢迎通过以下方式与我们联系，我们会尽快回复。
                </p>
              </div>

              {contactCards.map((card) => (
                <Card key={card.title} className="p-6 border bg-background/50 backdrop-blur-sm hover:shadow-md transition-all">
                  <div className="flex items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 mr-4">
                      <card.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{card.title}</h3>
                      <p className="mt-1 text-muted-foreground">{card.value}</p>
                      {card.note && <p className="mt-1 text-sm text-muted-foreground">{card.note}</p>}
                      {card.link && (
                        <a href={card.link} className="text-primary text-sm mt-2 inline-block hover:underline">
                          {card.linkText}
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 border shadow-sm bg-background">
                {!isSubmitted ? (
                  <>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold tracking-tight">发送需求</h3>
                      <p className="mt-2 text-muted-foreground">填写下面的表单，我们会尽快与您联系。</p>
                    </div>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>称呼</FormLabel>
                                <FormControl>
                                  <Input placeholder="您的称呼" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>联系电话</FormLabel>
                                <FormControl>
                                  <Input placeholder="您的联系电话" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>邮箱</FormLabel>
                              <FormControl>
                                <Input placeholder="your@email.com" type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>需求描述</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="请描述您的院校、产品需求或遇到的问题"
                                  className="min-h-[160px]"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full">
                          <Send className="mr-2 h-4 w-4" /> 提交需求
                        </Button>
                      </form>
                    </Form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight mb-2">提交成功</h3>
                    <p className="text-muted-foreground max-w-md">
                      感谢您的留言！我们会尽快通过您留下的联系方式与您联系。
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => {
                        setIsSubmitted(false);
                        form.reset();
                      }}
                    >
                      再写一条
                    </Button>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
