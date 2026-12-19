import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  AccessibilityInfo,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { tokens as t, type TextVariant } from './tokens';

const ScaleContext = createContext(1);
export function DSProvider({
  textScale = 1,
  children,
}: {
  textScale?: number;
  children: ReactNode;
}) {
  return <ScaleContext.Provider value={Math.max(1, textScale)}>{children}</ScaleContext.Provider>;
}
export function AppText({
  variant = 'body',
  tone = 'ink',
  style,
  children,
}: {
  variant?: TextVariant;
  tone?: keyof typeof t.color;
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
}) {
  const scale = useContext(ScaleContext);
  const typography = t.type[variant];
  return (
    <Text
      allowFontScaling
      style={[
        {
          color: t.color[tone],
          fontSize: typography.fontSize * scale,
          lineHeight: typography.lineHeight * scale,
          fontWeight: ['label', 'heading', 'display'].includes(variant) ? '700' : '400',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'quiet';
  disabled?: boolean;
  loading?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      aria-disabled={inactive}
      aria-busy={loading}
      disabled={inactive}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        s.control,
        s.button,
        variant === 'primary' ? s.primary : variant === 'secondary' ? s.secondary : s.quiet,
        pressed && {
          backgroundColor: variant === 'primary' ? t.color.primaryPressed : t.color.selected,
          transform: [{ translateY: 2 }],
        },
        inactive && s.disabled,
        focused && s.focus,
      ]}
    >
      <AppText
        variant="label"
        tone={inactive ? 'disabledInk' : variant === 'primary' ? 'onPrimary' : 'primary'}
        style={s.center}
      >
        {loading ? `${label}…` : label}
      </AppText>
    </Pressable>
  );
}
export function Field({
  label,
  value,
  onChangeText,
  hint,
  error,
  placeholder,
  disabled = false,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  hint?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const scale = useContext(ScaleContext);
  return (
    <View style={s.stack}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error || hint}
        value={value}
        onChangeText={onChangeText}
        editable={!disabled}
        accessibilityState={{ disabled }}
        aria-invalid={!!error}
        placeholder={placeholder}
        placeholderTextColor={t.color.muted}
        allowFontScaling
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          s.control,
          s.input,
          { fontSize: t.type.body.fontSize * scale, lineHeight: t.type.body.lineHeight * scale },
          error && { borderColor: t.color.error },
          disabled && s.disabled,
          focused && s.focus,
        ]}
      />
      {!!hint && (
        <AppText variant="caption" tone="muted">
          {hint}
        </AppText>
      )}
      {!!error && (
        <View accessibilityLiveRegion="polite">
          <AppText variant="caption" tone="error">
            ! {error}
          </AppText>
        </View>
      )}
    </View>
  );
}
export type ChoiceStatus = 'neutral' | 'correct' | 'incorrect';
export function Choice({
  label,
  selected = false,
  status = 'neutral',
  statusLabel,
  disabled = false,
  onPress,
}: {
  label: string;
  selected?: boolean;
  status?: ChoiceStatus;
  statusLabel?: string;
  disabled?: boolean;
  onPress?: () => void;
}) {
  const [focused, setFocused] = useState(false);
  const tone = status === 'incorrect' ? 'error' : status === 'correct' ? 'success' : 'ink';
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={statusLabel ? `${label}. ${statusLabel}` : label}
      accessibilityState={{ checked: selected, disabled }}
      aria-checked={selected}
      aria-disabled={disabled}
      accessibilityValue={statusLabel ? { text: statusLabel } : undefined}
      disabled={disabled}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        s.control,
        s.choice,
        selected && s.selected,
        status === 'correct' && {
          borderColor: t.color.success,
          backgroundColor: t.color.successSurface,
        },
        status === 'incorrect' && {
          borderColor: t.color.error,
          backgroundColor: t.color.errorSurface,
        },
        pressed && { transform: [{ translateY: 2 }] },
        disabled && s.disabled,
        focused && s.focus,
      ]}
    >
      <View style={[s.grow, s.stack]}>
        <AppText tone={disabled ? 'disabledInk' : tone}>{label}</AppText>
        {!!statusLabel && (
          <AppText variant="caption" tone={tone}>
            {statusLabel}
          </AppText>
        )}
      </View>
      <Ionicons
        accessible={false}
        name={
          status === 'correct'
            ? 'checkmark-circle'
            : status === 'incorrect'
              ? 'alert-circle'
              : selected
                ? 'radio-button-on'
                : 'radio-button-off'
        }
        size={24}
        color={t.color[disabled ? 'disabledInk' : tone]}
      />
    </Pressable>
  );
}
export function Feedback({
  kind,
  title,
  children,
}: {
  kind: 'success' | 'error' | 'warning';
  title: string;
  children?: ReactNode;
}) {
  const surface =
    kind === 'success'
      ? t.color.successSurface
      : kind === 'error'
        ? t.color.errorSurface
        : t.color.warningSurface;
  return (
    <View
      accessibilityLiveRegion="polite"
      style={[s.card, s.stack, { backgroundColor: surface, borderColor: t.color[kind] }]}
    >
      <View style={s.feedbackTitle}>
        <Ionicons
          accessible={false}
          name={kind === 'success' ? 'checkmark-circle' : 'alert-circle'}
          size={24}
          color={t.color[kind]}
        />
        <AppText variant="label" tone={kind} style={s.grow}>
          {title}
        </AppText>
      </View>
      {children}
    </View>
  );
}
export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  const total = Number.isFinite(max) && max > 0 ? max : 1;
  const current = Number.isFinite(value) ? Math.min(total, Math.max(0, value)) : 0;
  return (
    <View
      style={s.stack}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: total, now: current }}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
    >
      <AppText variant="caption">{label}</AppText>
      <View style={s.track}>
        <View style={[s.fill, { width: `${(current / total) * 100}%` }]} />
      </View>
    </View>
  );
}
export function WordCard({
  prompt,
  hint,
  revealed = false,
  answer,
  children,
}: {
  prompt: string;
  hint?: string;
  revealed?: boolean;
  answer?: string;
  children?: ReactNode;
}) {
  return (
    <View style={[s.card, s.wordCard]}>
      <AppText variant="display">{prompt}</AppText>
      {!!hint && <AppText tone="muted">{hint}</AppText>}
      {revealed && !!answer && (
        <View accessibilityLiveRegion="polite">
          <AppText variant="heading" tone="primary">
            {answer}
          </AppText>
        </View>
      )}
      {children}
    </View>
  );
}
export type MatchingItem = { id: string; label: string; disabled?: boolean };
export function Matching({
  left,
  right,
  selectedLeftId,
  selectedRightId,
  onSelect,
  statusById = {},
  statusLabels = {},
}: {
  left: MatchingItem[];
  right: MatchingItem[];
  selectedLeftId?: string;
  selectedRightId?: string;
  onSelect: (side: 'left' | 'right', id: string) => void;
  statusById?: Record<string, ChoiceStatus>;
  statusLabels?: Partial<Record<ChoiceStatus, string>>;
}) {
  return (
    <View style={s.matching}>
      {(['left', 'right'] as const).map((side) => (
        <View key={side} style={[s.stack, s.column]}>
          {(side === 'left' ? left : right).map((item) => (
            <Choice
              key={item.id}
              label={item.label}
              disabled={item.disabled}
              selected={item.id === (side === 'left' ? selectedLeftId : selectedRightId)}
              status={statusById[item.id]}
              statusLabel={statusLabels[statusById[item.id] ?? 'neutral']}
              onPress={() => onSelect(side, item.id)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

/** Browser <dialog> supplies modal focus containment and inert background. */
function WebDialog({ open, title, onClose, closeLabel = 'Close', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus();
    };
  }, [open]);
  if (!open) return null;
  return React.createElement(
    'dialog',
    {
      ref,
      'aria-label': title,
      onCancel: (event: Event) => {
        event.preventDefault();
        onClose();
      },
      style: {
        boxSizing: 'border-box',
        width: 'min(560px, calc(100vw - 32px))',
        maxHeight: 'calc(100dvh - 32px)',
        padding: 24,
        border: `2px solid ${t.color.border}`,
        borderRadius: t.radius.card,
        background: t.color.background,
        color: t.color.ink,
      },
    },
    <View style={s.dialogStack}>
      <View style={s.dialogHeader}>
        <AppText variant="heading" style={s.grow}>
          {title}
        </AppText>
        <CloseButton onClose={onClose} label={closeLabel} />
      </View>
      {children}
    </View>
  );
}
type DialogProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  closeLabel?: string;
  children?: ReactNode;
};
function CloseButton({ onClose, label }: { onClose: () => void; label: string }) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onClose}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        s.close,
        focused && s.focus,
        pressed && { backgroundColor: t.color.selected },
      ]}
    >
      <Ionicons accessible={false} name="close" size={24} color={t.color.ink} />
    </Pressable>
  );
}
export function Dialog(props: DialogProps) {
  if (Platform.OS === 'web') return <WebDialog {...props} />;
  return (
    <Modal visible={props.open} transparent animationType="none" onRequestClose={props.onClose}>
      <View style={s.overlay}>
        <View accessibilityViewIsModal style={s.dialog}>
          <ScrollView contentContainerStyle={s.dialogStack}>
            <View style={s.dialogHeader}>
              <AppText variant="heading" style={s.grow}>
                {props.title}
              </AppText>
              <CloseButton onClose={props.onClose} label={props.closeLabel ?? 'Close'} />
            </View>
            {props.children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
export function MascotStage({
  staticSource,
  alt = '',
  message,
  reducedMotion = false,
  renderAnimated,
  active = true,
}: {
  staticSource?: ImageSourcePropType;
  alt?: string;
  message?: string;
  reducedMotion?: boolean;
  renderAnimated?: ReactNode;
  active?: boolean;
}) {
  const [systemReduced, setSystemReduced] = useState(true);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (mounted) setSystemReduced(value);
      })
      .catch(() => {
        if (mounted) setSystemReduced(true);
      });
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setSystemReduced
    );
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);
  const animated = active && !reducedMotion && !systemReduced && renderAnimated;
  return (
    <View style={s.mascotStage}>
      <View
        pointerEvents="none"
        accessible={!!alt}
        accessibilityLabel={alt || undefined}
        style={s.mascotArt}
      >
        {animated ||
          (staticSource ? (
            <Image
              accessible={false}
              source={staticSource}
              resizeMode="contain"
              style={s.mascotImage}
            />
          ) : null)}
      </View>
      {!!message && (
        <View style={s.mascotMessage}>
          <AppText>{message}</AppText>
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  stack: { gap: t.space.sm },
  grow: { flex: 1, minWidth: 0 },
  center: { textAlign: 'center' },
  control: {
    minHeight: t.size.target,
    borderWidth: t.stroke.control,
    borderRadius: t.radius.control,
    paddingHorizontal: t.space.lg,
    paddingVertical: t.space.md,
  },
  button: { justifyContent: 'center', borderBottomWidth: t.stroke.raised },
  primary: { backgroundColor: t.color.primary, borderColor: t.color.primaryPressed },
  secondary: { backgroundColor: t.color.surface, borderColor: t.color.border },
  quiet: { backgroundColor: 'transparent', borderColor: 'transparent' },
  disabled: { backgroundColor: t.color.disabled, borderColor: t.color.border },
  focus: {
    outlineColor: t.color.focus,
    outlineWidth: t.stroke.focus,
    outlineOffset: 3,
    outlineStyle: 'solid',
  },
  input: { backgroundColor: t.color.surface, color: t.color.ink, borderColor: t.color.border },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: t.space.sm,
    backgroundColor: t.color.surface,
    borderColor: t.color.border,
  },
  selected: { backgroundColor: t.color.selected, borderColor: t.color.selectedStroke },
  card: {
    padding: t.space.xl,
    borderWidth: t.stroke.control,
    borderColor: t.color.divider,
    borderRadius: t.radius.card,
    backgroundColor: t.color.surface,
  },
  wordCard: { minHeight: 220, gap: t.space.lg, justifyContent: 'center' },
  matching: { flexDirection: 'row', flexWrap: 'wrap', gap: t.space.md },
  column: { flexGrow: 1, flexBasis: 140, minWidth: 0 },
  track: {
    height: 12,
    backgroundColor: t.color.divider,
    borderRadius: t.radius.pill,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: t.color.primary, borderRadius: t.radius.pill },
  close: {
    width: t.size.target,
    height: t.size.target,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: t.radius.control,
    borderWidth: t.stroke.control,
    borderColor: t.color.border,
  },
  feedbackTitle: { flexDirection: 'row', gap: t.space.sm, alignItems: 'flex-start' },
  dialogHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: t.space.md },
  dialogStack: { gap: t.space.lg },
  overlay: {
    flex: 1,
    padding: t.space.lg,
    backgroundColor: t.color.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialog: {
    width: '100%',
    maxWidth: t.size.content,
    maxHeight: '90%',
    padding: t.space.xl,
    backgroundColor: t.color.background,
    borderRadius: t.radius.card,
  },
  mascotStage: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: t.space.lg },
  mascotArt: {
    width: t.size.mascot,
    height: t.size.mascot,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mascotImage: { width: '100%', height: '100%' },
  mascotMessage: {
    flexGrow: 1,
    flexBasis: 180,
    padding: t.space.lg,
    backgroundColor: t.color.warningSurface,
    borderRadius: t.radius.card,
  },
});
