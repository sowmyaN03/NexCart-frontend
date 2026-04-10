import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const MonthlyPieChart = ({ data, totalBusiness }) => {
  if (!data || Object.keys(data).length === 0) {
    return <div className="loading-chart">No data available</div>;
  }

  const chartData = Object.entries(data).map(([name, value], index) => ({
    name,
    value: Number(value) || 0,
    fill: COLORS[index % COLORS.length]
  })).filter(item => item.value > 0);

  return (
    <div className="monthly-chart-section">
      <div className="chart-header">
        <div>
          <h2 className="chart-title">Current Month Category Sales</h2>
          <p style={{color: '#7f8c8d', margin: '0.5rem 0'}}>Breakdown by category</p>
        </div>
        <div className="chart-total">₹{totalBusiness?.toLocaleString('en-IN', {maximumFractionDigits: 0}) || '0'}</div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              nameKey="name"
              label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="pie-legend">
        {chartData.map((entry, index) => (
          <div key={entry.name} className="legend-item">
            <div className="legend-color" style={{backgroundColor: entry.fill}}></div>
            <span>{entry.name}: ₹{entry.value.toLocaleString('en-IN')}</span>
          </div>
        ))}
      </div>
      {totalBusiness && (
        <div className="chart-footer">
          Total for current month: ₹{totalBusiness.toLocaleString('en-IN', {maximumFractionDigits: 0})}
        </div>
      )}
    </div>
  );
};

export default MonthlyPieChart;
