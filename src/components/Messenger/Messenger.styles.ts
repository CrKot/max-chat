import styled from '@emotion/styled'
import { colors, fontSize, fontWeight, media, radius, spacing } from '../../styles/constants'
import { ContactInfo } from '../Contact/Contact.styles'
import { alignedRow, EmptyState, IconButton, LinkButton, mobileOnly, wallpaper } from '../shared.styles'

export const Layout = styled.main`
  display: grid;
  height: 100dvh;
  grid-template-columns: clamp(310px, 30vw, 390px) minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);

  ${media.mobile} { grid-template-columns: minmax(0, 1fr); }
`

export const OfflineBanner = styled.div`
  ${alignedRow}
  grid-column: 1 / -1;
  background: ${colors.warningBackground};
  color: ${colors.warning};
  font-size: ${fontSize.secondary};
  padding: ${spacing.sm} ${spacing.lg};
  justify-content: center;
  gap: ${spacing.sm};
`

const Pane = styled.section<{ visibleOnMobile: boolean }>`
  display: flex;
  flex-direction: column;
  grid-row: 2;
  min-width: 0;

  ${media.mobile} {
    display: ${({ visibleOnMobile }) => visibleOnMobile ? 'flex' : 'none'};
  }
`

export const Sidebar = styled(Pane.withComponent('aside'))`
  border-right: 1px solid ${colors.line};

  ${media.mobile} { border: 0; }
`

export const ListHeader = styled.header`
  ${alignedRow}
  padding: 17px ${spacing.listInline} ${spacing.listBlock};
  justify-content: space-between;

  h1 { font-size: ${fontSize.listTitle}; }
`

export const SearchField = styled.div`
  ${alignedRow}
  margin: 0 ${spacing.lg} ${spacing.compact};
  padding: 0 ${spacing.md};
  height: 39px;
  gap: ${spacing.sm};
  background: ${colors.searchBackground};
  color: ${colors.searchIcon};
  border-radius: ${radius.search};

  input { flex: 1; height: 100%; color: ${colors.input}; font-size: ${fontSize.body}; }
  &:focus-within { box-shadow: inset 0 0 0 1px ${colors.primary}; }
`

export const ChatList = styled.nav`
  flex: 1;
  overflow-y: auto;
`

export const EmptyList = styled(EmptyState)`
  height: 100%;
  min-height: 135px;

  svg { color: ${colors.emptyListIcon}; stroke-width: 1.65; }
`

export const CreateChatButton = styled(LinkButton)`
  ${mobileOnly}
`

export const ChatRow = styled.button`
  ${alignedRow}
  width: 100%;
  padding: ${spacing.listBlock} ${spacing.listInline};
  text-align: left;

  &:hover { background: ${colors.chatHover}; }
  &[aria-current="true"] { background: ${colors.activeChat}; }
  &:focus-visible { outline-offset: -3px; }
`

export const ChatMeta = styled.div`
  display: grid;
  align-self: stretch;
  justify-items: end;
  gap: ${spacing.xs};
  font-size: ${fontSize.caption};
  color: ${colors.muted};
`

export const UnreadCount = styled.span`
  display: grid;
  place-items: center;
  background: ${colors.primary};
  color: ${colors.white};
  border-radius: 24px;
  font-weight: ${fontWeight.semibold};
  padding-inline: 5px;
  min-width: 20px;
  height: 20px;
`

export const Account = styled.footer`
  ${alignedRow}
  border-top: 1px solid ${colors.line};
  padding: ${spacing.listBlock} ${spacing.lg} ${spacing.listBlock} ${spacing.xl};
`

export const AccountInfo = styled(ContactInfo)`
  font-size: ${fontSize.secondary};
  span { font-size: ${fontSize.small}; }
`

export const LogoutButton = styled(IconButton)`
  color: ${colors.muted};
  &:hover { color: ${colors.error}; }
`

export const LogoutActions = styled.div`
  display: flex;
  justify-content: end;
  gap: 14px;
  color: ${colors.primary};

  button { font-size: ${fontSize.body}; font-weight: ${fontWeight.semibold}; padding: ${spacing.sm}; }
`

export const ConfirmLogout = styled.button`
  color: ${colors.error};
  line-height: 1.45;
`

export const ChatPane = styled(Pane)`
  ${wallpaper}
`

export const StartScreen = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  flex: 1;
  overflow: auto;
  padding: ${spacing.xxl} ${spacing.lg};

  ${media.mobile} {
    grid-template-rows: auto 1fr;
    gap: ${spacing.md};
    padding-top: ${spacing.lg};
  }
`

export const BackToList = styled.button`
  ${mobileOnly}

  ${media.mobile} {
    justify-self: start;
    padding: ${spacing.compact} 15px;
    gap: ${spacing.tight};
    background: ${colors.white};
    border-radius: 22px;
    font-weight: ${fontWeight.medium};
  }
`
