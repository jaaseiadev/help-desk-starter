/**
 * TicketQueue Component
 * ─────────────────────────────────────────────────────────────
 * Renders the full list of tickets, including loading and
 * error states, by composing TicketItem components.
 *
 * PROPS:
 *   tickets  : Ticket[]
 *   loading  : boolean
 *   error    : string | null
 *   onResolve: (id: string) => void
 *   onDelete : (id: string) => void
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO A — Import the TicketItem component and the Ticket type.
 *           Then replace `any[]` in TicketQueueProps with Ticket[].
 *
 * TODO B — Replace the placeholder inside the card with
 *           conditional rendering that covers four cases:
 *             • The data is still loading  → <p className="queue-loading">
 *             • An error occurred          → <p className="queue-error">
 *             • The list is empty          → <p className="queue-empty">
 *             • The list has tickets       → <ul className="ticket-list">
 *                                             with one <TicketItem> per ticket
 *
 * TODO C — Pass each TicketItem the correct key, ticket,
 *           onResolve, and onDelete props.
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO A — imports

interface TicketQueueProps {
  tickets: any[];
  loading: boolean;
  error: string | null;
  onResolve: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TicketQueue({ tickets, loading, error, onResolve, onDelete }: TicketQueueProps) {
  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Ticket Queue</h2>
        <span className="queue-count">{tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}</span>
      </div>

      {/* TODO B & C — replace with conditional rendering */}
      <div style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
        ⚠️ Conditional rendering not yet implemented
      </div>

    </div>
  );
}
