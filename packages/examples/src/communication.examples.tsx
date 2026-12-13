import { useState } from 'react';
import { Badge, Tooltip, Button, Chip, ChipSet, RichTooltip } from '@m3ui/react';
import { demoRow } from './demo-chrome';
import type { ComponentExampleDefinition } from './types';

function BadgeExample() {
  const [unread, setUnread] = useState(true);
  return (
    <div style={{ ...demoRow, gap: 16 }}>
      <Badge variant="dot" />
      <Badge count={5} />
      <Badge count={120} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Button variant="outlined" onClick={() => setUnread(!unread)}>
          Inbox
        </Button>
        {unread && <Badge count={3} />}
      </div>
    </div>
  );
}

function TooltipExample() {
  return (
    <div style={demoRow}>
      <Tooltip trigger={<Button variant="outlined">Help</Button>} content="Save your draft" />
      <RichTooltip
        trigger={<Button variant="filled-tonal">Rich</Button>}
        title="Shortcut"
        description="Press Ctrl+S to save."
      />
    </div>
  );
}

function ChipExample() {
  const [contact, setContact] = useState(false);
  const [design, setDesign] = useState(true);
  const [weekend, setWeekend] = useState(false);
  return (
    <ChipSet>
      {contact ? (
        <Chip type="input" label="Alex" onRemove={() => setContact(false)} />
      ) : (
        <Chip type="assist" label="Add contact" onClick={() => setContact(true)} />
      )}
      <Chip type="filter" label="Photos" defaultSelected />
      {design && <Chip type="input" label="Design" onRemove={() => setDesign(false)} />}
      {weekend ? (
        <Chip type="input" label="Weekend" onRemove={() => setWeekend(false)} />
      ) : (
        <Chip type="suggestion" label="Weekend" elevated onClick={() => setWeekend(true)} />
      )}
    </ChipSet>
  );
}

export const badgeExamples: ComponentExampleDefinition[] = [
  {
    id: 'badge-types',
    componentSlug: 'badge',
    title: 'Dot and count',
    description: 'Presence dot and numeric notification badges.',
    source: `<Badge variant="dot" />\n<Badge count={5} />`,
    Component: BadgeExample,
  },
];

export const tooltipExamples: ComponentExampleDefinition[] = [
  {
    id: 'tooltip-plain-rich',
    componentSlug: 'tooltip',
    title: 'Plain and rich',
    description: 'Single-line and rich tooltips with title and body.',
    source: `<Tooltip trigger={<Button>Help</Button>} content="Hint" />`,
    Component: TooltipExample,
  },
];

export const chipExamples: ComponentExampleDefinition[] = [
  {
    id: 'chip-types',
    componentSlug: 'chip',
    title: 'Chip types',
    description: 'Assist, filter, input, and elevated suggestion chips.',
    source: `<ChipSet>
  <Chip type="filter" label="Photos" />
  <Chip type="suggestion" label="Weekend" elevated />
</ChipSet>`,
    Component: ChipExample,
  },
];
