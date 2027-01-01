import { render, screen } from '@testing-library/react';
import { QuoteCard } from './QuoteCard';

describe('QuoteCard Component', () => {
  describe('rendering', () => {
    it('should render children inside a blockquote', () => {
      render(<QuoteCard>두 마리 토끼</QuoteCard>);
      expect(screen.getByRole('blockquote')).toHaveTextContent('두 마리 토끼');
    });

    it('should render source outside the blockquote', () => {
      render(<QuoteCard source="2026년 3월, 신청서">본문</QuoteCard>);
      expect(screen.getByText('2026년 3월, 신청서')).toBeVisible();
      expect(screen.getByRole('blockquote')).not.toHaveTextContent('신청서');
    });

    it('should not render source when it is not given', () => {
      const { container } = render(<QuoteCard>본문</QuoteCard>);
      expect(container.querySelector('p')).not.toBeInTheDocument();
    });

    it('should merge className', () => {
      const { container } = render(
        <QuoteCard className="mt-4">본문</QuoteCard>,
      );
      expect(container.firstChild).toHaveClass('mt-4', 'rounded-2xl');
    });
  });

  describe('accessibility', () => {
    it('should hide the decorative quotation mark', () => {
      render(<QuoteCard>본문</QuoteCard>);
      expect(screen.getByText('“')).toHaveAttribute('aria-hidden', 'true');
    });
  });
});
