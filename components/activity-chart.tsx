"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { name: "Jan 1", users: 2400, posts: 400 },
  { name: "Jan 8", users: 1398, posts: 300 },
  { name: "Jan 15", users: 9800, posts: 200 },
  { name: "Jan 22", users: 3908, posts: 278 },
  { name: "Jan 29", users: 4800, posts: 189 },
  { name: "Feb 5", users: 3800, posts: 239 },
  { name: "Feb 12", users: 4300, posts: 349 },
]

export default function ActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
        <Tooltip />
        <Line type="monotone" dataKey="users" stroke="#1e40af" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="posts" stroke="#f59e0b" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
