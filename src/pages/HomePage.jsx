import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllCustomers } from '../services/customerService';
import { getAllSalespersons } from '../services/salespersonService';
import { getFreeShowrooms } from '../services/showroomService';
import { getSalesOrderStatsByStatus } from '../services/salesOrderService';
import { readError } from '../api/api';
import Message from '../components/Message';

const statuses = ['PENDING', 'PAID', 'DELIVERED', 'CANCELLED'];

export default function HomePage() {
  const [counts, setCounts] = useState({ customers: 0, salespersons: 0, freeShowrooms: 0 });
  const [statusCounts, setStatusCounts] = useState({ PENDING: 0, PAID: 0, DELIVERED: 0, CANCELLED: 0 });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('success');

  useEffect(() => {
    async function load() {
      try {
        const [customers, salespersons, freeShowrooms, stats] = await Promise.all([
          getAllCustomers(), getAllSalespersons(), getFreeShowrooms(), getSalesOrderStatsByStatus()
        ]);
        setCounts({
          customers: customers.data.length,
          salespersons: salespersons.data.length,
          freeShowrooms: freeShowrooms.data.length
        });
        // The backend returns rows in the form [status, count].
        const next = { PENDING: 0, PAID: 0, DELIVERED: 0, CANCELLED: 0 };
        stats.data.forEach(row => { next[row[0]] = Number(row[1]); });
        setStatusCounts(next);
      } catch (error) {
        setMessage(readError(error));
        setType('error');
      }
    }
    load();
  }, []);

  return <section>
    <div className="hero">
      <span className="eyebrow">MANAGEMENT OVERVIEW</span>
      <h2>Welcome to Furniture E-Commerce System</h2>
      <p>Furniture E-Commerce System helps customers place furniture sales orders and follow them through delivery and product reviews.</p>
      <Link className="primary-link" to="/sales-orders">View sales orders</Link>
    </div>
    <Message message={message} type={type} />
    <div className="stats-grid">
      <article className="stat-card"><span>Customers</span><strong>{counts.customers}</strong><Link to="/customers">View customers →</Link></article>
      <article className="stat-card"><span>Salespersons</span><strong>{counts.salespersons}</strong><Link to="/salespersons">View salespersons →</Link></article>
      <article className="stat-card"><span>Free showrooms</span><strong>{counts.freeShowrooms}</strong><Link to="/showrooms">View showrooms →</Link></article>
    </div>
    <div className="panel status-summary">
      <h3>Sales orders by status</h3>
      <div className="stats-grid">
        {statuses.map(status => <article className="stat-card" key={status}>
          <span>{status}</span><strong>{statusCounts[status]}</strong>
          <Link to="/sales-orders">View sales orders →</Link>
        </article>)}
      </div>
    </div>
    <div className="section-heading"><div><span className="eyebrow">QUICK ACCESS</span><h3>Manage your business</h3></div></div>
    <div className="quick-grid">
      { [['Product lines','/product-lines'], ['Showrooms','/showrooms'], ['Customers','/customers'], ['Salespersons','/salespersons'], ['Sales orders','/sales-orders']].map(([name,path]) =>
        <Link className="quick-card" to={path} key={path}>{name}<span>Open page ↗</span></Link>
      ) }
    </div>
  </section>;
}
