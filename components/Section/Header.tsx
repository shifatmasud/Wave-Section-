/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { useTheme } from '../../Theme.tsx';

const Header = () => {
  const { theme } = useTheme();
  return (
    <header
      style={{
        width: '1200px',
        maxWidth: '100%',
        margin: '0 auto',
        padding: `${theme.spacing['Space.XXXL']} ${theme.spacing['Space.L']}`,
        textAlign: 'center',
        color: theme.Color.Base.Content[1],
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        scrollSnapAlign: 'start',
      }}
    >
      <h1 style={{ ...theme.Type.Expressive.Display.L, margin: `0 0 ${theme.spacing['Space.M']} 0` }}>
        Animated Wave Sections
      </h1>
      <p style={{ ...theme.Type.Readable.Body.PageSubheading, color: theme.Color.Base.Content[2], maxWidth: '60ch' }}>
        A demonstration of ambient, non-distracting motion in UI design to create a more organic and engaging user experience.
      </p>
    </header>
  );
};

export default Header;