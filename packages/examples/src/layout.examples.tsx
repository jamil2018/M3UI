import { useState } from 'react';
import {
  Scaffold,
  TopAppBar,
  Fab,
  TextField,
  PaneScaffold,
  PaneScaffoldRoot,
  List,
  ListItem,
  Icon,
} from '@m3ui/react';
import { demoFrame } from './demo-chrome';
import type { ComponentExampleDefinition } from './types';

function ScaffoldExample() {
  const [composing, setComposing] = useState(false);
  return (
    <div style={{ ...demoFrame, height: 200 }}>
      <Scaffold
        topAppBar={<TopAppBar title="Inbox" size="small" />}
        fab={
          <Fab
            aria-label={composing ? 'Close draft' : 'Compose'}
            onClick={() => setComposing(!composing)}
            icon={<Icon name={composing ? 'close' : 'edit'} />}
            size="standard"
          />
        }
      >
        {composing ? (
          <div style={{ padding: 16, paddingInlineEnd: 90 }}>
            <TextField label="Subject" />
          </div>
        ) : (
          <p style={{ padding: 16, margin: 0, color: 'var(--md-sys-color-on-surface)' }}>Content</p>
        )}
      </Scaffold>
    </div>
  );
}

function PaneScaffoldExample() {
  const [showDetail, setShowDetail] = useState(false);
  return (
    <PaneScaffoldRoot defaultSizeClass="expanded" style={{ ...demoFrame, minHeight: 200 }}>
      <PaneScaffold
        showDetail={showDetail}
        onShowDetailChange={setShowDetail}
        list={
          <List>
            <ListItem headline="Inbox" interactive onClick={() => setShowDetail(true)} />
          </List>
        }
        detail={
          <p style={{ padding: 16, color: 'var(--md-sys-color-on-surface)' }}>
            {showDetail ? 'Your inbox is up to date.' : 'Detail'}
          </p>
        }
      />
    </PaneScaffoldRoot>
  );
}

export const scaffoldExamples: ComponentExampleDefinition[] = [
  {
    id: 'scaffold-chrome',
    componentSlug: 'scaffold',
    title: 'App chrome',
    description: 'Top bar, FAB anchor, and content insets.',
    source: `<Scaffold topAppBar={...} fab={...}>{children}</Scaffold>`,
    Component: ScaffoldExample,
  },
];

export const paneScaffoldExamples: ComponentExampleDefinition[] = [
  {
    id: 'pane-list-detail',
    componentSlug: 'pane-scaffold',
    title: 'List-detail',
    source: `<PaneScaffold list={...} detail={...} />`,
    Component: PaneScaffoldExample,
  },
];
