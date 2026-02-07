import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useModal } from '../../contexts/ModalContext';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { commonStyles } from '../../styles/theme';

const PasswordResetScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { resetPassword } = useAuth();
  const { showAlert } = useModal();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!email) {
      showAlert('오류', '이메일을 입력해주세요.');
      return;
    }

    setLoading(true);
    const { error } = await resetPassword(email);
    setLoading(false);

    if (error) {
      showAlert('오류', error.message);
    } else {
      showAlert(
        '이메일 전송 완료',
        '비밀번호 재설정 링크를 이메일로 보냈습니다.',
        [
          {
            text: '확인',
            onPress: () => navigation.navigate('Login'),
          },
        ]
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="비밀번호 찾기" showBack />
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
          비밀번호를 잊으셨나요?
        </Text>
        <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
          가입하신 이메일 주소를 입력하시면{'\n'}
          비밀번호 재설정 링크를 보내드립니다.
        </Text>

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

        <Button
          title="재설정 링크 받기"
          onPress={handleReset}
          loading={loading}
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
    padding: commonStyles.spacing.lg,
  },
  title: {
    fontSize: commonStyles.fontSize.xl,
    fontWeight: '700',
    marginBottom: commonStyles.spacing.md,
  },
  message: {
    fontSize: commonStyles.fontSize.md,
    lineHeight: 22,
    marginBottom: commonStyles.spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderRadius: commonStyles.borderRadius.medium,
    padding: commonStyles.spacing.md,
    marginBottom: commonStyles.spacing.lg,
    fontSize: commonStyles.fontSize.md,
  },
});

export default PasswordResetScreen;
