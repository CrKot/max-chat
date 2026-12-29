export const colors = {
  white: '#fff',
  text: '#141d2e',
  muted: '#647286',
  line: '#e6ebf0',
  error: '#c83043',
  primary: '#0878f8',
  primaryHover: '#006de6',
  roundHover: '#036de5',
  disabled: '#adc5e2',
  link: '#066fe7',
  linkHover: '#0053af',
  focus: '#0968cd',
  iconHover: '#24344e',
  iconHoverBackground: '#849ab01a',
  backdrop: '#0c19384f',
  panelBorder: '#ffffffba',

  input: '#171f2d',
  placeholder: '#8a97a9',
  fieldIcon: '#8290a4',
  fieldBorder: '#dce4ec',
  fieldBackground: '#f7f9fc',
  searchIcon: '#8593a6',
  searchBackground: '#f0f3f6',

  warning: '#885011',
  warningBackground: '#fff1d7',
  newChatIconBackground: '#e4f1ff',
  emptyListIcon: '#b7c3d2',
  chatHover: '#f6f8fb',
  activeChat: '#e6f2ff',
  emptyChat: '#ffffffcf',
  emptyTitle: '#142338',
  day: '#20497457',
  outgoing: '#dbf1ff',
  outgoingTime: '#2568a5',
  avatars: ['#7a7be8', '#499eed', '#eb9066', '#47bba0', '#bb7cdb', '#eb7295'],
} as const

export const gradients = {
  wallpaper: 'linear-gradient(28deg, #97e3dd, #92ccf9 52%, #8abaff)',
  panel: 'linear-gradient(155deg, #f3faff, #fff 58%)',
  avatar: 'linear-gradient(#ffffff26, transparent)',
} as const

export const shadows = {
  panel: '0 16px 52px #205da824, 0 2px 6px #245e8c0a',
  fieldFocus: '0 0 0 3px #0878f81a',
  header: '0 1px 3px #074f8e12',
  bubble: '0 1px 2px #19587f1a',
  composer: '0 1px 4px #114b7221',
  composerFocus: '0 0 0 2px #3882cd54',
} as const

export const spacing = {
  xs: '4px',
  tight: '6px',
  sm: '8px',
  compact: '10px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  xxl: '24px',
  listInline: '18px',
  listBlock: '13px',
} as const

export const fontSize = {
  timestamp: '11px',
  caption: '12px',
  small: '13px',
  secondary: '14px',
  body: '15px',
  control: '16px',
  subtitle: '17px',
  heading: '22px',
  listTitle: '25px',
  compactTitle: '26px',
  title: '28px',
} as const

export const fontWeight = {
  medium: 500,
  label: 550,
  semibold: 600,
} as const

export const radius = {
  search: '12px',
  control: '14px',
  day: '16px',
  bubble: '17px',
  bubbleCorner: '5px',
  composer: '18px',
  card: '22px',
  dialog: '24px',
  panel: '30px',
  circle: '50%',
} as const

export const sizes = {
  controlHeight: '52px',
  iconButton: '40px',
  roundButton: '36px',
} as const

export const transitionDuration = '.15s'

export const media = {
  mobile: '@media (max-width: 740px)',
  compact: '@media (max-width: 480px), (max-height: 640px)',
  narrow: '@media (max-width: 370px)',
} as const
