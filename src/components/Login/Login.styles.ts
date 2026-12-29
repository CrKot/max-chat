import styled from '@emotion/styled'
import { colors, media, spacing } from '../../styles/constants'
import { PrimaryButton } from '../form.styles'
import { IconButton, LinkButton, wallpaper } from '../shared.styles'

export const Landing = styled.main`
  ${wallpaper}
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  min-height: 100dvh;
  padding: ${spacing.xxl} ${spacing.lg};
`

export const Logo = styled.img`
  display: block;
  margin: 0 auto 21px;

  ${media.compact} {
    width: 64px;
    height: 64px;
    margin-bottom: ${spacing.lg};
  }
`

export const HelpButton = styled(LinkButton)`
  margin: 18px 0 -7px;

  ${media.compact} { margin-top: ${spacing.md}; }
`

export const CloseButton = styled(IconButton)`
  position: absolute;
  top: ${spacing.lg};
  right: ${spacing.lg};
  &, &:hover { color: ${colors.muted}; }
`

export const ConsoleLink = PrimaryButton.withComponent('a')
