// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from './App';

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response);
}

describe('Carefield application authentication and role controls', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => cleanup());

  it('allows a staff user to sign in and loads the workspace', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      if (url.endsWith('/auth/login')) {
        expect(JSON.parse(String(init?.body))).toEqual({ username: 'staff.user', password: 'StrongPassword123' });
        return jsonResponse({ token: 'staff-jwt', username: 'staff.user', role: 'STAFF' });
      }
      if (url.endsWith('/animals')) return jsonResponse([]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 0, registeredOwners: 0 });
      if (url.endsWith('/clinical-records')) return jsonResponse([]);
      if (url.includes('/vaccinations')) return jsonResponse([]);
      throw new Error('Unexpected request: ' + url);
    });

    render(<App />);
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'staff.user' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPassword123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    await screen.findByText('Good morning, Doctor');
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(localStorage.getItem('animal-health-token')).toBe('staff-jwt');
    expect(localStorage.getItem('animal-health-role')).toBe('STAFF');
  });

  it('registers a new account and stores the Staff role', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/auth/register')) {
        return jsonResponse({ token: 'new-staff-jwt', username: 'new.staff', role: 'STAFF' }, 201);
      }
      if (url.endsWith('/animals')) return jsonResponse([]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 0, registeredOwners: 0 });
      if (url.endsWith('/clinical-records')) return jsonResponse([]);
      if (url.includes('/vaccinations')) return jsonResponse([]);
      throw new Error('Unexpected request: ' + url);
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'New staff member? Create account' }));
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'new.staff' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPassword123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create staff account' }));

    await screen.findByText('Good morning, Doctor');
    expect(localStorage.getItem('animal-health-token')).toBe('new-staff-jwt');
    expect(localStorage.getItem('animal-health-role')).toBe('STAFF');
  });

  it('hides clinical creation controls from Staff users', async () => {
    localStorage.setItem('animal-health-token', 'staff-jwt');
    localStorage.setItem('animal-health-role', 'STAFF');
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/animals')) return jsonResponse([]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 0, registeredOwners: 0 });
      if (url.endsWith('/clinical-records')) return jsonResponse([]);
      if (url.includes('/vaccinations')) return jsonResponse([]);
      throw new Error('Unexpected request: ' + url);
    });

    render(<App />);
    await screen.findByText('Good morning, Doctor');
    fireEvent.click(screen.getByRole('button', { name: /Clinical records/ }));
    expect(screen.queryByRole('button', { name: 'Add visit' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Vaccinations/ }));
    expect(screen.queryByRole('button', { name: 'Record vaccination' })).not.toBeInTheDocument();
  });

  it('shows clinical creation controls to Veterinarians', async () => {
    localStorage.setItem('animal-health-token', 'vet-jwt');
    localStorage.setItem('animal-health-role', 'VETERINARIAN');
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/animals')) return jsonResponse([]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 0, registeredOwners: 0 });
      if (url.endsWith('/clinical-records')) return jsonResponse([]);
      if (url.includes('/vaccinations')) return jsonResponse([]);
      throw new Error('Unexpected request: ' + url);
    });

    render(<App />);
    await screen.findByText('Good morning, Doctor');
    fireEvent.click(screen.getByRole('button', { name: /Clinical records/ }));
    expect(screen.getByRole('button', { name: 'Add visit' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Vaccinations/ }));
    expect(screen.getByRole('button', { name: 'Record vaccination' })).toBeInTheDocument();
  });


  it('opens an animal profile with its clinical and vaccination history', async () => {
    localStorage.setItem('animal-health-token', 'staff-jwt');
    localStorage.setItem('animal-health-role', 'STAFF');
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/animals')) return jsonResponse([{ id: 7, name: 'Buddy', species: 'DOG', breed: 'Labrador', ownerName: 'Alex', ownerPhone: '555-0100', dateOfBirth: '2022-04-01', createdAt: '2025-01-02' }]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 1, registeredOwners: 1 });
      if (url.endsWith('/clinical-records')) return jsonResponse([{ id: 3, animalId: 7, animalName: 'Buddy', visitDate: '2026-02-10', reason: 'Routine check', veterinarian: 'Dr Lee', clinicalNotes: 'Synthetic note' }]);
      if (url.includes('/vaccinations')) return jsonResponse([{ id: 4, animalId: 7, animalName: 'Buddy', vaccineName: 'Demo vaccine', administeredOn: '2026-01-15', nextDueDate: '2027-01-15', administeredBy: 'Dr Lee' }]);
      throw new Error('Unexpected request: ' + url);
    });
    render(<App />);
    await screen.findByText('Animal patients');
    fireEvent.click(screen.getByRole('button', { name: /Animal patients/ }));
    await screen.findByText('Buddy');
    fireEvent.click(screen.getByRole('button', { name: /View profile/ }));
    expect(await screen.findByText('Animal health profile')).toBeInTheDocument();
    expect(screen.getByText('Routine check')).toBeInTheDocument();
    expect(screen.getByText('Synthetic note')).toBeInTheDocument();
    expect(screen.getByText('Demo vaccine')).toBeInTheDocument();
    expect(screen.getByText('Alex')).toBeInTheDocument();
  });

  it('shows dashboard vaccination and recent visit insights', async () => {
    localStorage.setItem('animal-health-token', 'staff-jwt');
    localStorage.setItem('animal-health-role', 'STAFF');
    const dayOffset = (days: number) => { const d = new Date(); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10); };
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/animals')) return jsonResponse([]);
      if (url.endsWith('/dashboard/summary')) return jsonResponse({ totalAnimals: 0, registeredOwners: 0 });
      if (url.endsWith('/clinical-records')) return jsonResponse([{ id: 20, animalId: 7, animalName: 'Buddy', visitDate: dayOffset(-4), reason: 'Recent check', veterinarian: 'Dr Lee' }]);
      if (url.includes('/vaccinations')) return jsonResponse([
        { id: 30, animalId: 7, animalName: 'Buddy', vaccineName: 'Due vaccine', administeredOn: dayOffset(-300), nextDueDate: dayOffset(10), administeredBy: 'Dr Lee' },
        { id: 31, animalId: 7, animalName: 'Milo', vaccineName: 'Overdue vaccine', administeredOn: dayOffset(-400), nextDueDate: dayOffset(-5), administeredBy: 'Dr Lee' }
      ]);
      throw new Error('Unexpected request: ' + url);
    });
    render(<App />);
    await screen.findByText('Good morning, Doctor');
    expect(await screen.findByText('Recent check')).toBeInTheDocument();
    expect(await screen.findByText('Due vaccine')).toBeInTheDocument();
    expect(screen.getByText('OVERDUE VACCINATIONS').nextElementSibling).toHaveTextContent('1');
    expect(screen.getByText('DUE IN NEXT 30 DAYS').nextElementSibling).toHaveTextContent('1');
    expect(screen.getByText('VISITS IN LAST 30 DAYS').nextElementSibling).toHaveTextContent('1');
    expect(screen.queryByText('Overdue vaccine')).not.toBeInTheDocument();
  });

  it('shows an authentication error when login fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      if (String(input).endsWith('/auth/login')) return jsonResponse({ message: 'Invalid username or password' }, 401);
      throw new Error('Unexpected request');
    });

    render(<App />);
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'unknown' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText('Invalid username or password')).toBeInTheDocument();
  });
});
