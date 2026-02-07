import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../contexts/ThemeContext';
import { commonStyles } from '../../styles/theme';

const Header = ({ 
  title, 
  leftButton, 
  rightButton, 
  showBack = false 
}) => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
      <View style={styles.leftContainer}>
        {showBack ? (
          <TouchableOpacity onPress={handleBack} style={styles.button}>
            <Text style={[styles.buttonText, { color: theme.colors.textPrimary }]}>←</Text>
          </TouchableOpacity>
        ) : leftButton ? (
          <TouchableOpacity onPress={leftButton.onPress} style={styles.button}>
            <Text style={[styles.buttonText, { color: theme.colors.textPrimary }]}>
              {leftButton.icon || leftButton.text}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.button} />
        )}
      </View>

      <View style={styles.centerContainer}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.rightContainer}>
        {rightButton ? (
          <TouchableOpacity onPress={rightButton.onPress} style={styles.button}>
            <Text style={[styles.buttonText, { color: theme.colors.primary }]}>
              {rightButton.icon || rightButton.text}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.button} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? 44 : 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingHorizontal: commonStyles.spacing.sm,
  },
  leftContainer: {
    width: 60,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  rightContainer: {
    width: 60,
    alignItems: 'flex-end',
  },
  button: {
    padding: commonStyles.spacing.sm,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
  },
});

export default Header;
