import { M3PortalScope } from '../provider/m3-provider.js';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { useDirection } from '@base-ui/react/direction-provider';
import { ScrimMotion } from '../lib/overlay-motion.js';
import { usePrefersReducedMotion } from '../lib/use-reduced-motion.js';
import { AnimatePresence, motion } from 'motion/react';
import { springs } from '@m3ui/motion';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { compVar, elevationShadow, typeStyle } from '../lib/token-utils.js';
import { PressableShell } from '../lib/pressable-shell.js';
import { Icon } from '@m3ui/icons';
import { IconButton } from './icon-button.js';
import { Divider } from './divider.js';
import { Badge } from './badge.js';

export type NavigationDrawerVariant = 'standard' | 'modal';

export interface NavigationDrawerItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: number;
  disabled?: boolean;
}

export interface NavigationDrawerSection {
  headline?: ReactNode;
  items: NavigationDrawerItem[];
}

export interface NavigationDrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: NavigationDrawerVariant;
  sections: NavigationDrawerSection[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  header?: ReactNode;
  className?: string;
  'data-testid'?: string;
}

export function NavigationDrawer({
  open,
  defaultOpen = true,
  onOpenChange,
  variant = 'standard',
  sections,
  value,
  defaultValue,
  onValueChange,
  header,
  className,
  'data-testid': testId,
}: NavigationDrawerProps) {
  const direction = useDirection();
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? sections[0]?.items[0]?.value ?? '',
  );
  const activeValue = value ?? internalValue;

  const drawerStyle: CSSProperties = {
    width: compVar('navigation-drawer', 'container-width'),
    maxWidth: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background:
      variant === 'modal'
        ? compVar('navigation-drawer', 'modal-container-color')
        : compVar('navigation-drawer', 'standard-container-color'),
    boxShadow: variant === 'modal' ? elevationShadow('level1') : elevationShadow('level0'),
    borderRadius:
      variant === 'modal'
        ? direction === 'rtl'
          ? 'var(--md-sys-shape-corner-large) 0 0 var(--md-sys-shape-corner-large)'
          : compVar('navigation-drawer', 'container-shape')
        : undefined,
  };

  const content = (
    <div className={className} data-testid={testId} style={drawerStyle}>
      {variant === 'modal' && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 8 }}>
          <BaseDrawer.Close
            render={<IconButton aria-label="Close navigation" icon={<Icon name="close" />} />}
          />
        </div>
      )}
      {header && (
        <div
          style={{ padding: compVar('list', 'divider-leading-space'), ...typeStyle('title-large') }}
        >
          {header}
        </div>
      )}
      <nav
        aria-label="Navigation drawer"
        style={{ flex: 1, overflow: 'auto', padding: compVar('list', 'item-top-space') }}
      >
        {sections.map((section, si) => (
          <div key={si}>
            {section.headline && (
              <div
                style={{
                  paddingInline: compVar('list', 'divider-leading-space'),
                  paddingBlock: compVar('list', 'item-top-space'),
                  ...typeStyle('title-small'),
                  color: compVar('navigation-drawer', 'headline-color'),
                }}
              >
                {section.headline}
              </div>
            )}
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {section.items.map((item) => (
                <DrawerNavItem
                  key={item.value}
                  item={item}
                  selected={item.value === activeValue}
                  onSelect={() => {
                    if (value === undefined) setInternalValue(item.value);
                    onValueChange?.(item.value);
                  }}
                />
              ))}
            </ul>
            {si < sections.length - 1 && (
              <Divider variant="inset" style={{ marginBlock: compVar('list', 'item-top-space') }} />
            )}
          </div>
        ))}
      </nav>
    </div>
  );

  if (variant === 'standard') {
    return content;
  }

  return (
    <NavigationModal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {content}
    </NavigationModal>
  );
}

