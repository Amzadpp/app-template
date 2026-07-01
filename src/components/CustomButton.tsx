import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  StyleProp, 
  ViewStyle, 
  TextStyle 
} from 'react-native';

// Button ke properties (Props) define kiye hain
interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'solid' | 'outline' | 'ghost'; // Button ka type kaisa hoga
  loading?: boolean;                         // Loading spinner dikhane ke liye
  disabled?: boolean;                        // Button disable karne ke liye
  style?: StyleProp<ViewStyle>;              // Custom container style bahar se dene ke liye
  textStyle?: StyleProp<TextStyle>;          // Custom text style bahar se dene ke liye
}

export default function CustomButton({
  title,
  onPress,
  variant = 'solid',
  loading = false,
  disabled = false,
  style,
  textStyle,
}: CustomButtonProps) {
  
  // Variant ke hisab se container styles select honge
  const getButtonStyles = () => {
    if (disabled || loading) return [styles.baseButton, styles.disabledButton];
    if (variant === 'outline') return [styles.baseButton, styles.outlineButton];
    if (variant === 'ghost') return [styles.baseButton, styles.ghostButton];
    return [styles.baseButton, styles.solidButton]; // Default solid blue
  };

  // Variant ke hisab se text ka color select hoga
  const getTextStyles = () => {
    if (disabled) return [styles.baseText, styles.disabledText];
    if (variant === 'outline' || variant === 'ghost') return [styles.baseText, styles.textBlue];
    return [styles.baseText, styles.textWhite];
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled || loading}
      style={[getButtonStyles(), style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'solid' ? '#FFFFFF' : '#2563EB'} size="small" />
      ) : (
        <Text style={[getTextStyles(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  baseButton: {
    width: '40%',
    height: 52,
    borderRadius: 16, // Premium rounded look jaisa aapke tab bar me h
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 8,
  },
  solidButton: {
    backgroundColor: '#2563EB', // Aapka tab bar wala electric blue color
    // Smooth Floating Shadow
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  disabledButton: {
    backgroundColor: '#E2E8F0',
    borderColor: '#E2E8F0',
  },
  baseText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  textWhite: {
    color: '#FFFFFF',
  },
  textBlue: {
    color: '#2563EB',
  },
  disabledText: {
    color: '#94A3B8',
  },
});