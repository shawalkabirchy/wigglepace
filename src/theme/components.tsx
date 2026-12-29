import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import {
  WiggleIcon,
  WiggleIllustration,
  type WiggleIconName,
  type WiggleIllustrationName,
} from './icons';
import { type WiggleTheme, useTheme } from './tokens';

interface ThemedProps {
  theme?: WiggleTheme;
}

function useResolvedTheme(theme?: WiggleTheme): WiggleTheme {
  const active = useTheme();
  return theme ?? active;
}

/* -------------------------------------------------------------------------- */
/* WiggleButton (Chunky 3D tactile bottom lip)                                */
/* -------------------------------------------------------------------------- */
export type WiggleButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface WiggleButtonProps extends ThemedProps {
  label: string;
  onPress: () => void;
  variant?: WiggleButtonVariant;
  icon?: WiggleIconName;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  style?: ViewStyle;
}

export function WiggleButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
  theme: propTheme,
}: WiggleButtonProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const isDisabled = disabled || loading;

  const bgColor =
    variant === 'primary'
      ? c.brand
      : variant === 'secondary'
        ? c.surface
        : variant === 'danger'
          ? c.danger
          : 'transparent';

  const fgColor =
    variant === 'primary'
      ? c.brandInk
      : variant === 'danger'
        ? c.dangerInk
        : variant === 'ghost'
          ? c.brand
          : c.ink;

  const borderColor = variant === 'secondary' ? c.border : 'transparent';
  const lipColor =
    variant === 'primary'
      ? c.brandLip
      : variant === 'danger'
        ? c.dangerLip
        : variant === 'secondary'
          ? c.border
          : 'transparent';

  const borderBottomWidth =
    variant === 'primary' ? 5 : variant === 'danger' ? 4 : variant === 'secondary' ? 3 : 0;

  const minHeight = variant === 'primary' ? theme.primaryCtaHeight : theme.minTouchTarget;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.buttonBase,
        {
          minHeight,
          backgroundColor: bgColor,
          borderColor,
          borderWidth: variant === 'secondary' ? 2 : 0,
          borderBottomColor: lipColor,
          borderBottomWidth: pressed && borderBottomWidth > 0 ? 2 : borderBottomWidth,
          borderRadius: variant === 'primary' ? theme.radii.md : theme.radii.sm,
          opacity: isDisabled ? 0.55 : pressed ? 0.92 : 1,
          transform: pressed && borderBottomWidth > 0 ? [{ translateY: 2 }] : [],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fgColor} />
      ) : (
        <View style={styles.buttonContent}>
          {icon ? (
            <WiggleIcon
              name={icon}
              size={variant === 'primary' ? 22 : 18}
              color={fgColor}
              strokeWidth={variant === 'primary' ? 3 : 2.4}
            />
          ) : null}
          <Text
            style={[
              variant === 'primary' ? theme.typography.cta : theme.typography.label,
              {
                color: fgColor,
                fontSize: variant === 'primary' ? 19 : 15,
                flexShrink: 1,
                textAlign: 'center',
              },
            ]}
          >
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleInput                                                                */
/* -------------------------------------------------------------------------- */
export interface WiggleInputProps extends Omit<TextInputProps, 'style'>, ThemedProps {
  label: string;
  helperText?: string;
  error?: string;
}

export function WiggleInput({
  label,
  helperText,
  error,
  editable = true,
  theme: propTheme,
  ...rest
}: WiggleInputProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;

  return (
    <View style={styles.inputGroup}>
      <Text style={[theme.typography.label, { color: c.ink }]}>{label}</Text>
      <TextInput
        {...rest}
        editable={editable}
        accessibilityLabel={rest.accessibilityLabel ?? label}
        placeholderTextColor={c.mutedInk}
        style={[
          styles.inputBox,
          theme.typography.body,
          {
            minHeight: theme.minTouchTarget,
            backgroundColor: editable ? c.surface : c.surfaceMuted,
            borderColor: error ? c.danger : c.border,
            borderRadius: theme.radii.sm,
            color: c.ink,
          },
        ]}
      />
      {error ? (
        <View style={styles.inputErrorRow} accessibilityRole="alert">
          <WiggleIcon name="alertCircle" size={16} color={c.danger} />
          <Text style={[theme.typography.caption, { color: c.danger, flexShrink: 1 }]}>
            {error}
          </Text>
        </View>
      ) : helperText ? (
        <Text style={[theme.typography.caption, { color: c.mutedInk }]}>{helperText}</Text>
      ) : null}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleSwitchRow (full-row >=48dp accessible switch)                        */
/* -------------------------------------------------------------------------- */
export interface WiggleSwitchRowProps extends ThemedProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
}

export function WiggleSwitchRow({
  label,
  description,
  value,
  onValueChange,
  disabled = false,
  theme: propTheme,
}: WiggleSwitchRowProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      aria-checked={value}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={({ pressed }) => [
        styles.switchRow,
        {
          minHeight: theme.minTouchTarget,
          borderColor: c.border,
          backgroundColor: c.surface,
          borderRadius: theme.radii.sm,
          opacity: disabled ? 0.55 : pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={styles.switchTextWrap}>
        <Text style={[theme.typography.label, { color: c.ink }]}>{label}</Text>
        {description ? (
          <Text style={[theme.typography.caption, { color: c.mutedInk }]}>{description}</Text>
        ) : null}
      </View>
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.switchTrackVisual,
          {
            backgroundColor: value ? c.brand : c.surfaceMuted,
            borderColor: value ? c.brand : c.border,
          },
        ]}
      >
        <View
          style={[
            styles.switchThumbVisual,
            {
              backgroundColor: c.surface,
              alignSelf: value ? 'flex-end' : 'flex-start',
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleCard & WiggleDock                                                    */
/* -------------------------------------------------------------------------- */
export interface WiggleCardProps extends ThemedProps {
  children: React.ReactNode;
  tone?: 'surface' | 'glow';
  style?: ViewStyle;
}

export function WiggleCard({ children, tone = 'surface', style, theme: propTheme }: WiggleCardProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: tone === 'glow' ? c.glow : c.surface,
          borderColor: tone === 'glow' ? c.glowBorder : c.border,
          borderBottomColor: tone === 'glow' ? c.glowBorder : c.border,
          borderRadius: theme.radii.md,
          padding: theme.spacing.base,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface WiggleDockProps extends ThemedProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function WiggleDock({ children, style, theme: propTheme }: WiggleDockProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  return (
    <View
      style={[
        styles.dock,
        {
          backgroundColor: c.surface,
          borderTopColor: c.border,
          borderTopLeftRadius: theme.radii.lg,
          borderTopRightRadius: theme.radii.lg,
          paddingHorizontal: theme.spacing.base,
          paddingTop: 14,
          paddingBottom: theme.spacing.lg,
          gap: theme.spacing.md,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleBadge                                                                */
/* -------------------------------------------------------------------------- */
export interface WiggleBadgeProps extends ThemedProps {
  label: string;
  tone?: 'brand' | 'warning' | 'success' | 'neutral';
}

export function WiggleBadge({ label, tone = 'brand', theme: propTheme }: WiggleBadgeProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const bg =
    tone === 'brand'
      ? c.brandSoft
      : tone === 'warning'
        ? c.warningSoft
        : tone === 'success'
          ? c.successSoft
          : c.surfaceMuted;
  const fg =
    tone === 'brand'
      ? theme.scheme === 'dark'
        ? c.brand
        : c.brandLip
      : tone === 'warning'
        ? c.warning
        : tone === 'success'
          ? c.success
          : c.ink;

  return (
    <View style={[styles.badge, { backgroundColor: bg, borderRadius: theme.radii.pill }]}>
      <Text style={[theme.typography.caption, { color: fg }]}>{label}</Text>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* StepTrail (4-pill instant morning path)                                    */
/* -------------------------------------------------------------------------- */
export interface StepTrailItem {
  label: string;
  status: 'win' | 'now' | 'next' | 'bonus';
}

export interface StepTrailProps extends ThemedProps {
  items: StepTrailItem[];
}

export function StepTrail({ items, theme: propTheme }: StepTrailProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;

  return (
    <View accessibilityLabel="Morning path" style={styles.trailRow}>
      {items.map((item) => {
        const bg =
          item.status === 'win'
            ? c.successSoft
            : item.status === 'now'
              ? c.brand
              : item.status === 'bonus'
                ? c.warningSoft
                : c.pillBg;
        const fg =
          item.status === 'win'
            ? c.success
            : item.status === 'now'
              ? c.brandInk
              : item.status === 'bonus'
                ? c.warning
                : c.mutedInk;
        const borderColor = item.status === 'bonus' ? c.warningBorder : 'transparent';

        return (
          <View
            key={item.label}
            style={[
              styles.trailChip,
              {
                backgroundColor: bg,
                borderColor,
                borderWidth: item.status === 'bonus' ? 1.5 : 0,
                borderRadius: theme.radii.pill,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                theme.typography.caption,
                { color: fg, fontFamily: theme.fonts.bold, textAlign: 'center' },
              ]}
            >
              {item.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* FocusRing (Sunny Storybook Stage hero dial)                                */
/* -------------------------------------------------------------------------- */
export interface FocusRingProps extends ThemedProps {
  valueLabel: string;
  subLabel: string;
  progress: number; // 0..1
  illustration?: WiggleIllustrationName;
  icon?: WiggleIconName;
  tone?: 'brand' | 'warning';
  size?: number;
  accessibilityLabel?: string;
}

export function FocusRing({
  valueLabel,
  subLabel,
  progress,
  illustration = 'sneaker',
  icon,
  tone = 'brand',
  size = 242,
  accessibilityLabel,
  theme: propTheme,
}: FocusRingProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const clamped = Math.max(0, Math.min(1, progress));
  const strokeWidth = 18;
  const radius = (size - 32) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped);
  const arcColor = tone === 'warning' ? c.warningFill : c.brand;
  const trackColor = tone === 'warning' ? c.warningSoft : c.ringTrack;

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? `${valueLabel} ${subLabel}`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[
        styles.ringHalo,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: tone === 'warning' ? c.warningSoft : c.stageHalo,
        },
      ]}
    >
      <Svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={styles.ringSvg}
        accessible={false}
      >
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={arcColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      <View style={styles.ringCenter}>
        <View style={[styles.ringIconBubble, { backgroundColor: c.surface }]}>
          {icon ? (
            <WiggleIcon name={icon} size={30} color={c.success} strokeWidth={3} />
          ) : (
            <WiggleIllustration name={illustration} size={46} />
          )}
        </View>
        <Text
          style={[
            theme.typography.display,
            { color: c.ink, fontVariant: ['tabular-nums'] },
          ]}
        >
          {valueLabel}
        </Text>
        <Text style={[theme.typography.label, { color: c.mutedInk, fontSize: 13 }]}>
          {subLabel}
        </Text>
      </View>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* BonusRibbon (10 countable Golden Cartoon blocks)                           */
/* -------------------------------------------------------------------------- */
export interface BonusRibbonProps extends ThemedProps {
  title: string;
  currentMinutes: number;
  plannedMinutes: number;
  message: string;
}

export function BonusRibbon({
  title,
  currentMinutes,
  plannedMinutes,
  message,
  theme: propTheme,
}: BonusRibbonProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const slots = Math.min(10, Math.max(1, plannedMinutes));
  const filled = Math.max(0, Math.min(slots, currentMinutes));
  const isAhead = currentMinutes >= plannedMinutes;
  const accent = isAhead ? c.success : c.warning;
  const bg = isAhead ? c.successSoft : c.warningSoft;
  const borderColor = isAhead ? c.ringTrack : c.warningBorder;
  const blockOn = isAhead ? c.success : c.warningFill;
  const blockEdge = isAhead ? c.brandLip : c.warningLip;
  const blockOff = isAhead ? c.surface : c.barTrack;
  const blockOffEdge = isAhead ? c.ringTrack : c.warningBorder;

  return (
    <View
      style={[
        styles.ribbon,
        {
          backgroundColor: bg,
          borderColor,
          borderRadius: theme.radii.md,
        },
      ]}
    >
      <View style={styles.ribbonTop}>
        <View style={styles.ribbonTitleRow}>
          <WiggleIllustration name="tv" size={24} />
          <Text style={[theme.typography.label, { color: accent }]}>{title}</Text>
        </View>
        <Text
          style={[
            theme.typography.label,
            { color: accent, fontVariant: ['tabular-nums'] },
          ]}
        >
          {`${currentMinutes} of ${plannedMinutes} min`}
        </Text>
      </View>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={`${currentMinutes} of ${plannedMinutes} bonus minutes left`}
        accessibilityValue={{ min: 0, max: plannedMinutes, now: currentMinutes }}
        style={styles.blocksRow}
      >
        {Array.from({ length: slots }).map((_, idx) => {
          const active = idx < filled;
          return (
            <View
              key={idx}
              style={[
                styles.bonusBlock,
                {
                  backgroundColor: active ? blockOn : blockOff,
                  borderColor: active ? blockEdge : blockOffEdge,
                  borderStyle: active ? 'solid' : 'dashed',
                },
              ]}
            />
          );
        })}
      </View>
      <Text
        style={[
          theme.typography.caption,
          { color: c.ink, fontSize: 13, lineHeight: 18, fontFamily: theme.fonts.semibold },
        ]}
      >
        {message}
      </Text>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* SiblingPill (colorful avatar circle + graceful long-name truncation)       */
/* -------------------------------------------------------------------------- */
export interface SiblingPillProps extends ThemedProps {
  name: string;
  subtitle: string;
  avatarInitial: string;
  avatarTone: 'coral' | 'indigo';
  selected: boolean;
  shrink?: boolean;
  onPress: () => void;
}

export function SiblingPill({
  name,
  subtitle,
  avatarInitial,
  avatarTone,
  selected,
  shrink = true,
  onPress,
  theme: propTheme,
}: SiblingPillProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const avatarBg = avatarTone === 'coral' ? c.avatarCoral : c.avatarIndigo;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      aria-pressed={selected}
      onPress={onPress}
      style={({ pressed }) => [
        styles.siblingPill,
        {
          minHeight: theme.minTouchTarget,
          backgroundColor: selected ? c.surface : c.pillBg,
          borderColor: selected ? c.brand : 'transparent',
          borderBottomColor: selected ? c.ringTrack : 'transparent',
          borderBottomWidth: selected ? 3 : 2,
          borderRadius: theme.radii.pill,
          flexShrink: shrink ? 1 : 0,
          flex: shrink ? 1 : undefined,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <View style={[styles.avatarCircle, { backgroundColor: avatarBg }]}>
        <Text style={styles.avatarText}>{avatarInitial}</Text>
      </View>
      <View style={styles.siblingTextWrap}>
        <Text
          numberOfLines={1}
          style={[
            theme.typography.label,
            { color: c.ink, fontSize: 13, lineHeight: 16 },
          ]}
        >
          {name}
        </Text>
        <Text
          numberOfLines={1}
          style={[
            theme.typography.caption,
            { color: c.mutedInk, fontSize: 12, lineHeight: 15 },
          ]}
        >
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

/* -------------------------------------------------------------------------- */
/* PlanCard (Offer screen)                                                    */
/* -------------------------------------------------------------------------- */
export interface PlanCardProps extends ThemedProps {
  name: string;
  priceBig: string;
  pricePeriod: string;
  priceSub?: string;
  badge?: string;
  selected: boolean;
  onPress: () => void;
}

export function PlanCard({
  name,
  priceBig,
  pricePeriod,
  priceSub,
  badge,
  selected,
  onPress,
  theme: propTheme,
}: PlanCardProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      accessibilityLabel={`${name}, ${priceBig} ${pricePeriod}${priceSub ? `, ${priceSub}` : ''}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.planCard,
        {
          backgroundColor: selected ? c.brandSoft : c.surface,
          borderColor: selected ? c.brand : c.border,
          borderBottomColor: selected ? c.brandLip : c.border,
          borderWidth: selected ? 2 : 1.5,
          borderBottomWidth: selected ? 4 : 3,
          borderRadius: theme.radii.md,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <View style={styles.planTopRow}>
        <View style={styles.planNameRow}>
          <View
            style={[
              styles.radioOuter,
              {
                borderColor: selected ? c.brand : c.mutedInk,
                backgroundColor: c.surface,
              },
            ]}
          >
            {selected ? <View style={[styles.radioInner, { backgroundColor: c.brand }]} /> : null}
          </View>
          <Text style={[theme.typography.heading, { color: c.ink, fontSize: 18 }]}>
            {name}
          </Text>
        </View>
        {badge ? (
          <View
            style={[
              styles.planBadgePill,
              {
                backgroundColor: selected ? c.surface : c.warningSoft,
                borderColor: selected ? c.brand : c.warningBorder,
                borderRadius: theme.radii.pill,
              },
            ]}
          >
            <Text style={[theme.typography.caption, { color: selected ? c.brand : c.warning }]}>
              {badge}
            </Text>
          </View>
        ) : null}
      </View>
      <View style={styles.planPriceRow}>
        <Text
          style={[
            theme.typography.title,
            { color: c.ink, fontVariant: ['tabular-nums'] },
          ]}
        >
          {priceBig}
        </Text>
        <Text style={[theme.typography.body, { color: c.mutedInk, fontFamily: theme.fonts.semibold }]}>
          {pricePeriod}
        </Text>
      </View>
      {priceSub ? (
        <Text style={[theme.typography.caption, { color: c.mutedInk, fontSize: 13 }]}>
          {priceSub}
        </Text>
      ) : null}
    </Pressable>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleBanner                                                               */
/* -------------------------------------------------------------------------- */
export interface WiggleBannerProps extends ThemedProps {
  tone?: 'info' | 'warning' | 'success';
  title: string;
  body: string;
  icon?: WiggleIconName;
  actionLabel?: string;
  onAction?: () => void;
}

export function WiggleBanner({
  tone = 'info',
  title,
  body,
  icon,
  actionLabel,
  onAction,
  theme: propTheme,
}: WiggleBannerProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  const bg = tone === 'warning' ? c.warningSoft : tone === 'success' ? c.successSoft : c.infoSoft;
  const fg = tone === 'warning' ? c.warning : tone === 'success' ? c.success : c.info;
  const border =
    tone === 'warning' ? c.warningBorder : tone === 'success' ? c.ringTrack : c.border;
  const resolvedIcon: WiggleIconName =
    icon ?? (tone === 'warning' ? 'alertCircle' : tone === 'success' ? 'check' : 'wifiOff');

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: bg,
          borderColor: border,
          borderRadius: theme.radii.md,
        },
      ]}
    >
      <View style={styles.bannerHeader}>
        <WiggleIcon name={resolvedIcon} size={18} color={fg} />
        <Text style={[theme.typography.label, { color: fg, flexShrink: 1 }]}>{title}</Text>
      </View>
      <Text style={[theme.typography.caption, { color: c.ink, fontSize: 13, lineHeight: 19 }]}>
        {body}
      </Text>
      {actionLabel && onAction ? (
        <View style={styles.bannerAction}>
          <WiggleButton
            label={actionLabel}
            variant="secondary"
            onPress={onAction}
            theme={theme}
          />
        </View>
      ) : null}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* WiggleDialog (web fixed role="dialog" avoids RNW ModalContent role bug)    */
/* -------------------------------------------------------------------------- */
export interface WiggleDialogProps extends ThemedProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function WiggleDialog({
  visible,
  title,
  onClose,
  children,
  theme: propTheme,
}: WiggleDialogProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;

  useEffect(() => {
    if (!visible) return;
    if (Platform.OS === 'web') {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [visible, onClose]);

  if (!visible) return null;

  const dialogBody = (
    <View style={[styles.dialogScrim, { backgroundColor: c.scrim }]}>
      <View
        accessibilityViewIsModal
        role={Platform.OS === 'web' ? 'dialog' : undefined}
        aria-modal={Platform.OS === 'web' ? true : undefined}
        aria-label={Platform.OS === 'web' ? title : undefined}
        style={[
          styles.dialogCard,
          {
            backgroundColor: c.surface,
            borderColor: c.border,
            borderRadius: theme.radii.lg,
            padding: theme.spacing.lg,
          },
        ]}
      >
        <Text
          accessibilityRole="header"
          style={[theme.typography.heading, { color: c.ink }]}
        >
          {title}
        </Text>
        {children}
      </View>
    </View>
  );

  if (Platform.OS === 'web') {
    return <View style={styles.webDialogHost}>{dialogBody}</View>;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {dialogBody}
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */
/* EmptyState                                                                 */
/* -------------------------------------------------------------------------- */
export interface EmptyStateProps extends ThemedProps {
  illustration?: WiggleIllustrationName;
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  illustration = 'starBurst',
  title,
  body,
  actionLabel,
  onAction,
  theme: propTheme,
}: EmptyStateProps) {
  const theme = useResolvedTheme(propTheme);
  const c = theme.colors;
  return (
    <View
      style={[
        styles.emptyState,
        {
          backgroundColor: c.stageHalo,
          borderColor: c.ringTrack,
          borderRadius: theme.radii.md,
          padding: theme.spacing.xl,
        },
      ]}
    >
      <WiggleIllustration name={illustration} size={52} />
      <Text style={[theme.typography.heading, { color: c.ink, textAlign: 'center' }]}>
        {title}
      </Text>
      <Text style={[theme.typography.body, { color: c.mutedInk, textAlign: 'center', fontSize: 15 }]}>
        {body}
      </Text>
      {actionLabel && onAction ? (
        <WiggleButton
          label={actionLabel}
          onPress={onAction}
          theme={theme}
          style={{ alignSelf: 'stretch', marginTop: 4 }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonBase: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  inputGroup: {
    gap: 6,
  },
  inputBox: {
    borderWidth: 2,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  inputErrorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 2,
  },
  switchTextWrap: {
    flex: 1,
    gap: 2,
  },
  switchTrackVisual: {
    width: 48,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    padding: 2,
    justifyContent: 'center',
  },
  switchThumbVisual: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  card: {
    borderWidth: 2,
    borderBottomWidth: 4,
    gap: 8,
  },
  dock: {
    borderTopWidth: 2,
    shadowColor: '#1E2540',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  trailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  trailChip: {
    flex: 1,
    paddingVertical: 5,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringHalo: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ringSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  ringCenter: {
    position: 'relative',
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingHorizontal: 28,
  },
  ringIconBubble: {
    width: 66,
    height: 52,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    shadowColor: '#0F7D6E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 3,
  },
  ribbon: {
    borderWidth: 2,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 8,
  },
  ribbonTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  ribbonTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  blocksRow: {
    flexDirection: 'row',
    gap: 4,
  },
  bonusBlock: {
    flex: 1,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
  },
  siblingPill: {
    borderWidth: 2,
    paddingLeft: 5,
    paddingRight: 10,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minWidth: 0,
  },
  avatarCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: 'Nunito_900Black',
  },
  siblingTextWrap: {
    minWidth: 0,
    flexShrink: 1,
  },
  planCard: {
    paddingHorizontal: 15,
    paddingVertical: 13,
    gap: 4,
  },
  planTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  planNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  planBadgePill: {
    borderWidth: 1.5,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  planPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    flexWrap: 'wrap',
  },
  banner: {
    borderWidth: 2,
    padding: 14,
    gap: 6,
  },
  bannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bannerAction: {
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  dialogScrim: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  webDialogHost: {
    position: 'fixed' as unknown as 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 50,
  },
  dialogCard: {
    width: '100%',
    maxWidth: 390,
    borderWidth: 2,
    borderBottomWidth: 5,
    gap: 12,
  },
  emptyState: {
    borderWidth: 2,
    alignItems: 'center',
    gap: 10,
  },
});
