import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';

const PLACEHOLDERS = [
  'Show applications awaiting response…',
  'Which companies have interviews this week?',
  'Summarize my job search progress',
  'What\'s my interview conversion rate?',
  'Show my most recent rejections',
  'List companies that haven\'t responded',
];

interface AIPromptBarProps {
  onSubmit?: (text: string) => void;
}

const AIPromptBar: React.FC<AIPromptBarProps> = ({ onSubmit }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [inputText, setInputText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Rotate through placeholder suggestions
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isFocused) {
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();

        setTimeout(() => {
          setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
        }, 300);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isFocused, fadeAnim]);

  // Focus glow animation
  useEffect(() => {
    Animated.timing(glowAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();

    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.01 : 1,
      useNativeDriver: true,
      friction: 8,
    }).start();
  }, [isFocused]);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border, Colors.accent],
  });

  const handleSubmit = () => {
    if (inputText.trim() && onSubmit) {
      onSubmit(inputText.trim());
      setInputText('');
    }
  };

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Animated.View style={[styles.container, { borderColor }]}>
        {/* AI Spark icon */}
        <View style={styles.sparkContainer}>
          <Ionicons name="sparkles" size={16} color={Colors.accent} />
        </View>

        {/* Input */}
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSubmit}
          returnKeyType="send"
          placeholderTextColor="transparent"
          selectionColor={Colors.accent}
          multiline={false}
        />

        {/* Animated placeholder */}
        {!inputText && (
          <Animated.Text
            style={[styles.placeholder, { opacity: fadeAnim }]}
            numberOfLines={1}
          >
            {PLACEHOLDERS[placeholderIndex]}
          </Animated.Text>
        )}

        {/* Send / Mic button */}
        <TouchableOpacity
          style={[
            styles.actionButton,
            inputText.length > 0 && styles.actionButtonActive,
          ]}
          onPress={handleSubmit}
          activeOpacity={0.75}
        >
          <Ionicons
            name={inputText.length > 0 ? 'arrow-up' : 'mic-outline'}
            size={16}
            color={inputText.length > 0 ? Colors.textOnAccent : Colors.textSecondary}
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Hint text */}
      {!isFocused && (
        <Text style={styles.hint}>Ask AI anything about your job search</Text>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1.5,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === 'ios' ? Spacing.md : Spacing.sm,
    ...Shadows.md,
  },
  sparkContainer: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    flexShrink: 0,
  },
  input: {
    flex: 1,
    fontSize: Typography.size.md,
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    padding: 0,
    margin: 0,
  },
  placeholder: {
    position: 'absolute',
    left: Spacing.md + 28 + Spacing.md,
    right: 44,
    fontSize: Typography.size.md,
    color: Colors.textTertiary,
    pointerEvents: 'none',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.sm,
    flexShrink: 0,
  },
  actionButtonActive: {
    backgroundColor: Colors.accent,
  },
  hint: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});

export default AIPromptBar;
