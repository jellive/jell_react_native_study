import React, {type FC, type PropsWithChildren, useMemo} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  type ViewStyle,
  type TextStyle,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';

interface SectionProps extends PropsWithChildren {
  title: string;
}

const Section: FC<SectionProps> = ({children, title}) => {
  const isDarkMode = useColorScheme() === 'dark';

  const titleStyle = useMemo<TextStyle>(
    () => ({
      ...styles.sectionTitle,
      color: isDarkMode ? Colors.white : Colors.black,
    }),
    [isDarkMode]
  );

  const descriptionStyle = useMemo<TextStyle>(
    () => ({
      ...styles.sectionDescription,
      color: isDarkMode ? Colors.light : Colors.dark,
    }),
    [isDarkMode]
  );

  return (
    <View style={styles.sectionContainer}>
      <Text style={titleStyle}>{title}</Text>
      <Text style={descriptionStyle}>{children}</Text>
    </View>
  );
};

const App: FC = () => {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = useMemo<ViewStyle>(
    () => ({
      flex: 1,
      backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
    }),
    [isDarkMode]
  );

  const contentBackgroundStyle = useMemo<ViewStyle>(
    () => ({
      backgroundColor: isDarkMode ? Colors.black : Colors.white,
    }),
    [isDarkMode]
  );

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <Header />
        <View style={contentBackgroundStyle}>
          <Section title="Step One">
            Edit <Text style={styles.highlight}>App.tsx</Text> to change this
            screen and then come back to see your edits.
          </Section>
          <Section title="See Your Changes">
            <ReloadInstructions />
          </Section>
          <Section title="Debug">
            <DebugInstructions />
          </Section>
          <Section title="Learn More">
            Read the docs to discover what to do next:
          </Section>
          <LearnMoreLinks />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
