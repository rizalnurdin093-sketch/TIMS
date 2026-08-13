'use client'

import { useState } from 'react'

interface DivisionStat {
  divisionId: string | null
  divisionName: string
  count: number
}

export default function DivisionPlacementCard({
  divisionStats,
}: {
  divisionStats: DivisionStat[]
}) {
  const [mode, setMode] = useState<'percentage' | 'count'>('percentage')

  const totalCount = divisionStats.reduce((sum, item) => sum + item.count, 0)

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            Penempatan Magang per Divisi
          </h3>
          <div className="inline-flex rounded-md border border-gray-300 overflow-hidden text-sm">
            <button
              type="button"
              onClick={() => setMode('percentage')}
              className={`px-3 py-1 ${
                mode === 'percentage'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Persentase
            </button>
            <button
              type="button"
              onClick={() => setMode('count')}
              className={`px-3 py-1 border-l border-gray-300 ${
                mode === 'count'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Jumlah
            </button>
          </div>
        </div>

        {divisionStats.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada data penempatan</p>
        ) : mode === 'percentage' ? (
          <div className="space-y-3">
            {divisionStats.map((item) => {
              const percentage =
                totalCount > 0
                  ? ((item.count / totalCount) * 100).toFixed(1)
                  : 0
              return (
                <div key={item.divisionId}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">
                      {item.divisionName}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {divisionStats.map((item) => (
              <div
                key={item.divisionId}
                className="flex justify-between items-center"
              >
                <span className="text-sm text-gray-600">{item.divisionName}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {item.count} peserta
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
