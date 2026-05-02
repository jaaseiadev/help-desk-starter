/**
 * TicketForm Component
 * ─────────────────────────────────────────────────────────────
 * Renders the "Submit a Ticket" form.
 *
 * PROPS:
 *   onAdd : (ticket: Ticket) => void
 *           Called with the newly-created ticket after a
 *           successful POST response.
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO A — Add the imports this component needs:
 *           the React hook for state, the Ticket type,
 *           and the shared event channel name.
 *           Then replace `any` in TicketFormProps with Ticket.
 *
 * TODO B — Declare a single form state object that holds
 *           both subject and description fields.
 *           Wire it to the value and onChange props in the JSX.
 *
 * TODO C — Declare a boolean flag that tracks whether a
 *           submission is currently in progress.
 *           Wire it to the button's disabled prop and className.
 *
 * TODO D — Implement handleSubmit. It must:
 *           • Prevent the default browser form behaviour
 *           • Do nothing if either field is blank
 *           • Set the in-progress flag while the request runs
 *           • POST the form data to: import.meta.env.VITE_API_URL + '/tickets'
 *             (include status: 'open' in the request body)
 *           • Throw if the response is not ok
 *           • Pass the created ticket to onAdd
 *           • Dispatch a CustomEvent on window announcing
 *             that a ticket was submitted
 *           • Reset the form fields on success
 *           • Log any error with console.error
 *           • Always clear the in-progress flag when done
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO A — imports

interface TicketFormProps {
  onAdd: (ticket: any) => void;
}

export default function TicketForm({ onAdd }: TicketFormProps) {

  // TODO B — form state ({ subject: '', description: '' })

  // TODO C — submitting flag

  // TODO D — handleSubmit
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // implement here
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Submit a Ticket</h2>
      </div>

      <form className="ticket-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject</label>
          <input
            id="subject"
            className="form-input"
            type="text"
            placeholder="Briefly describe the issue…"
            value={'' /* TODO B */}
            onChange={undefined /* TODO B */}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="description">Description</label>
          <textarea
            id="description"
            className="form-textarea"
            placeholder="Provide more details…"
            value={'' /* TODO B */}
            onChange={undefined /* TODO B */}
          />
        </div>

        <button
          className="submit-btn" /* TODO C: append ' loading' when submitting */
          type="submit"
          disabled={false /* TODO B & C */}
        >
          Submit Ticket {/* TODO C: change label when submitting */}
        </button>

      </form>
    </div>
  );
}
