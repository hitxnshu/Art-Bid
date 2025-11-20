import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from './Card';

describe('Card Component', () => {
  it('renders with children', () => {
    render(<Card><div>Card Content</div></Card>);
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('applies hoverable class when hoverable prop is true', () => {
    render(<Card hoverable><div>Hoverable Card</div></Card>);
    const card = screen.getByText('Hoverable Card').parentElement;
    expect(card.className).toContain('hoverable');
  });

  it('does not apply hoverable class by default', () => {
    render(<Card><div>Normal Card</div></Card>);
    const card = screen.getByText('Normal Card').parentElement;
    expect(card.className).not.toContain('hoverable');
  });

  it('applies custom className', () => {
    render(<Card className="custom-card"><div>Custom</div></Card>);
    const card = screen.getByText('Custom').parentElement;
    expect(card.className).toContain('custom-card');
  });

  it('passes through additional props', () => {
    render(<Card data-testid="test-card"><div>Test</div></Card>);
    expect(screen.getByTestId('test-card')).toBeInTheDocument();
  });
});
