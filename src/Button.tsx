import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Содержимое кнопки. */
  children: ReactNode
  /** Визуальный вариант: акцентная или второстепенная. */
  variant?: ButtonVariant
}

const baseStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '8px 16px',
  fontFamily: 'inherit',
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: 1.2,
  borderRadius: '8px',
  border: '1px solid transparent',
  cursor: 'pointer',
  transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
}

const variantStyles: Record<ButtonVariant, CSSProperties> = {
  primary: {
    color: '#ffffff',
    backgroundColor: '#4c6ef5',
    borderColor: '#4c6ef5',
  },
  secondary: {
    color: '#1a1a1a',
    backgroundColor: '#ffffff',
    borderColor: '#e2e4e9',
  },
}

const disabledStyle: CSSProperties = {
  opacity: 0.5,
  cursor: 'not-allowed',
}

/**
 * Базовая кнопка UI-кита.
 *
 * Намеренно не зависит от внешних библиотек (styled-components и т.п.):
 * это позволяет подключать компонент по path-алиасу в любой соседний
 * проект без дополнительных зависимостей и без риска дублирования
 * инстансов styled-components у консьюмера.
 */
export function Button({
  children,
  variant = 'primary',
  disabled = false,
  type = 'button',
  style,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      style={{
        ...baseStyle,
        ...variantStyles[variant],
        ...(disabled ? disabledStyle : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  )
}
