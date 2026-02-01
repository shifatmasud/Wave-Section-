/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { useTheme } from '../../Theme.tsx';

const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer
      style={{
        width: '100%',
        padding: `${theme.spacing['Space.XXL']} 0`,
        textAlign: 'center',
        color: theme.Color.Base.Content[3],
        backgroundColor: theme.Color.Base.Surface[2],
        borderTop: `1px solid ${theme.Color.Base.Surface[3]}`,
      }}
    >
      <p style={{ ...theme.Type.Readable.Body.S, margin: 0 }}>
        Crafted with React, Framer Motion, and Gemini.
      </p>
    </footer>
  );
};

export default Footer;