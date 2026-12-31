import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App.tsx'

test('서비스 이름을 제목으로 보여 준다', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'E1I4' })).toBeInTheDocument()
})