/** Shared logical-start panel for modal navigation drawers and rails. */
export function NavigationModal({
  open,
  defaultOpen = true,
  onOpenChange,
  children,
}: Pick<NavigationDrawerProps, 'open' | 'defaultOpen' | 'onOpenChange'> & { children: ReactNode }) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const rtl = useDirection() === 'rtl';
  const reduced = usePrefersReducedMotion();
  const edge = rtl ? '100%' : '-100%';

  return (
    <BaseDrawer.Root
      open={isOpen}
      onOpenChange={(next) => {
        if (open === undefined) setInternalOpen(next);
        onOpenChange?.(next);
      }}
      swipeDirection={rtl ? 'right' : 'left'}
    >
      <AnimatePresence>
        {isOpen && (
          <BaseDrawer.Portal keepMounted>
            <M3PortalScope>
              <BaseDrawer.Backdrop
                render={(props) => (
                  <ScrimMotion
                    {...props}
                    style={{
                      ...props.style,
                      position: 'fixed',
                      inset: 0,
                      zIndex: 'var(--m3-overlay-layer, 1100)',
                      background: compVar('scrim', 'container-color'),
                      opacity: 0.32,
                    }}
                  />
                )}
              />
              <BaseDrawer.Popup
                aria-label="Navigation"
                style={{
                  position: 'fixed',
                  insetBlock: 0,
                  insetInlineStart: 0,
                  zIndex: 'calc(var(--m3-overlay-layer, 1100) + 1)',
                  maxWidth: 'calc(100vw - 24px)',
                  overflow: 'auto',
                }}
                render={
                  <motion.div
                    initial={{ x: edge }}
                    animate={{ x: 0 }}
                    exit={{ x: edge }}
                    transition={reduced ? { duration: 0 } : springs.defaultSpatial}
                  />
                }
              >
                {children}
              </BaseDrawer.Popup>
            </M3PortalScope>
          </BaseDrawer.Portal>
        )}
      </AnimatePresence>
    </BaseDrawer.Root>
  );
}

interface DrawerNavItemProps {
  item: NavigationDrawerItem;
  selected: boolean;
  onSelect: () => void;
}

function DrawerNavItem({ item, selected, onSelect }: DrawerNavItemProps) {
  return (
    <li>
      <PressableShell
        shape="round"
        shapeRound={compVar('navigation-drawer', 'active-indicator-shape')}
        shapeSquare={compVar('navigation-drawer', 'active-indicator-shape')}
        pressedShape={compVar('navigation-drawer', 'active-indicator-shape')}
        disabled={item.disabled}
        style={{ width: '100%' }}
      >
        <button
          type="button"
          disabled={item.disabled}
          aria-current={selected ? 'page' : undefined}
          onClick={onSelect}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: compVar('list', 'item-between-space'),
            width: '100%',
            minHeight: compVar('navigation-drawer', 'active-indicator-height'),
            paddingInline: compVar('list', 'divider-leading-space'),
            border: 'none',
            background: 'transparent',
            borderRadius: compVar('navigation-drawer', 'active-indicator-shape'),
            cursor: item.disabled ? 'not-allowed' : 'pointer',
            position: 'relative',
            color: selected
              ? compVar('navigation-drawer', 'active-label-text-color')
              : compVar('navigation-drawer', 'inactive-label-text-color'),
            ...typeStyle('label-large'),
            opacity: item.disabled ? 'var(--md-sys-state-disabled-content-opacity)' : 1,
          }}
        >
          <motion.span
            initial={false}
            animate={{ scaleX: selected ? 1 : 0.65, opacity: selected ? 1 : 0 }}
            transition={{ ...springs.fastSpatial, opacity: springs.fastEffects }}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: compVar('navigation-drawer', 'active-indicator-shape'),
              background: compVar('navigation-drawer', 'active-indicator-color'),
              zIndex: 0,
            }}
            aria-hidden
          />
          {item.icon && (
            <span
              style={{
                width: compVar('navigation-drawer', 'icon-size'),
                height: compVar('navigation-drawer', 'icon-size'),
                display: 'inline-flex',
                zIndex: 1,
                color: selected
                  ? compVar('navigation-drawer', 'active-icon-color')
                  : compVar('navigation-drawer', 'inactive-icon-color'),
              }}
            >
              {item.icon}
            </span>
          )}
          <span
            style={{
              flex: 1,
              minWidth: 0,
              overflowWrap: 'anywhere',
              textAlign: 'start',
              zIndex: 1,
            }}
          >
            {item.label}
          </span>
          {item.badge != null && item.badge > 0 && (
            <span style={{ zIndex: 1 }}>
              <Badge count={item.badge} />
            </span>
          )}
        </button>
      </PressableShell>
    </li>
  );
}

export interface NavigationDrawerTriggerProps {
  children: ReactNode;
}

export function NavigationDrawerTrigger({ children }: NavigationDrawerTriggerProps) {
  return <BaseDrawer.Trigger render={children as React.ReactElement} />;
}
