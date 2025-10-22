import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  colors?: string[];
}

export const GradientText = ({
  children,
  className = "",
  animate = false,
  colors = ["from-blue-600", "via-purple-600", "to-pink-600"]
}: GradientTextProps) => {
  const gradientClass = `bg-gradient-to-r ${colors.join(" ")}`;

  if (animate) {
    return (
      <motion.span
        className={`bg-clip-text text-transparent ${gradientClass} ${className}`}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% auto",
        }}
      >
        {children}
      </motion.span>
    );
  }

  return (
    <span className={`bg-clip-text text-transparent ${gradientClass} ${className}`}>
      {children}
    </span>
  );
};

export const ShimmerText = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent bg-clip-text text-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 1,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.span>
      <span>{children}</span>
    </motion.span>
  );
};

