import { expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { renderWithM3 } from '../__tests__/test-utils.js';
import { InsetProvider, useRegisterInset } from '../lib/inset-context.js';
import { DateInput, formatCalendarDate, parseInputValue } from './date-input.js';
import { CalendarDate } from '@internationalized/date';
import { SearchView } from './search.js';
import { Switch } from './switch.js';

function Bar({ height }: { height: string }) {
  useRegisterInset('bottom', height);
  return null;
}

it('restores the remaining bar inset on removal and clears the last one', () => {
  const layout = (height?: string) => (
    <InsetProvider data-testid="layout">
      {height && <Bar height={height} />}
      <Bar height="0px" />
    </InsetProvider>
  );
  const { rerender } = renderWithM3(layout('64px'));
  const inset = () => screen.getByTestId('layout').style.getPropertyValue('--m3-inset-bottom');
  expect(inset()).toBe('64px');
  rerender(layout('72px'));
  expect(inset()).toBe('72px');
  rerender(layout());
  expect(inset()).toBe('0px');
});

it('respects forced reduced motion without an OS preference', () => {
  renderWithM3(
    <MotionConfig reducedMotion="always">
      <Switch label="Save" />
    </MotionConfig>,
  );
  expect(screen.getByRole('switch').style.transition).toBe('none');
});

it.each(['en-GB', 'bn-BD', 'ar-EG', 'fr-FR', 'th-TH'])('round trips dates in %s', (locale) => {
  const date = new CalendarDate(2026, 12, 13);
  expect(parseInputValue(formatCalendarDate(date, locale), locale)?.toString()).toBe('2026-12-13');
});

it('shows the local segment order and accepts Bengali numeric input', () => {
  const change = vi.fn();
  renderWithM3(<DateInput label="Date" locale="bn-BD" onValueChange={change} />);
  const field = screen.getByRole('textbox');
  fireEvent.focus(field);
  expect(field).toHaveAttribute('placeholder', 'DD/MM/YYYY');
  fireEvent.change(field, { target: { value: '১৩১২২০২৬' } });
  expect(change.mock.calls[0][0].toString()).toBe('2026-12-13');
});

it('shows the suggestion label while emitting its identifier', async () => {
  const selected = vi.fn();
  renderWithM3(
    <SearchView
      defaultOpen
      trigger={<button>Search</button>}
      onSelectSuggestion={selected}
      suggestions={[{ label: 'Result 12', value: 'result-12' }]}
    />,
  );
  fireEvent.click(await screen.findByRole('option', { name: 'Result 12' }));
  expect(screen.getByRole('combobox')).toHaveValue('Result 12');
  expect(selected).toHaveBeenCalledWith('result-12');
});
