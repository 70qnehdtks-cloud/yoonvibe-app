import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useModal } from '../../contexts/ModalContext';
import Button from '../../components/common/Button';
import { commonStyles } from '../../styles/theme';

const LoginScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { signIn } = useAuth();
  const { showAlert } = useModal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      showAlert('오류', '이메일과 비밀번호를 입력해주세요.');
      return;
    }

    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      showAlert('로그인 실패', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
            윤바이브
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            로그인하여 시작하세요
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.textPrimary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="이메일"
              placeholderTextColor={theme.colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.textPrimary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="비밀번호"
              placeholderTextColor={theme.colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <Button
            title="로그인"
            onPress={handleLogin}
            loading={loading}
            style={styles.loginButton}
          />

          <View style={styles.linkContainer}>
            <Button
              title="비밀번호 찾기"
              onPress={() => navigation.navigate('PasswordReset')}
              variant="outline"
              style={styles.linkButton}
            />
            <Button
              title="회원가입"
              onPress={() => navigation.navigate('Signup')}
              variant="outline"
              style={styles.linkButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    padding: commonStyles.spacing.lg,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: commonStyles.spacing.sm,
  },
  subtitle: {
    fontSize: commonStyles.fontSize.md,
    textAlign: 'center',
    marginBottom: commonStyles.spacing.xl,
  },
  inputContainer: {
    marginBottom: commonStyles.spacing.lg,
  },
  input: {
    borderWidth: 1,
    borderRadius: commonStyles.borderRadius.medium,
    padding: commonStyles.spacing.md,
    marginBottom: commonStyles.spacing.md,
    fontSize: commonStyles.fontSize.md,
  },
  loginButton: {
    marginBottom: commonStyles.spacing.md,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  linkButton: {
    flex: 1,
    marginHorizontal: commonStyles.spacing.xs,
  },
});

export default LoginScreen;
