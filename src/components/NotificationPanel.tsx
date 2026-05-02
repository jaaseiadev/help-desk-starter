/**
 * NotificationPanel Component
 * ─────────────────────────────────────────────────────────────
 * Listens on the global CustomEvent channel and displays a
 * live feed of notifications. Receives no props.
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO A — Add the imports this component needs:
 *           the React hooks for state and side effects,
 *           the shared event channel name, and the
 *           Notification and TicketEventDetail types.
 *
 * TODO B — Declare state to hold the list of notifications.
 *
 * TODO C — Subscribe to the ticket event channel when the
 *           component mounts. For each event received:
 *           • Read the detail from the CustomEvent
 *           • Build a human-readable message based on the type
 *             ('submitted', 'resolved', or 'deleted')
 *           • Prepend a new Notification object to the list
 *             (newest notifications appear at the top)
 *           Remember to unsubscribe when the component unmounts.
 *
 * TODO D — Wire the Clear button's onClick to empty the list.
 *
 * TODO E — Replace the placeholder with conditional rendering:
 *           • If the list is empty → <p className="notif-empty">
 *           • Otherwise            → <ul className="notif-list">
 *                                     with one <li> per notification
 *           Use the ICON map below for the emoji in each row.
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO A — imports

// Provided — use this for the icon in each notification row
const ICON: Record<string, string> = {
  submitted: '📩',
  resolved:  '✅',
  deleted:   '🗑️',
};

export default function NotificationPanel() {

  // TODO B — notifications state

  // TODO C — useEffect subscription

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Notifications</h2>
        <button className="clear-btn" onClick={undefined /* TODO D */}>
          Clear
        </button>
      </div>

      {/* TODO E — replace with conditional rendering */}
      <div style={{ textAlign: 'center', color: '#6b7280', padding: '1rem' }}>
        ⚠️ Subscription not yet implemented
      </div>

    </div>
  );
}
