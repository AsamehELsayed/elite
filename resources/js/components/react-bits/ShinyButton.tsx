import { motion, type HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface ShinyButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  className?: string;
}

export const ShinyButton = ({ children, className = "", ...props }: ShinyButtonProps) => {
  return (
    <motion.button
      {...props}
      className={`relative overflow-hidden rounded-lg font-medium transition-all ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        variants={{
          hover: {
            x: ["0%", "200%"],
          },
        }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
        }}
        style={{
          width: "50%",
          transform: "translateX(-100%)",
        }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export const PulseButton = ({ children, className = "", ...props }: ShinyButtonProps) => {
  return (
    <motion.button
      {...props}
      className={`relative rounded-lg font-medium ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 rounded-lg bg-primary/20"
        variants={{
          hover: {
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          },
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
        }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

