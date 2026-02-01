/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import Header from '../Section/Header.tsx';
import Footer from '../Section/Footer.tsx';
import WaveSection from '../Section/WaveSection.tsx';
import ThemeToggleButton from '../Core/ThemeToggleButton.tsx';

const WavePage = () => {
  const { theme, themeName } = useTheme();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });
  
  // Use bold Content colors for a more vibrant palette.
  const sectionColors = [
    theme.Color.Focus.Content[1],
    theme.Color.Signal.Content[1],
    theme.Color.Success.Content[1],
  ];

  // Ensure text has high contrast against the new bold backgrounds.
  const textColor = themeName === 'dark' ? theme.Color.Base.Surface[1] : theme.Color.Accent.Content[1];

  return (
    <div
      ref={containerRef}
      style={{
        height: '100dvh',
        overflowY: 'auto',
        overflowX: 'hidden',
        backgroundColor: theme.Color.Base.Surface[1],
        scrollSnapType: 'y mandatory',
        position: 'relative',
      }}
    >
      <ThemeToggleButton />
      <Header />
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <WaveSection backgroundColor={sectionColors[0]} scrollYProgress={scrollYProgress}>
          <h2 style={{ ...theme.Type.Expressive.Display.M, color: textColor, marginBottom: theme.spacing['Space.L'] }}>
            Calm & Focused
          </h2>
          <p style={{ ...theme.Type.Readable.Body.L, color: textColor, opacity: 0.9 }}>
            This section's gentle, predictable motion is designed to be soothing, creating a serene digital space that encourages concentration and reduces cognitive load.
          </p>
        </WaveSection>
        <WaveSection 
          backgroundColor={sectionColors[1]} 
          scrollYProgress={scrollYProgress} 
          style={{ marginTop: '-250px' }}
        >
           <h2 style={{ ...theme.Type.Expressive.Display.M, color: textColor, marginBottom: theme.spacing['Space.L'] }}>
            Creative & Inspired
          </h2>
          <p style={{ ...theme.Type.Readable.Body.L, color: textColor, opacity: 0.9 }}>
            With a slightly more dynamic wave, this area fosters a sense of creativity. The fluid shapes are reminiscent of natural forms, inspiring new ideas and perspectives.
          </p>
        </WaveSection>
        <WaveSection 
          backgroundColor={sectionColors[2]} 
          scrollYProgress={scrollYProgress}
          style={{ marginTop: '-250px' }}
        >
           <h2 style={{ ...theme.Type.Expressive.Display.M, color: textColor, marginBottom: theme.spacing['Space.L'] }}>
            Bold & Dynamic
          </h2>
          <p style={{ ...theme.Type.Readable.Body.L, color: textColor, opacity: 0.9 }}>
            The final section introduces a subtle energy. The motion is still ambient but carries an underlying rhythm, perfect for concluding a narrative or presenting a call to action.
          </p>
        </WaveSection>
      </main>
      <Footer />
    </div>
  );
};

export default WavePage;