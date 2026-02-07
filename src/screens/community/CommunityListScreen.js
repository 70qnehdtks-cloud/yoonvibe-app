import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import Header from '../../components/common/Header';
import { commonStyles } from '../../styles/theme';

const CommunityListScreen = () => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header 
        title="커뮤니티" 
        rightButton={{
          text: '✏️',
          onPress: () => {},
        }}
      />
      <View style={styles.content}>
        <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
          커뮤니티 게시판{'\n'}(추후 구현)
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: commonStyles.spacing.lg,
  },
  text: {
    fontSize: commonStyles.fontSize.lg,
    textAlign: 'center',
  },
});

export default CommunityListScreen;
