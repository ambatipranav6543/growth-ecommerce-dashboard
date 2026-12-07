import React from 'react';
import DashboardLayout from './components/DashboardLayout.jsx';
import MetricCard from './components/MetricCard.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import metrics from './metrics.json';
import transactions from './transactions.json';

export default function App() {
  return (
    <DashboardLayout>
      <section className="metric-card-grid" aria-label="Sales summary metrics">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
          />
        ))}
      </section>

      <TransactionTable transactions={transactions} />
    </DashboardLayout>
  );
}
