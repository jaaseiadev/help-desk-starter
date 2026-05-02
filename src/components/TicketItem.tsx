/**
 * TicketItem Component
 * ─────────────────────────────────────────────────────────────
 * Renders a single ticket card with Resolve and Delete actions.
 *
 * PROPS:
 *   ticket   : Ticket
 *   onResolve: (id: string) => void
 *   onDelete : (id: string) => void
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO A — Add the imports this component needs:
 *           the Ticket type and the shared event channel name.
 *           Then replace `any` in TicketItemProps with Ticket.
 *
 * TODO B — Implement handleResolve. It must:
 *           • Immediately call onResolve with the ticket id
 *             so the UI updates without waiting for the network
 *           • PATCH the ticket's status to 'resolved':
 *             PATCH import.meta.env.VITE_API_URL + '/tickets/' + ticket.id
 *           • Dispatch a CustomEvent on window announcing
 *             that the ticket was resolved
 *           • Use try/catch and log any error with console.error
 *
 * TODO C — Implement handleDelete. It must:
 *           • Immediately call onDelete with the ticket id
 *           • Send a DELETE request to the API for this ticket
 *           • Dispatch a CustomEvent on window announcing
 *             that the ticket was deleted
 *           • Use try/catch and log any error with console.error
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO A — imports

interface TicketItemProps {
  ticket: any;
  onResolve: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TicketItem({ ticket, onResolve, onDelete }: TicketItemProps) {

  // TODO B — handleResolve
  async function handleResolve() {
    // implement here
  }

  // TODO C — handleDelete
  async function handleDelete() {
    // implement here
  }

  return (
    <li className="ticket-item">

      <div className="ticket-item-header">
        <span className="ticket-subject">{ticket.subject}</span>
        <span className={`status-badge ${ticket.status}`}>
          {ticket.status}
        </span>
      </div>

      <p className="ticket-description">{ticket.description}</p>

      <div className="ticket-footer">
        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>#{ticket.id}</span>
        <div className="ticket-actions">
          <button
            className="resolve-btn"
            onClick={handleResolve}
            disabled={ticket.status === 'resolved'}
          >
            Resolve
          </button>
          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

    </li>
  );
}
