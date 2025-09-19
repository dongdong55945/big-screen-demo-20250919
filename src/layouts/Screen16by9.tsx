import type { PropsWithChildren } from 'react'

export default function Screen16by9({ children }: PropsWithChildren) {
  return (
    <div className="screen" role="presentation" aria-label="16:9 Screen Container">
      <div className="screen__stage">{children}</div>
    </div>
  )
}