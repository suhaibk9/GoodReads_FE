import {
  domAnimation,
  LazyMotion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as Motion from "motion/react-m";
import { Fragment, useRef } from "react";

export const MotionProvider = ({ children }) => (
  <LazyMotion features={domAnimation}>{children}</LazyMotion>
);

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.44, 1]);
  return <Motion.span style={{ opacity }}>{children}</Motion.span>;
};

// Lights a sentence up word by word as it scrolls through the screen.
export const ScrollWords = ({ children }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });
  const words = children.split(" ");

  return (
    <p ref={ref}>
      {reduced
        ? children
        : words.map((word, index) => (
            <Fragment key={index}>
              <Word
                progress={scrollYProgress}
                range={[index / words.length, (index + 1) / words.length]}
              >
                {word}
              </Word>{" "}
            </Fragment>
          ))}
    </p>
  );
};

// Scrolls away slower than the page beside it.
export const Drift = ({ children, className }) => {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduced ? 0 : 180]);
  return (
    <Motion.div style={{ y }} className={className}>
      {children}
    </Motion.div>
  );
};
