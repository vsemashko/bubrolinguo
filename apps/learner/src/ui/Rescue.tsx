import React, { Component, type ReactNode } from 'react';
import { Platform, SafeAreaView, StyleSheet, View } from 'react-native';
import { MainKey } from './Key';
import { c, display } from './paint';
import { Text } from './Text';

/**
 * When something breaks while the page is drawn, React takes the whole page away. Here the learner
 * finds a way back instead. Every answer has been saved by then.
 */
export class Rescue extends Component<{ lang: () => 'ru' | 'en'; children: ReactNode }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    if (!this.state.broken) return this.props.children;
    const lang = this.props.lang();
    const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
    return (
      <SafeAreaView style={ui.page}>
        <View style={ui.middle}>
          <Text accessibilityRole="alert" style={ui.title}>
            {tr('Что-то сломалось', 'Something broke')}
          </Text>
          <Text style={ui.text}>{tr('Твои ответы сохранены.', 'Your answers are saved.')}</Text>
          <MainKey
            onPress={() => {
              if (Platform.OS === 'web') window.location.reload();
              else this.setState({ broken: false });
            }}
          >
            {tr('Открыть заново', 'Open again')}
          </MainKey>
        </View>
      </SafeAreaView>
    );
  }
}

const ui = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.page,
  },
  middle: { width: '100%', maxWidth: 360, padding: 24, gap: 12 },
  title: { fontSize: 24, lineHeight: 30, ...display, textAlign: 'center' },
  text: { fontSize: 17, lineHeight: 25, textAlign: 'center', marginBottom: 8 },
});
