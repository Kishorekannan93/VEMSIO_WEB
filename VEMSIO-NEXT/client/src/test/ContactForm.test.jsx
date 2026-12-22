import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../pages/Contact/Contact.jsx';

vi.mock('../services/contactService.js', () => ({ submitContactInquiry: vi.fn() }));
import { submitContactInquiry } from '../services/contactService.js';

afterEach(cleanup);

describe('ContactForm', () => {
  it('requires all fields and consent before submission', () => {
    render(<ContactForm/>);
    const form = screen.getByRole('button', { name: /Submit enquiry/ }).closest('form');
    expect(form.checkValidity()).toBe(false);
    expect(screen.getByLabelText(/Name/)).toBeRequired();
    expect(screen.getByRole('checkbox')).toBeRequired();
    expect(submitContactInquiry).not.toHaveBeenCalled();
  });

  it('shows a confirmed success result only after API success', async () => {
    submitContactInquiry.mockResolvedValue({ message: 'Your enquiry was saved successfully.', reference: 'reference-1' });
    render(<ContactForm/>);
    fireEvent.change(screen.getByLabelText(/Name/), { target: { value: 'Test Person' } });
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '+91 9876543210' } });
    fireEvent.change(screen.getByLabelText(/Comment or message/), { target: { value: 'Please contact me about mapping.' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/ }));
    expect(await screen.findByRole('status')).toHaveTextContent(/saved successfully.*reference-1/);
  });

  it('reports unavailability without claiming a submission succeeded', async () => {
    submitContactInquiry.mockRejectedValue(new Error('Unable to connect to the enquiry service.'));
    render(<ContactForm/>);
    fireEvent.change(screen.getByLabelText(/Name/), { target: { value: 'Test Person' } });
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '+91 9876543210' } });
    fireEvent.change(screen.getByLabelText(/Comment or message/), { target: { value: 'Please contact me about mapping.' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/ }));
    expect(await screen.findByRole('status')).toHaveTextContent(/email info@vemsio.com directly/i);
    expect(screen.getByRole('status')).not.toHaveTextContent(/saved successfully/i);
  });
});
