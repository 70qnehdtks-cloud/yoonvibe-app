import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { commonStyles } from '../../styles/theme';

const HomeScreen = () => {
  const { theme } = useTheme();
  const { user } = useAuth();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="윤바이브" />
      <View style={styles.content}>
        <Text style={[styles.welcome, { color: theme.colors.textPrimary }]}>
          환영합니다! 👋
        </Text>
        <Text style={[styles.email, { color: theme.colors.textSecondary }]}>
          {user?.email}
        </Text>
        <View style={styles.notice}>
          <Text style={[styles.noticeTitle, { color: theme.colors.textPrimary }]}>
            📢 푸시 알림 권한 (목업)
          </Text>
          <Text style={[styles.noticeText, { color: theme.colors.textSecondary }]}>
            실제 푸시 알림은 실기기 테스트 단계에서 구현됩니다.
          </Text>
          <Button
            title="알림 권한 허용하기"
            onPress={() => {}}
            variant="outline"
            style={styles.button}
            disabled
          />
        </View>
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
    padding: commonStyles.spacing.lg,
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: commonStyles.spacing.sm,
  },
  email: {
    fontSize: commonStyles.fontSize.md,
    textAlign: 'center',
    marginBottom: commonStyles.spacing.xl,
  },
  notice: {
    padding: commonStyles.spacing.lg,
    borderRadius: commonStyles.borderRadius.large,
    borderWidth: 1,
    borderColor: '#CCC',
  },
  noticeTitle: {
    fontSize: commonStyles.fontSize.lg,
    fontWeight: '700',
    marginBottom: commonStyles.spacing.sm,
  },
  noticeText: {
    fontSize: commonStyles.fontSize.md,
    marginBottom: commonStyles.spacing.md,
    lineHeight: 22,
  },
  button: {
    marginTop: commonStyles.spacing.sm,
  },
});

export default HomeScreen;
