/**
 * ============================================================
 * LABORATORY EXERCISE — STUDENT HELP DESK
 * Course: Event Driven Programming
 * ============================================================
 *
 * LEARNING OUTCOMES:
 *  LO 3.3  Use useEffect to run side effects and clean them up
 *  LO 3.4  Write async event handlers with try/catch/finally
 *  LO 3.5  Perform GET, POST, PATCH, DELETE against a JSON API
 *  LO 3.6  Dispatch and subscribe to CustomEvents across components
 *
 * ============================================================
 * DESCRIPTION
 * ============================================================
 *
 * This is the root component of the Student Help Desk app.
 * It owns the ticket list state and passes data + callbacks
 * down to child components.
 *
 * Before starting:
 *   Terminal 1 → npm run api   (starts JSON server on :3001)
 *   Terminal 2 → npm run dev   (starts Vite on :5173)
 *
 * ============================================================
 * YOUR TASK
 * ============================================================
 *
 * The JSX layout is already written — do NOT change it.
 * Your job is to wire up the state and logic above the return.
 *
 * STEP 0 — Create a .env file in the project root with:
 *             VITE_API_URL=http://localhost:3001
 *           Use import.meta.env.VITE_API_URL wherever you
 *           need the base URL in your fetch calls.
 *
 * STEP 1 — Add the React hooks you need to the import below.
 *           Also import the Ticket type and replace the `any`
 *           stubs in the callback signatures with Ticket.
 *
 * STEP 2 — Declare state for:
 *             • the list of tickets  (replace the [] stub)
 *             • a loading flag       (replace the false stub)
 *             • an error message     (replace the null stub)
 *
 * STEP 3 — Write an async function fetchTickets() that fetches
 *           all tickets from the API (GET /tickets).
 *           It must handle loading state and catch errors.
 *
 * STEP 4 — Call fetchTickets() exactly once when the component
 *           mounts.
 *
 * STEP 5 — Implement the three callback stubs below:
 *
 *             handleAdd(ticket)
 *               → appends the new ticket to state
 *
 *             handleResolve(id)
 *               → updates the matching ticket's status to 'resolved'
 *
 *             handleDelete(id)
 *               → removes the ticket with that id from state
 *
 * ============================================================
 */

// STEP 1 — import the React hooks you need (e.g. useState, useEffect)

import TicketForm from './components/TicketForm';
import TicketQueue from './components/TicketQueue';
import NotificationPanel from './components/NotificationPanel';

export default function App() {

  // STEP 2 — replace these stubs with useState declarations
  const tickets: any[] = [];
  const loading: boolean = false;
  const error: string | null = null;


  // STEP 3 — fetchTickets


  // STEP 4 — useEffect


  // STEP 5 — implement these callbacks
  function handleAdd(_ticket: any) {}

  function handleResolve(_id: string) {}

  function handleDelete(_id: string) {}


  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Student Help Desk</h1>
        <p>Laboratory Exercise — Async, APIs &amp; Pub-Sub Events</p>
      </header>

      <div className="app-grid">
        <div className="app-main">

          <TicketForm onAdd={handleAdd} />

          <TicketQueue
            tickets={tickets}
            loading={loading}
            error={error}
            onResolve={handleResolve}
            onDelete={handleDelete}
          />

        </div>

        <div className="app-sidebar">
          <NotificationPanel />
        </div>
      </div>
    </main>
  );
}
