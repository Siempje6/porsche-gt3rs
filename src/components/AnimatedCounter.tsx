"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
    target: number;
    duration?: number;
    decimals?: number;
    suffix?: string;
    prefix?: string;
}

export default function AnimatedCounter({
    target,
    duration = 2,
    decimals = 0,
    suffix = "",
    prefix = "",

}: AnimatedCounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (!isInView || hasAnimated.current) return;
        hasAnimated.current = true;
    
        const startTime = Date.now();
        const durationMs = duration * 1000;
    
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
    
          // Ease-out curve voor een mooi afremeffect
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(eased * target);
    
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(target);
          }
        };
    
        requestAnimationFrame(animate);
      }, [isInView, target, duration]);
    
      return (
        <span ref={ref}>
          {prefix}
          {count.toFixed(decimals)}
          {suffix}
        </span>
      );
    }