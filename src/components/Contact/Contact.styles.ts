import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { colors, fontSize, fontWeight, gradients, media, radius, spacing } from '../../styles/constants'

export const AvatarCircle = styled.span<{ avatarColor: string; inHeader?: boolean }>`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  background-color: ${({ avatarColor }) => avatarColor};
  background-image: ${gradients.avatar};
  border-radius: ${radius.circle};
  color: ${colors.white};
  font-weight: ${fontWeight.semibold};
  font-size: ${fontSize.control};

  ${({ inHeader }) => inHeader && css`
    width: 42px;
    height: 42px;

    ${media.mobile} {
      margin-right: ${spacing.xs};
      width: 38px;
      height: 38px;
    }
  `}
`

export const ContactInfo = styled.div`
  display: grid;
  flex: 1;
  min-width: 0;
  gap: ${spacing.xs};
  font-size: ${fontSize.body};

  strong, span { text-overflow: ellipsis; white-space: nowrap; overflow: hidden; }
  strong { font-weight: ${fontWeight.semibold}; }
  span { font-size: ${fontSize.secondary}; color: ${colors.muted}; }
  b { color: ${colors.error}; font-weight: ${fontWeight.medium}; }
`
