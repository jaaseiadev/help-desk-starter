/**
 * types.ts
 * ─────────────────────────────────────────────────────────────
 * Shared TypeScript interfaces used across all components.
 * Defining types in one place avoids duplication and keeps
 * the shape of your data consistent throughout the app.
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO A — Define and export the Ticket interface:
 *   Fields:
 *     id          : string
 *     subject     : string
 *     description : string
 *     status      : 'open' | 'resolved'
 *
 * TODO B — Define and export the Notification interface:
 *   Fields:
 *     id      : number
 *     type    : 'submitted' | 'resolved' | 'deleted'
 *     message : string
 *
 * TODO C — Define and export the TicketEventDetail interface.
 *   This describes the shape of the detail object inside
 *   every CustomEvent dispatched on the TICKET_CHANNEL.
 *   Fields:
 *     type    : 'submitted' | 'resolved' | 'deleted'
 *     subject : string
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO A — Ticket interface
export interface Ticket {
    id          : string
    subject     : string
    description : string
    status      : 'open' | 'resolved'
}

// TODO B — Notification interface
export interface Notification {
    id      : number
    type    : 'submitted' | 'resolved' | 'deleted'
    message : string
}

// TODO C — TicketEventDetail interface
export interface TicketEventDetail {
    type    : 'submitted' | 'resolved' | 'deleted'
    subject : string
}
