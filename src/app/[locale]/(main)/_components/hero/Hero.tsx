"use client";
import { useTranslations } from "next-intl";
import HeroTitle from "./_components/hero-title";
import HeroCTA from "./_components/hero-CTA";
import HeroImg from "./_components/hero-img";
import HeroMainBg from "./_components/hero-main-bg";
import HeroImgBg from "./_components/hero-img-bg";
import { data } from "../../../../../../public/data/data";

export default function Hero() {
    const t = useTranslations("doctor");
    const h = useTranslations("hero");
    const { img } = data.doctor
    return (
        <section className="relative min-h-[calc(100vh-110px)] w-full flex justify-center overflow-hidden bg-gradient-to-tl from-slate-900 via-slate-800 to-slate-900">
            <HeroMainBg />
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] rounded-full bg-brand-action/10 blur-[120px]" />
                <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] rounded-full bg-interactive-primary/10 blur-[120px]" />
            </div>

            <div className=" mx-autosm:px-6 relative z-10 xl:px-20 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center h-full">
                    <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-start space-y-6 sm:space-y-8">
                        <HeroTitle
                            name={t("name")}
                            title={t("title")}
                            description={t("description")}
                        />
                        <HeroCTA
                            primary={h("cta.primary")}
                            secondary={h("cta.secondary")}
                        />
                    </div>

                    <div className="order-1 lg:order-2 w-full justify-center lg:justify-end px-4 sm:px-0 relative lg:flex hidden h-full">
                        <HeroImg src={img || '/assets/images/doctor.png'} />
                        <HeroImgBg />
                    </div>
                </div>
            </div>
        </section>
    );
}
