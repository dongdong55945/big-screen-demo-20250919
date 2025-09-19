import { Card, Statistic } from 'antd'
import type { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: number | string
  prefix?: ReactNode
  suffix?: ReactNode
}

export function StatCard({ title, value, prefix, suffix }: StatCardProps) {
  return (
    <Card
      size="small"
      style={{ height: '100%' }}
      styles={{
        body: { padding: 12 },
      }}
    >
      <Statistic
        title={title}
        value={value}
        prefix={prefix}
        suffix={suffix}
        valueStyle={{ fontSize: 24 }}
      />
    </Card>
  )
}