import styled from '@emotion/styled'
import { colors, media, radius, spacing } from '../../styles/constants'
import { Panel } from '../form.styles'

export const NewChatPanel = styled(Panel)`
  margin: auto;
  width: min(100%, 400px);
  padding-bottom: 36px;

  ${media.mobile} { padding-bottom: 26px; }
`

export const NewChatIcon = styled.span`
  display: inline-grid;
  place-items: center;
  width: 74px;
  height: 74px;
  border-radius: ${radius.circle};
  background: ${colors.newChatIconBackground};
  color: ${colors.primary};
  margin-bottom: ${spacing.xl};
`
