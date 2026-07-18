import type { Variants } from "framer-motion";

export const buttonVariants: Variants = {
  initial: { scale: 1 },
  hover: { 
    scale: 1.05,
    y: -2,
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { 
    scale: 0.95,
    y: 0,
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    transition: { type: "spring", stiffness: 400, damping: 15 }
  }
};

export const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export const resultVariants: Variants = {
  initial: { scale: 1 },
  calculated: {
    scale: [0.95, 1.08, 1],
    textShadow: ["0 0 0px rgba(0,210,255,0)", "0 0 20px rgba(0,210,255,0.8)", "0 0 5px rgba(0,210,255,0.3)"],
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const drawerVariants: Variants = {
  hidden: { x: "100%", opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
  exit: { 
    x: "100%", 
    opacity: 0,
    transition: { ease: "easeInOut", duration: 0.3 }
  }
};
