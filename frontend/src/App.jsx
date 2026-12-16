
import { useState } from 'react';
import './App.css';
import './index.css'

function App() {
  const [activePage, setActivePage] = useState('Overview');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'AI Assistant',
      text: 'Hello! Welcome to AI Support Hub. How can I help you today?'
    }
  ]);
  const [tickets, setTickets] = useState([
    { id: 'TKT-1001', subject: 'Unable to access account', status: 'Open' },
    { id: 'TKT-1002', subject: 'Payment clarification', status: 'In Progress' },
    { id: 'TKT-1003', subject: 'Order delivery enquiry', status: 'Resolved' }
  ]);
  const [ticketSubject, setTicketSubject] = useState('');

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    const customerMessage = message.trim();

    setMessages((old) => [
      ...old,
      { sender: 'You', text: customerMessage },
      {
        sender: 'AI Assistant',
        text: 'Thank you for contacting us! I have received your question. Our support assistant is currently running in demo mode. We will connect an AI model in a later stage.'
      }
    ]);

    setMessage('');
  }

  function createTicket(e) {
    e.preventDefault();
    if (!ticketSubject.trim()) return;

    const newTicket = {
      id: `TKT-${1001 + tickets.length}`,
      subject: ticketSubject.trim(),
      status: 'Open'
    };

    setTickets((old) => [newTicket, ...old]);
    setTicketSubject('');
    setActivePage('Tickets');
  }

  const navigation = ['Overview', 'Tickets', 'AI Assistant', 'Contact Support'];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">AI</div>
          <div>
            <h2>Support Hub</h2>
            <span>Customer Service</span>
          </div>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navigation.map((item, index) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => setActivePage(item)}
            >
              <span>{['▦', '▤', '✦', '☏'][index]}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          Application running locally
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome to your customer support workspace.</p>
          </div>
          <div className="profile">
            <span className="avatar">A</span>
            <span>Admin</span>
          </div>
        </header>

        {activePage === 'Overview' && (
          <section>
            <div className="welcome">
              <div>
                <h2>Welcome to AI Support Hub 👋</h2>
                <p>Manage customer requests and provide faster support.</p>
              </div>
              <span className="welcome-icon">✦</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Tickets</span>
                <h2>{tickets.length}</h2>
                <small>All customer requests</small>
              </div>
              <div className="stat-card">
                <span>Open Tickets</span>
                <h2>{tickets.filter(t => t.status === 'Open').length}</h2>
                <small>Awaiting support</small>
              </div>
              <div className="stat-card">
                <span>In Progress</span>
                <h2>{tickets.filter(t => t.status === 'In Progress').length}</h2>
                <small>Being investigated</small>
              </div>
              <div className="stat-card">
                <span>Resolved</span>
                <h2>{tickets.filter(t => t.status === 'Resolved').length}</h2>
                <small>Successfully completed</small>
              </div>
            </div>

            <div className="content-card">
              <h3>Recent Support Tickets</h3>
              <TicketTable tickets={tickets.slice(0, 4)} />
            </div>

            <div className="content-card">
              <h3>Application Health</h3>
              <p className="health">
                <span className="status-dot"></span>
                Frontend is running successfully
              </p>
              <p className="muted">Currently running in local development mode.</p>
            </div>
          </section>
        )}

        {activePage === 'Tickets' && (
          <section className="content-card">
            <h3>Customer Support Tickets</h3>
            <p className="muted">View the support requests submitted by customers.</p>

            <form className="ticket-form" onSubmit={createTicket}>
              <input
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                placeholder="Enter a new customer issue..."
                required
              />
              <button type="submit">Create Ticket</button>
            </form>

            <TicketTable tickets={tickets} />
          </section>
        )}

        {activePage === 'AI Assistant' && (
          <section className="content-card chat-card">
            <h3>✦ AI Support Assistant</h3>
            <p className="muted">Ask a customer support question.</p>

            <div className="chat-messages">
              {messages.map((item, index) => (
                <div key={index} className={`message ${item.sender === 'You' ? 'user-message' : ''}`}>
                  <strong>{item.sender}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            <form className="chat-form" onSubmit={sendMessage}>
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question..."
              />
              <button type="submit">Send</button>
            </form>
            <small className="muted">Demo responses only. Real AI integration comes later.</small>
          </section>
        )}

        {activePage === 'Contact Support' && (
          <section className="content-card">
            <h3>Contact Customer Support</h3>
            <p>Need additional assistance? Our contact centre integration will be added in a later stage.</p>
            <div className="contact-box">
              <span className="contact-icon">☎</span>
              <div>
                <strong>Amazon Connect integration</strong>
                <p className="muted">Voice and live chat support – coming soon.</p>
              </div>
            </div>
            <button onClick={() => setActivePage('AI Assistant')}>Try AI Assistant</button>
          </section>
        )}

        <footer>AI Support Hub · DevOps Learning Project · Version 1.0</footer>
      </main>
    </div>
  );
}

function TicketTable({ tickets }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Subject</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.subject}</td>
              <td>
                <span className={`ticket-status ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                  {ticket.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {tickets.length === 0 && <p>No tickets available.</p>}
    </div>
  );
}

export default App;