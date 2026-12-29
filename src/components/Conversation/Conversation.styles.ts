import { css, keyframes } from '@emotion/react'
import styled from '@emotion/styled'
import { LoaderCircle } from 'lucide-react'
import { colors, fontSize, fontWeight, media, radius, shadows, spacing } from '../../styles/constants'
import { ContactInfo } from '../Contact/Contact.styles'
import { alignedRow, EmptyState, ErrorMessage, IconButton, mobileOnly } from '../shared.styles'

export const Header = styled.header`
  ${alignedRow}
  padding: ${spacing.compact} ${spacing.xxl};
  background: ${colors.white};
  box-shadow: ${shadows.header};

  ${media.mobile} {
    padding: 9px ${spacing.md} 9px ${spacing.xs};
    gap: 7px;
  }
`

export const BackButton = styled(IconButton)`
  ${mobileOnly}
`

export const HeaderContact = styled(ContactInfo)`
  span { font-size: ${fontSize.small}; }
`

export const History = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  /* При появлении клавиатуры область чата сжимается сверху. Внутри потока
     сообщения идут в обычном порядке, а отсчёт прокрутки начинается снизу. */
  flex-direction: column-reverse;
`

export const EmptyChat = styled(EmptyState)`
  margin: auto;
  padding: 28px 34px;
  background: ${colors.emptyChat};
  backdrop-filter: blur(6px);
  border-radius: ${radius.card};
  gap: ${spacing.tight};
  font-size: ${fontSize.secondary};

  svg { color: ${colors.primary}; margin-bottom: ${spacing.compact}; }
  strong { font-size: ${fontSize.subtitle}; font-weight: ${fontWeight.semibold}; color: ${colors.emptyTitle}; }
`

const column = css`
  width: min(700px, 100% - 32px);
  margin-inline: auto;

  ${media.mobile} { width: calc(100% - ${spacing.xl}); }
`

export const Thread = styled.div`
  ${column}
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.tight};
  padding: ${spacing.md} 0 ${spacing.tight};

  &:empty { display: none; }
`

export const Day = styled.span`
  font-size: ${fontSize.small};
  font-weight: ${fontWeight.medium};
  background: ${colors.day};
  color: ${colors.white};
  padding: 5px ${spacing.md};
  border-radius: ${radius.day};
  align-self: center;
  margin: ${spacing.sm};
`

export const Bubble = styled.div<{ outgoing: boolean }>`
  max-width: 78%;
  padding: 9px 13px;
  line-height: 1.4;
  border-radius: ${radius.bubble};
  background: ${colors.white};
  box-shadow: ${shadows.bubble};
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  font-size: ${fontSize.body};

  ${({ outgoing }) => outgoing ? css`
    background: ${colors.outgoing};
    border-bottom-right-radius: ${radius.bubbleCorner};
    align-self: flex-end;
    --stamp-color: ${colors.outgoingTime};
  ` : css`
    border-bottom-left-radius: ${radius.bubbleCorner};
  `}

  ${media.mobile} { max-width: 88%; }
`

export const Stamp = styled.span`
  display: inline-flex;
  float: right;
  font-size: ${fontSize.timestamp};
  line-height: 15px;
  margin: ${spacing.tight} 0 -3px ${spacing.md};
  gap: ${spacing.xs};
  color: var(--stamp-color, ${colors.muted});
`

export const ComposerWrap = styled.div`
  ${column}
  margin-block: ${spacing.sm} max(${spacing.lg}, env(safe-area-inset-bottom));

  ${media.mobile} { margin-bottom: max(${spacing.compact}, env(safe-area-inset-bottom)); }
`

const composerPanel = css`
  display: flex;
  background: ${colors.white};
  border-radius: ${radius.composer};
  box-shadow: ${shadows.composer};
`

export const SendError = styled(ErrorMessage)`
  ${composerPanel}
  padding: ${spacing.compact} ${spacing.lg};
  margin-bottom: ${spacing.sm};
`

export const Composer = styled.div`
  ${composerPanel}
  align-items: flex-end;
  gap: ${spacing.compact};
  padding: ${spacing.sm} 9px ${spacing.sm} 18px;

  textarea {
    flex: 1;
    resize: none;
    padding-block: 7px;
    max-height: min(24dvh, 156px);
    line-height: 22px;
  }

  &:focus-within { box-shadow: ${shadows.composerFocus}; }
`

const spin = keyframes`
  to { transform: rotate(360deg); }
`

export const Spinner = styled(LoaderCircle)`
  animation: ${spin} 1s linear infinite;
`
