'use client'

import Section from '@/components/shared/section'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { bookingSchema, BookingType } from './booking.schema'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import useWhatsApp from './hooks/useWhatsApp'
import { Loader2, CalendarDays, Clock, User, Mail, Phone, StickyNote, Stethoscope, CheckCircle2 } from 'lucide-react'
import SectionHeader from '@/components/shared/section-header'
import { data } from '../../../../../../public/data/data'

function Booking() {
    const t = useTranslations('booking')
    const sTranslation = useTranslations('services.items')

    const { sendToWhatsApp } = useWhatsApp()
    const { services } = data
    const form = useForm<BookingType>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: '',
            phone: '',
            service: '',
            date: '',
            time: '',
            note: '',
        },
    })

    const onSubmit = async (data: BookingType) => {
        sendToWhatsApp(data)
    }

    return (
        <Section id='booking' className="relative overflow-hidden">
            <div className="relative z-10 max-w-4xl mx-auto flex items-start flex-col w-full">

                {/* Section Header */}
                <SectionHeader
                    badge={t('title')}
                    title={t('title')}
                    theme="light"
                    className="mb-8 w-full flex items-start"
                />

                {/* Form Card */}
                <div className="bg-card/80 backdrop-blur-md border border-border/60 rounded-3xl shadow-2xl shadow-accent/5 p-6 sm:p-8 lg:p-10 w-full">
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-8"
                        >
                            {/* ── Personal Info ───────────────────────────────── */}
                            <div >
                                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground mb-5 pb-3 border-b border-border">
                                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground">
                                        <User size={15} />
                                    </span>
                                    {t('details.name')}
                                </h3>
                                <div className="grid md:grid-cols-2 gap-5 w-full h-full">
                                    {/* Name */}
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                                    <User size={13} className="text-foreground" />
                                                    {t('details.name')}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder={t('placeholders.name_placeholder')}
                                                        autoComplete="name"
                                                        className="h-11 bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                {form.formState.errors.name && (
                                                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                        {t(form.formState.errors.name.message as any)}
                                                    </p>
                                                )}
                                            </FormItem>
                                        )}
                                    />

                                    {/* Phone */}
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                                    <Phone size={13} className="text-foreground" />
                                                    {t('details.phone')}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="+20 100 000 0000"
                                                        autoComplete="tel"
                                                        className="h-11 bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                {form.formState.errors.phone && (
                                                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                        {t(form.formState.errors.phone.message as any)}
                                                    </p>
                                                )}
                                            </FormItem>
                                        )}
                                    />

                                    {/* Date */}
                                    <FormField
                                        control={form.control}
                                        name="date"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                                    <CalendarDays size={13} className="text-foreground" />
                                                    {t('details.date')}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="date"
                                                        className="h-11 bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                {form.formState.errors.date && (
                                                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                        {t(form.formState.errors.date.message as any)}
                                                    </p>
                                                )}
                                            </FormItem>
                                        )}
                                    />

                                    {/* Time */}
                                    <FormField
                                        control={form.control}
                                        name="time"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                                    <Clock size={13} className="text-foreground" />
                                                    {t('details.Time')}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="time"
                                                        className="h-11 bg-background border-border/70 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                {form.formState.errors.time && (
                                                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                        {t(form.formState.errors.time.message as any)}
                                                    </p>
                                                )}
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* ── Services ────────────────────────────────────── */}
                            <div>
                                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground mb-5 pb-3 border-b border-border">
                                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground">
                                        <Stethoscope size={15} />
                                    </span>
                                    {t('details.service')}
                                </h3>
                                <FormField
                                    control={form.control}
                                    name="service"
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                {services.map((s) => (
                                                    <FormField
                                                        key={s.id}
                                                        control={form.control}
                                                        name="service"
                                                        render={({ field }) => {
                                                            const isChecked = field.value?.includes(s.id)
                                                            return (
                                                                <FormItem
                                                                    className={`flex items-center gap-3 border rounded-xl p-4 leading-none cursor-pointer transition-all duration-200 ${isChecked
                                                                        ? 'border-primary/60 bg-primary/5 shadow-sm shadow-primary/10'
                                                                        : 'border-border/60 hover:border-primary/30 hover:bg-muted/40'
                                                                        }`}
                                                                >

                                                                    <FormLabel className="font-medium cursor-pointer leading-none flex-1 flex items-center gap-2">
                                                                        {isChecked && <CheckCircle2 size={14} className="text-primary shrink-0" />}
                                                                        {sTranslation(`${s.id}.title`)}
                                                                    </FormLabel>
                                                                </FormItem>
                                                            )
                                                        }}
                                                    />
                                                ))}
                                            </div>

                                            {form.formState.errors.service && (
                                                <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                    {t(form.formState.errors.service.message as any)}
                                                </p>
                                            )}
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* ── Notes ──────────────────────────────────────── */}
                            <div>
                                <h3 className="flex items-center gap-2 text-base font-semibold text-foreground mb-5 pb-3 border-b border-border">
                                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground">
                                        <StickyNote size={15} />
                                    </span>
                                    {t('details.note')}
                                </h3>
                                <FormField
                                    control={form.control}
                                    name="note"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Textarea
                                                    placeholder={t('details.note')}
                                                    className="min-h-[130px] bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all resize-none"
                                                    {...field}
                                                />
                                            </FormControl>
                                            {form.formState.errors.note && (
                                                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                                    {t(form.formState.errors.note.message as any)}
                                                </p>
                                            )}
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* ── Submit ─────────────────────────────────────── */}
                            <Button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="w-full h-13 text-base font-bold rounded-2xl bg-gradient-to-r from-accent to-secondary text-accent-foreground hover:opacity-90 shadow-lg shadow-accent/25 transition-all duration-300 hover:scale-[1.01] animate-cta-pulse"
                            >
                                {form.formState.isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        {t('loading')}
                                        <Loader2 size={18} className="animate-spin" />
                                    </span>
                                ) : (
                                    t('confirm')
                                )}
                            </Button>
                        </form>
                    </Form>
                </div>
            </div>
        </Section>
    )
}

export default Booking