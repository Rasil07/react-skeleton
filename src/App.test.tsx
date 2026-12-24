import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders the heading and initial counter', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'React + TypeScript + Vite' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Count: 0' })).toBeInTheDocument()
  })

  it('increments the displayed count on each click', async () => {
    const user = userEvent.setup()
    render(<App />)

    const button = screen.getByRole('button')

    await user.click(button)
    expect(button).toHaveTextContent('Count: 1')

    await user.click(button)
    expect(button).toHaveTextContent('Count: 2')
  })
})
