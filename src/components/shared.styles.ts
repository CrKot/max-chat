import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { colors, fontSize, fontWeight, gradients, media, radius, sizes, spacing } from '../styles/constants'

export const wallpaper = css`
  background: ${gradients.wallpaper};
  isolation: isolate;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('/space.svg') center / 360px repeat;
    opacity: .32;
    z-index: -1;
  }
`

export const alignedRow = css`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`

export const mobileOnly = css`
  display: none;

  ${media.mobile} {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`

export const IconButton = styled.button`
  display: inline-grid;
  place-items: center;
  width: ${sizes.iconButton};
  height: ${sizes.iconButton};
  border-radius: ${radius.circle};
  flex-shrink: 0;

  &:hover { background: ${colors.iconHoverBackground}; color: ${colors.iconHover}; }
`

export const RoundButton = styled(IconButton)`
  background: ${colors.primary};
  color: ${colors.white};
  width: ${sizes.roundButton};
  height: ${sizes.roundButton};

  &:hover:not(:disabled) { background: ${colors.roundHover}; color: ${colors.white}; }
  &:disabled { background: ${colors.disabled}; }
  svg { stroke-width: 2.2; }
`

export const LinkButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px;
  color: ${colors.link};
  font-size: ${fontSize.secondary};
  font-weight: ${fontWeight.medium};

  &:hover { color: ${colors.linkHover}; }
`

export const ErrorMessage = styled.p`
  color: ${colors.error};
  font-size: ${fontSize.secondary};
  line-height: 1.45;
`

export const Dialog = styled.dialog`
  width: min(420px, 100% - 32px);
  padding: 30px;
  text-align: left;
  border: 0;
  border-radius: ${radius.dialog};
  color: inherit;
  font-size: ${fontSize.body};
  line-height: 1.5;

  &::backdrop { background: ${colors.backdrop}; }
  h2 { margin-right: 28px; }
  ol { padding-left: 22px; }
  li { margin-bottom: ${spacing.compact}; }
  p { margin: 14px 0 22px; color: ${colors.muted}; }
`

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.md};
  font-size: ${fontSize.body};
  color: ${colors.muted};
  text-align: center;
`
