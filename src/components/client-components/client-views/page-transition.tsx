"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface PageTransitionProps {
    children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1], // custom cubic-bezier for smoother easing
                delay: 0.1, // slight delay for more polished feel
            }}
        >
            {children}
        </motion.div>
    )
}
