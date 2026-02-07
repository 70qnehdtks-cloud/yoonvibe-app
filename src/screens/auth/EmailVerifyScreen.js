import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { commonStyles } from '../../styles/theme';

const EmailVerifyScreen = ({ navigation, route }) => {
  const { theme } = useTheme();
  const { email } = route.params || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="이메일 인증" showBack />
      <View style={styles.content}>
        <Text style={[styles.icon]}>📧</Text>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
          이메일을 확인해주세요
        </Text>
        <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
          {email}로{'\n'}
          인증 메일을 발송했습니다.{'\n\n'}
          메일함을 확인하고 인증을 완료해주세요.
        </Text>
        <Button
          title="로그인으로 돌아가기"
          onPress={() => navigation.navigate('Login')}
          style={styles.button}
        />
      </View>
    </View>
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
  icon: {
    fontSize: 64,
    marginBottom: commonStyles.spacing.lg,
  },
  title: {
    fontSize: commonStyles.fontSize.xl,
    fontWeight: '700',
    marginBottom: commonStyles.spacing.md,
    textAlign: 'center',
  },
  message: {
    fontSize: commonStyles.fontSize.md,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: commonStyles.spacing.xl,
  },
  button: {
    width: '100%',
  },
});

export default EmailVerifyScreen;
