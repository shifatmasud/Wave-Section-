/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { motion, useTime, useTransform, MotionValue } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';

interface WaveProps {
  color: string;
  scrollYProgress: MotionValue<number>;
}

const Wave: React.FC<WaveProps> = ({ color, scrollYProgress }) => {
  const time = useTime();
  const width = 1200;
  const height = 800;
  // Increased base height for more dramatic waves
  const initialY = 150;

  // Use scroll progress to subtly dampen the wave's amplitude.
  const amplitudeFactor = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5]);

  // Define more points with larger amplitudes and varied frequencies for a more complex curve
  const p1 = useTransform([time, amplitudeFactor], ([t, a]) => initialY + Math.sin(t / 900) * 40 * a);
  const p2 = useTransform([time, amplitudeFactor], ([t, a]) => initialY + Math.sin(t / 700 + 1) * 50 * a);
  const p3 = useTransform([time, amplitudeFactor], ([t, a]) => initialY + Math.sin(t / 500 + 2) * 35 * a);
  const p4 = useTransform([time, amplitudeFactor], ([t, a]) => initialY + Math.sin(t / 800 + 3) * 45 * a);
  const p5 = useTransform([time, amplitudeFactor], ([t, a]) => initialY + Math.sin(t / 600 + 4) * 55 * a);

  // Use the animated values to construct a more complex cubic bezier curve string.
  const d = useTransform([p1, p2, p3, p4, p5], ([v1, v2, v3, v4, v5]) => {
    return `M 0 ${v1} C ${width * 0.2} ${v2}, ${width * 0.3} ${v3}, ${width * 0.5} ${v4} S ${width * 0.8} ${v5}, ${width} ${v1} L ${width} ${height} L 0 ${height} Z`;
  });

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
      <svg
        width="1200"
        height="800"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%' }}
      >
        <motion.path d={d} fill={color} />
      </svg>
    </div>
  );
};

interface WaveSectionProps {
  children: React.ReactNode;
  backgroundColor: string;
  scrollYProgress: MotionValue<number>;
  style?: React.CSSProperties;
}

const WaveSection: React.FC<WaveSectionProps> = ({ children, backgroundColor, scrollYProgress, style }) => {
  const { theme } = useTheme();

  return (
    <section
      style={{
        width: '1200px',
        height: '800px',
        maxWidth: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        scrollSnapAlign: 'start',
        ...style,
      }}
    >
      <Wave color={backgroundColor} scrollYProgress={scrollYProgress} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          color: theme.Color.Base.Content[1],
          textAlign: 'center',
          maxWidth: '60ch',
          padding: `0 ${theme.spacing['Space.L']}`,
          // Push content down below the average wave crest
          marginTop: '150px',
        }}
      >
        {children}
      </div>
    </section>
  );
};

export default WaveSection;