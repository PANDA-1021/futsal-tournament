'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartConfig = {
  goalsFor: {
    label: 'Scored',
    color: 'var(--chart-1)',
  },
  goalsAgainst: {
    label: 'Conceded',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

export interface TeamGoalsDatum {
  team: string
  goalsFor: number
  goalsAgainst: number
}

export function GoalsChart({ data }: { data: TeamGoalsDatum[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-72 w-full md:h-80">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="team"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11 }}
        />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11 }} allowDecimals={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="goalsFor" fill="var(--color-goalsFor)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="goalsAgainst" fill="var(--color-goalsAgainst)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
