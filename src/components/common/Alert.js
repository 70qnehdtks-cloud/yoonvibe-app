import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useModal } from '../../contexts/ModalContext';
import { useTheme } from '../../contexts/ThemeContext';
import Modal from './Modal';
import Button from './Button';
import { commonStyles } from '../../styles/theme';

const Alert = () => {
  const { alert, hideAlert } = useModal();
  const { theme } = useTheme();

  if (!alert) return null;

  return (
    <Modal visible={!!alert} onClose={hideAlert} closeOnBackdropPress={false}>
      <View>
        {alert.title && (
          <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
            {alert.title}
          </Text>
        )}
        {alert.message && (
          <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
            {alert.message}
          </Text>
        )}
        <View style={styles.buttonContainer}>
          {alert.buttons.map((button, index) => (
            <Button
              key={index}
              title={button.text}
              onPress={() => {
                hideAlert();
                if (button.onPress) {
                  button.onPress();
                }
              }}
              variant={button.style === 'cancel' ? 'outline' : 'primary'}
              style={[
                styles.button,
                index > 0 && { marginLeft: commonStyles.spacing.sm }
              ]}
            />
          ))}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: commonStyles.fontSize.lg,
    fontWeight: '700',
    marginBottom: commonStyles.spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: commonStyles.fontSize.md,
    marginBottom: commonStyles.spacing.lg,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    flex: 1,
  },
});

export default Alert;
