import { css } from '@emotion/react'
import { colors, fontSize, media, transitionDuration } from './styles/constants'

export const globalStyles = css`
  :root {
    font-family: 'Inter Variable', system-ui, sans-serif;
    color: ${colors.text};
    font-synthesis: none;
    -webkit-font-smoothing: antialiased;
  }

  * { box-sizing: border-box; }
  body, h1, h2, p { margin: 0; }

  button, input, textarea {
    font: inherit;
    color: inherit;
    border: 0;
    padding: 0;
    background: none;
  }

  button, a {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color ${transitionDuration},
      color ${transitionDuration},
      transform ${transitionDuration};
  }

  button:disabled { cursor: default; opacity: .58; }
  button:active:not(:disabled) { transform: scale(.98); }
  :focus-visible { outline: 3px solid ${colors.focus}; outline-offset: 3px; }
  input, textarea { outline: none; min-width: 0; }
  input:focus-visible, textarea:focus-visible { outline: none; }
  ::placeholder { color: ${colors.placeholder}; opacity: 1; }
  svg { flex-shrink: 0; stroke-width: 1.85; }
  h1 { font-size: ${fontSize.title}; line-height: 1.25; letter-spacing: -.8px; }
  h2 { font-size: ${fontSize.heading}; line-height: 1.3; letter-spacing: -.55px; }

  ${media.compact} {
    h1 { font-size: ${fontSize.compactTitle}; }
  }
`
