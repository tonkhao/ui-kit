import type { Story } from '@ladle/react'
import { Button } from './Button'

export const Primary: Story = () => <Button>Кнопка</Button>

export const Secondary: Story = () => <Button variant="secondary">Кнопка</Button>

export const Disabled: Story = () => <Button disabled>Кнопка</Button>