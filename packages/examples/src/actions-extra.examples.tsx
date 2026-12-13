import { useState } from 'react';
import {
  ButtonGroup,
  ButtonGroupItem,
  SplitButton,
  FabMenu,
  Toolbar,
  ToolbarButton,
  MenuItem,
  Icon,
} from '@m3ui/react';
import type { ComponentExampleDefinition } from './types';

function ButtonGroupExample() {
  const [status, setStatus] = useState('');
  return (
    <>
      <ButtonGroup>
        <ButtonGroupItem onClick={() => setStatus('Saved')}>Save</ButtonGroupItem>
        <ButtonGroupItem onClick={() => setStatus('Link ready to share')}>Share</ButtonGroupItem>
      </ButtonGroup>
      {status && <p role="status">{status}</p>}
    </>
  );
}

function SplitButtonExample() {
  const [status, setStatus] = useState('');
  return (
    <>
      <SplitButton
        onClick={() => setStatus('Sent')}
        menuItems={<MenuItem onClick={() => setStatus('Scheduled')}>Schedule</MenuItem>}
      >
        Send
      </SplitButton>
      {status && <p role="status">{status}</p>}
    </>
  );
}

function FabMenuExample() {
  const [tasks, setTasks] = useState(0);
  return (
    <>
      <FabMenu
        aria-label="Create"
        icon={<Icon name="add" />}
        actions={[
          { label: 'Task', icon: <Icon name="check" />, onClick: () => setTasks((n) => n + 1) },
        ]}
      />
      {tasks > 0 && <p role="status">Tasks created · {tasks}</p>}
    </>
  );
}

function ToolbarExample() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar variant="floating">
      <ToolbarButton aria-label="Bold" selected={bold} onClick={() => setBold(!bold)}>
        <Icon name="format_bold" />
      </ToolbarButton>
      <ToolbarButton aria-label="Italic" selected={italic} onClick={() => setItalic(!italic)}>
        <Icon name="format_italic" />
      </ToolbarButton>
    </Toolbar>
  );
}

export const buttonGroupExamples: ComponentExampleDefinition[] = [
  {
    id: 'button-group-connected',
    componentSlug: 'button-group',
    title: 'Connected group',
    source: `<ButtonGroup>\n  <ButtonGroupItem>Save</ButtonGroupItem>\n</ButtonGroup>`,
    Component: ButtonGroupExample,
  },
];

export const splitButtonExamples: ComponentExampleDefinition[] = [
  {
    id: 'split-button-send',
    componentSlug: 'split-button',
    title: 'Send with menu',
    source: `<SplitButton menuItems={...}>Send</SplitButton>`,
    Component: SplitButtonExample,
  },
];

export const fabMenuExamples: ComponentExampleDefinition[] = [
  {
    id: 'fab-menu-actions',
    componentSlug: 'fab-menu',
    title: 'Labeled actions',
    source: `<FabMenu icon={<Icon name="add" />} actions={actions} />`,
    Component: FabMenuExample,
  },
];

export const toolbarExamples: ComponentExampleDefinition[] = [
  {
    id: 'toolbar-floating',
    componentSlug: 'toolbar',
    title: 'Floating toolbar',
    source: `<Toolbar variant="floating">...</Toolbar>`,
    Component: ToolbarExample,
  },
];
