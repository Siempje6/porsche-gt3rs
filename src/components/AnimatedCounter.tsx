"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
    target: number;
    duraction?: number;
    decimals?: number;
    suffix?: string;
    prefix?: string;
}