import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
export function Button({
  children,
  onPress,
  disabled = false,
  secondary = false,
}: {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[s.button, secondary && s.secondary, disabled && s.disabled]}
    >
      <Text style={[s.text, secondary && s.secondaryText]}>{children}</Text>
    </Pressable>
  );
}
const s = StyleSheet.create({
  button: {
    backgroundColor: '#2e7155',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#20533d',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    textAlign: 'center',
    flexShrink: 1,
  },
  secondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#c9d5c3',
    borderBottomWidth: 1,
    borderBottomColor: '#c9d5c3',
  },
  secondaryText: { color: '#315b44' },
  disabled: { opacity: 0.45 },
});
