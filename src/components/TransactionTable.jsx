import React, { useId } from 'react';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const STATUS_CLASS_NAMES = {
  Paid: 'status-badge status-badge--paid',
  Pending: 'status-badge status-badge--pending',
  Refunded: 'status-badge status-badge--refunded',
};

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return dateFormatter.format(new Date(Date.UTC(year, month - 1, day)));
}

function formatAmount(amount) {
  return currencyFormatter.format(amount);
}

export default function TransactionTable({ transactions }) {
  const headingId = useId();

  return (
    <section
      id="transactions"
      className="transaction-card"
      aria-labelledby={headingId}
    >
      <header className="transaction-header">
        <h2 id={headingId}>Transaction log</h2>
        <p className="transaction-meta">
          {transactions.length} records &middot; Latest first
        </p>
        <p className="transaction-hint">Swipe to view all columns</p>
      </header>

      <div
        className="table-scroll-container"
        role="region"
        aria-labelledby={headingId}
        tabIndex={0}
      >
        <table className="transaction-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Date</th>
              <th scope="col">Product</th>
              <th scope="col">Qty</th>
              <th scope="col">Amount</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.id}</td>
                <td>{formatDate(transaction.date)}</td>
                <td>{transaction.product}</td>
                <td>{transaction.quantity}</td>
                <td>{formatAmount(transaction.amount)}</td>
                <td>
                  <span
                    className={
                      STATUS_CLASS_NAMES[transaction.status] || 'status-badge'
                    }
                  >
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
