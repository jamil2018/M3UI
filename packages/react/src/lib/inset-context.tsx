import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { SNACKBAR_OFFSET_VAR } from '../components/snackbar.js';

export const M3_INSET_TOP = '--m3-inset-top';
export const M3_INSET_BOTTOM = '--m3-inset-bottom';
export const M3_FAB_OFFSET = '--m3-fab-offset';

type InsetKey = 'top' | 'bottom' | 'fab';

interface InsetContextValue {
  register: (key: InsetKey, value: string) => () => void;
}

const InsetContext = createContext<InsetContextValue | null>(null);

export function useM3InsetRegister() {
  return useContext(InsetContext)?.register;
}

export interface InsetProviderProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  'data-testid'?: string;
}

/** Provides scaffold inset CSS variables consumed by FAB and snackbar */
export function InsetProvider({
  children,
  className,
  style,
  'data-testid': testId,
}: InsetProviderProps) {
  const [entries, setEntries] = useState<Array<{ key: InsetKey; value: string }>>([]);
  const register = useCallback((key: InsetKey, value: string) => {
    const entry = { key, value };
    setEntries((previous) => [...previous, entry]);
    return () => setEntries((previous) => previous.filter((item) => item !== entry));
  }, []);

  // Overlapping fixed elements reserve the largest inset on each edge.
  const inset = (key: InsetKey) => {
    const values = entries
      .filter((entry) => entry.key === key && entry.value !== '0px')
      .map((entry) => entry.value);
    return values.length > 1 ? `max(${values.join(', ')})` : (values[0] ?? '0px');
  };
  const insets = { top: inset('top'), bottom: inset('bottom'), fab: inset('fab') };

  const ctx = useMemo(() => ({ register }), [register]);

  const snackbarOffset = `calc(${insets.bottom} + ${insets.fab})`;

  return (
    <InsetContext.Provider value={ctx}>
      <div
        className={className}
        data-testid={testId}
        style={
          {
            [M3_INSET_TOP]: insets.top,
            [M3_INSET_BOTTOM]: insets.bottom,
            [M3_FAB_OFFSET]: insets.fab,
            [SNACKBAR_OFFSET_VAR]: snackbarOffset,
            ...style,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </InsetContext.Provider>
  );
}

/** Register a chrome component height with the scaffold inset context */
export function useRegisterInset(key: InsetKey, value: string) {
  const register = useM3InsetRegister();
  useEffect(() => {
    return register?.(key, value);
  }, [register, key, value]);
}
