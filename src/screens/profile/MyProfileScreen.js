import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useModal } from '../../contexts/ModalContext';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { commonStyles } from '../../styles/theme';

const MyProfileScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const { showAlert } = useModal();

  const handleLogout = () => {
    showAlert(
      '로그아웃',
      '정말 로그아웃 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        { text: '로그아웃', onPress: () => signOut() },
      ]
    );
  };

  const MenuItem = ({ title, onPress, rightText }) => (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}
      onPress={onPress}
    >
      <Text style={[styles.menuText, { color: theme.colors.textPrimary }]}>
        {title}
      </Text>
      {rightText && (
        <Text style={[styles.menuRight, { color: theme.colors.textSecondary }]}>
          {rightText}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="내정보" />
      <ScrollView>
        <View style={[styles.profileSection, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={[styles.email, { color: theme.colors.textPrimary }]}>
            {user?.email}
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <MenuItem title="프로필 수정" onPress={() => {}} />
          <MenuItem title="내가 쓴 글" onPress={() => {}} />
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <MenuItem 
            title="다크모드" 
            onPress={toggleTheme}
            rightText={isDark ? 'ON' : 'OFF'}
          />
          <MenuItem title="알림 설정" onPress={() => {}} rightText="목업" />
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <MenuItem title="약관 및 정책" onPress={() => {}} />
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="로그아웃"
            onPress={handleLogout}
            variant="outline"
            style={styles.button}
          />
          <Button
            title="회원 탈퇴"
            onPress={() => {}}
            variant="outline"
            style={styles.button}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    padding: commonStyles.spacing.xl,
    marginBottom: commonStyles.spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: commonStyles.spacing.md,
  },
  avatarText: {
    fontSize: 40,
  },
  email: {
    fontSize: commonStyles.fontSize.md,
    fontWeight: '600',
  },
  section: {
    marginBottom: commonStyles.spacing.md,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: commonStyles.spacing.md,
    borderBottomWidth: 0.5,
  },
  menuText: {
    fontSize: commonStyles.fontSize.md,
  },
  menuRight: {
    fontSize: commonStyles.fontSize.md,
  },
  buttonSection: {
    padding: commonStyles.spacing.lg,
  },
  button: {
    marginBottom: commonStyles.spacing.md,
  },
});

export default MyProfileScreen;
