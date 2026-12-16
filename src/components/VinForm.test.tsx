import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VinForm } from './VinForm';

describe('VinForm', () => {
  it('associates the label with the input and describes it', () => {
    render(<VinForm onValid={vi.fn()} />);
    const input = screen.getByLabelText('Numéro de châssis (VIN)');
    expect(input).toHaveAttribute('aria-describedby');
    expect(screen.getByText(/17 caractères, sans les lettres I, O ni Q/)).toBeInTheDocument();
  });

  it('shows an inline error for an empty submit and does not call onValid', async () => {
    const user = userEvent.setup();
    const onValid = vi.fn();
    render(<VinForm onValid={onValid} />);

    await user.click(screen.getByRole('button', { name: /Vérifier le VIN/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Entrez un numéro de châssis (VIN).');
    expect(screen.getByLabelText('Numéro de châssis (VIN)')).toHaveAttribute('aria-invalid', 'true');
    expect(onValid).not.toHaveBeenCalled();
  });

  it('validates length and clears the error when typing again', async () => {
    const user = userEvent.setup();
    const onValid = vi.fn();
    render(<VinForm onValid={onValid} />);
    const input = screen.getByLabelText('Numéro de châssis (VIN)');

    await user.type(input, 'ABC123');
    await user.click(screen.getByRole('button', { name: /Vérifier le VIN/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('exactement 17 caractères (actuellement 6)');

    await user.type(input, 'D');
    expect(screen.queryByText(/exactement 17 caractères/)).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('normalizes a valid VIN before calling onValid', async () => {
    const user = userEvent.setup();
    const onValid = vi.fn();
    render(<VinForm onValid={onValid} />);

    await user.type(screen.getByLabelText('Numéro de châssis (VIN)'), '1hgcm8 2633a-004352');
    await user.click(screen.getByRole('button', { name: /Vérifier le VIN/i }));

    expect(onValid).toHaveBeenCalledWith('1HGCM82633A004352');
    expect(screen.getByRole('alert')).toBeEmptyDOMElement();
  });

  it('rejects forbidden letters', async () => {
    const user = userEvent.setup();
    const onValid = vi.fn();
    render(<VinForm onValid={onValid} />);

    await user.type(screen.getByLabelText('Numéro de châssis (VIN)'), '1HGCM82633A00435O');
    await user.click(screen.getByRole('button', { name: /Vérifier le VIN/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('I, O ni Q');
    expect(onValid).not.toHaveBeenCalled();
  });
});
