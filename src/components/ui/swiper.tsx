"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import type { ReactNode } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/effect-coverflow";

import {
    Navigation,
    Pagination,
    Autoplay,
    EffectFade,
    EffectCoverflow,
} from "swiper/modules";

interface SwiperFullProps {
    slides: ReactNode[];
    autoplay?: boolean;
    loop?: boolean;
    pagination?: boolean;
    navigation?: boolean;
    effect?: "slide" | "fade" | "coverflow";
    className?: string;
}

export default function SwiperFull({
                                       slides,
                                       autoplay = true,
                                       loop = true,
                                       pagination = true,
                                       navigation = true,
                                       effect = "slide",
                                       className = "",
                                   }: SwiperFullProps) {
    return (
        <div className={`w-full ${className}`}>
            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade, EffectCoverflow]}
                navigation={navigation}
                pagination={pagination ? { clickable: true } : false}
                autoplay={autoplay ? { delay: 3000 } : false}
                loop={loop}
                effect={effect}
                {...(effect === "coverflow"
                    ? {
                        coverflowEffect: {
                            rotate: 40,
                            stretch: 0,
                            depth: 200,
                            modifier: 1,
                            slideShadows: true,
                        },
                    }
                    : {})}
                className="rounded-2xl overflow-hidden shadow-xl"
            >
                {slides.map((item, i) => (
                    <SwiperSlide key={i}>{item}</SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
