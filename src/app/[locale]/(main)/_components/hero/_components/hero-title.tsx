"use client";

import { motion, Variants } from "framer-motion";

interface Props {
    title: string;
    name: string;
    description: string;
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
        }
    }
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: "blur(10px)"
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: [0.21, 0.47, 0.32, 0.98]
        }
    }
};

export default function HeroTitle({ title, name, description }: Props) {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
        >
            <motion.span
                variants={itemVariants}
                className="inline-block mb-6 text-md font-bold tracking-[0.01em] uppercase text-accent"
            >
                {title}
            </motion.span>
            <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-6"
            >
                {name}
            </motion.h1>
            <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium mt-12 sm:mt-14"
            >
                {description}
            </motion.p>
        </motion.div>
    );
}
