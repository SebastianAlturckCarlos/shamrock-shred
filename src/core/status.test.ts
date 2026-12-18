import { describe, expect, it } from 'vitest';
import { STATUS_FOR, clearStatus, createStatus, currentStatus, setStatus } from './status';

describe('Robert status', () => {
  it('starts Active', () => {
    expect(currentStatus(createStatus(), 0).label).toBe('Active');
  });

  it('goes Away when Hunter asks, then comes back', () => {
    const s = createStatus();
    setStatus(s, 'hunterAsks', 10);
    expect(currentStatus(s, 11).label).toBe('Away');
    expect(currentStatus(s, 10 + STATUS_FOR.hunterAsks.seconds! + 0.01).label).toBe('Active');
  });

  it('goes Inactive when a bug is deployed and Out to lunch on a support issue', () => {
    const s = createStatus();
    setStatus(s, 'bugDeployed', 0);
    expect(currentStatus(s, 1).label).toBe('Inactive');
    setStatus(s, 'supportIssue', 1);
    expect(currentStatus(s, 2).label).toBe('Out to lunch');
  });

  it('shows In a meeting while paused and restores the old status after', () => {
    const s = createStatus();
    setStatus(s, 'supportIssue', 0);
    setStatus(s, 'paused', 1);
    expect(currentStatus(s, 100).label).toBe('In a meeting');
    clearStatus(s, 2);
    expect(currentStatus(s, 2).label).toBe('Out to lunch');
  });

  it('goes Offline when caught and stays there', () => {
    const s = createStatus();
    setStatus(s, 'caught', 0);
    expect(currentStatus(s, 1e6).label).toBe('Offline');
  });
});
