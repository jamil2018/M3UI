import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { Icon } from '@m3ui/icons';
import { renderWithM3 } from '../__tests__/test-utils.js';
import { ButtonGroup, ButtonGroupItem } from './button-group.js';
import { Card } from './card.js';
import { Divider } from './divider.js';
import { Fab } from './fab.js';
import { List, ListItem } from './list.js';

describe('action and surface geometry', () => {
  it('preserves an explicitly sized Material Symbol', () => {
    renderWithM3(<Fab aria-label="Add" size="large" icon={<Icon size={18} name="add" />} />);
    expect(screen.getByText('add')).toHaveStyle({
      fontSize: '18px',
      width: '18px',
      height: '18px',
    });
  });
  it('uses the requested group height', () => {
    renderWithM3(
      <ButtonGroup size="lg">
        <ButtonGroupItem>Save</ButtonGroupItem>
      </ButtonGroup>,
    );
    expect(screen.getByRole('button').style.height).toBe(
      'var(--md-comp-button-large-container-height)',
    );
  });
  it('applies dragged elevation only during an actual drag', () => {
    renderWithM3(
      <Card draggable data-testid="card">
        Drag me
      </Card>,
    );
    const card = screen.getByTestId('card');
    const resting = card.style.boxShadow;
    expect(card).toHaveAttribute('draggable', 'true');
    expect(card).not.toHaveAttribute('data-dragging');
    fireEvent.dragStart(card);
    expect(card).toHaveAttribute('data-dragging', 'true');
    expect(card.style.boxShadow).toContain('dragged-container-elevation');
    fireEvent.dragEnd(card);
    expect(card.style.boxShadow).toBe(resting);
  });
  it('keeps list padding and minimum height inside the primary target', () => {
    renderWithM3(
      <List>
        <ListItem headline="Open" interactive />
      </List>,
    );
    const target = screen.getByRole('button').parentElement!;
    expect(target.style.minHeight).toContain('one-line-container-height');
    expect(target.style.paddingInlineStart).toContain('leading-space');
  });
  it('reserves the trailing inset only for middle-inset dividers', () => {
    renderWithM3(
      <>
        <Divider variant="inset" data-testid="leading" />
        <Divider variant="middle-inset" data-testid="both" />
      </>,
    );
    expect(screen.getByTestId('leading').style.width).toBe(
      'calc(100% - var(--md-comp-list-divider-leading-space))',
    );
    expect(screen.getByTestId('both').style.width).toContain('trailing-space');
  });
});
