import styled from '@emotion/styled'
import {
  colors, fontSize, fontWeight, gradients, media, radius, shadows, sizes, spacing, transitionDuration,
} from '../styles/constants'

export const Panel = styled.section`
  width: min(100%, 432px);
  text-align: center;
  background: ${gradients.panel};
  border: 1px solid ${colors.panelBorder};
  border-radius: ${radius.panel};
  padding: 38px 38px 30px;
  box-shadow: ${shadows.panel};

  > p {
    line-height: 1.5;
    color: ${colors.muted};
    font-size: ${fontSize.body};
    margin-top: 7px;
  }

  ${media.compact} {
    padding: 28px 22px 22px;
    border-radius: ${radius.dialog};
    > p { font-size: ${fontSize.secondary}; }
  }

  ${media.narrow} {
    padding-inline: ${spacing.lg};
    > p { font-size: ${fontSize.small}; }
  }
`

export const Fields = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.xl};
  text-align: left;
  margin-top: 30px;

  label {
    display: block;
    margin: 0 0 ${spacing.sm} 2px;
    font-size: ${fontSize.secondary};
    font-weight: ${fontWeight.label};
  }

  ${media.compact} {
    margin-top: ${spacing.xxl};
    gap: ${spacing.lg};
  }
`

export const Field = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  height: ${sizes.controlHeight};
  padding: 0 ${spacing.tight} 0 15px;
  border: 1px solid ${colors.fieldBorder};
  background: ${colors.fieldBackground};
  color: ${colors.fieldIcon};
  border-radius: ${radius.control};
  transition:
    background-color ${transitionDuration},
    border-color ${transitionDuration},
    box-shadow ${transitionDuration};

  input { flex: 1; height: 100%; color: ${colors.input}; }

  &:focus-within {
    border-color: ${colors.primary};
    background: ${colors.white};
    box-shadow: ${shadows.fieldFocus};

    > svg { color: ${colors.primary}; }
  }
`

export const PrimaryButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${sizes.controlHeight};
  margin-top: ${spacing.tight};
  border-radius: ${radius.control};
  background: ${colors.primary};
  color: ${colors.white};
  font-size: ${fontSize.control};
  font-weight: ${fontWeight.semibold};
  text-decoration: none;

  &:hover:not(:disabled) { background: ${colors.primaryHover}; }
`
