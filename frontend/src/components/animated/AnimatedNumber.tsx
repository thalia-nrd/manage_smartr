import { EASING_QUADRATIC_OUT } from '@/constants/ui';
import { motion } from 'framer-motion';

const AnimatedNumber = ({
  value,
  duration = 0.6,
}: {
  value: number | string;
  duration?: number;
}) => {
  const digits =
    typeof value === 'string'
      ? value.split('')
      : value.toLocaleString().split('');

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const child = {
    hidden: { y: '100%' },
    visible: { y: '0%' },
  };

  return (
    <motion.div
      key={value}
      variants={container}
      initial="hidden"
      animate="visible"
      className="inline-flex overflow-hidden"
    >
      {digits.map((char, i) => (
        <motion.span
          key={i}
          variants={child}
          transition={{ duration, ease: EASING_QUADRATIC_OUT }}
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default AnimatedNumber;
