import type { Metadata } from 'next'
import './styles.css'

export const metadata: Metadata = {
  title: 'Home Cake by Dido',
  description: 'Домашняя кондитерская в Ташкенте',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
