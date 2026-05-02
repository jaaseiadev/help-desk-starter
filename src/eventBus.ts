/**
 * eventBus.ts
 * ─────────────────────────────────────────────────────────────
 * This module exports the shared CustomEvent channel name used
 * by all components to publish and subscribe to ticket events.
 *
 * Having it in one file ensures every component uses the exact
 * same string — a single source of truth.
 *
 * ─────────────────────────────────────────────────────────────
 * YOUR TASK
 * ─────────────────────────────────────────────────────────────
 *
 * TODO — Export a constant named TICKET_CHANNEL.
 *   Its value should be the string: 'helpdesk:ticket'
 *
 *   export const TICKET_CHANNEL = '...';
 *
 * ─────────────────────────────────────────────────────────────
 */

// TODO — declare and export TICKET_CHANNEL
export const TICKET_CHANNEL = ' helpdesk:ticket'
