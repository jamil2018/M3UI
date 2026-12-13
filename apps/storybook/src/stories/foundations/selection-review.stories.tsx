import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Checkbox,
  Chip,
  ChipSet,
  Radio,
  RadioGroup,
  SegmentedButton,
  SegmentedButtonItem,
  Switch,
  Icon,
} from '@m3ui/react';

export default { title: 'Foundations/Selection review' } satisfies Meta;

export const Notifications: StoryObj = {
  render: function NotificationSettings() {
    const [enabled, setEnabled] = useState(true);
    const [delivery, setDelivery] = useState('digest');
    const [frequency, setFrequency] = useState(['daily']);
    return (
      <main
        style={{
          maxWidth: 560,
          marginInline: 'auto',
          padding: 'clamp(16px,5vw,40px)',
          display: 'grid',
          gap: 24,
          gridTemplateColumns: 'minmax(0,1fr)',
        }}
      >
        <header>
          <h1 style={{ fontSize: 28, marginBlock: '0 16px' }}>Notifications</h1>
          <Switch
            label="Allow notifications"
            checked={enabled}
            onCheckedChange={setEnabled}
            icon={<Icon name="check" size={16} />}
          />
        </header>
        <section aria-label="Delivery">
          <h2 style={{ fontSize: 18, marginBlock: '0 12px' }}>Send updates</h2>
          <RadioGroup value={delivery} onValueChange={setDelivery} disabled={!enabled}>
            <Radio value="now" label="As they happen" />
            <Radio value="digest" label="In a digest" />
          </RadioGroup>
        </section>
        <section aria-label="Digest frequency">
          <h2 style={{ fontSize: 18, marginBlock: '0 12px' }}>Digest frequency</h2>
          <SegmentedButton
            disabled={!enabled || delivery !== 'digest'}
            value={frequency}
            onValueChange={(next) => {
              if (next.length) setFrequency(next);
            }}
          >
            <SegmentedButtonItem value="daily" label="Daily" />
            <SegmentedButtonItem value="weekly" label="Weekly" />
          </SegmentedButton>
        </section>
        <section aria-label="Activity">
          <h2 style={{ fontSize: 18, marginBlock: '0 12px' }}>Include activity</h2>
          <ChipSet>
            <Chip disabled={!enabled} type="filter" label="Mentions" defaultSelected />
            <Chip disabled={!enabled} type="filter" label="Replies" />
            <Chip disabled={!enabled} type="filter" label="Reactions" />
          </ChipSet>
        </section>
        <Checkbox disabled={!enabled} defaultChecked label="Send a copy by email" />
      </main>
    );
  },
};
