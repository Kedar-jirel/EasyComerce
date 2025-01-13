interface MetricCardProps {
  icon: React.ReactNode
  title: string
  value: string
  subtitle?: string
  trend?: {
    value: string
    label: string
    isPositive: boolean
  }
  onClick?: () => void
}

export default function MetricCard({ 
  icon, 
  title, 
  value, 
  subtitle, 
  trend, 
  onClick 
}: MetricCardProps) {
  return (
    <div 
      className={`p-6 rounded-2xl ${
        title === 'Total Sales' ? 'bg-[#1C1C1C] text-white' : 'bg-white'
      }`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2 rounded-lg ${
          title === 'Total Sales' ? 'bg-gray-800' : 'bg-gray-100'
        }`}>
          {icon}
        </div>
        {onClick && (
          <svg 
            className="w-6 h-6 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        )}
      </div>
      <div className="space-y-1">
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-semibold">{value}</div>
        {subtitle && (
          <div className="text-sm text-gray-500">{subtitle}</div>
        )}
        {trend && (
          <div className="flex items-center gap-2 text-sm">
            <span className={trend.isPositive ? 'text-green-500' : 'text-red-500'}>
              {trend.value}
            </span>
            <span className="text-gray-500">{trend.label}</span>
          </div>
        )}
      </div>
    </div>
  )
}

