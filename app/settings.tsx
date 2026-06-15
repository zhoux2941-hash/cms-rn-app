import React from 'react';
import { StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Stack } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useTheme, ThemeMode } from '@/context/ThemeContext';

const themeOptions: { mode: ThemeMode; label: string; icon: React.ComponentProps<typeof FontAwesome>['name']; desc: string }[] = [
  { mode: 'system', label: '跟随系统', icon: 'mobile', desc: '自动跟随设备的深色/浅色模式' },
  { mode: 'light', label: '始终浅色', icon: 'sun-o', desc: '无论系统设置如何，始终使用浅色主题' },
  { mode: 'dark', label: '始终深色', icon: 'moon-o', desc: '无论系统设置如何，始终使用深色主题' },
];

export default function SettingsScreen() {
  const { themeMode, setThemeMode, colors } = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: '系统设置' }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>夜间阅读设置</Text>
          {themeOptions.map((option, index) => {
            const isSelected = themeMode === option.mode;
            return (
              <Pressable
                key={option.mode}
                style={[
                  styles.optionRow,
                  index < themeOptions.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
                onPress={() => setThemeMode(option.mode)}
              >
                <View style={styles.optionLeft}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: isSelected ? colors.tint : colors.inputBg },
                    ]}
                  >
                    <FontAwesome
                      name={option.icon}
                      size={18}
                      color={isSelected ? '#fff' : colors.textMuted}
                    />
                  </View>
                  <View style={styles.optionText}>
                    <Text style={[styles.optionLabel, isSelected && { color: colors.tint }]}>
                      {option.label}
                    </Text>
                    <Text style={[styles.optionDesc, { color: colors.textMutedMore }]}>
                      {option.desc}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.radio,
                    { borderColor: isSelected ? colors.tint : colors.border },
                    isSelected && { borderColor: colors.tint },
                  ]}
                >
                  {isSelected && <View style={[styles.radioInner, { backgroundColor: colors.tint }]} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.footer, { color: colors.textMutedMore }]}>
          主题设置将在所有页面统一生效
        </Text>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginTop: 12,
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
    backgroundColor: 'transparent',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'transparent',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'transparent',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionText: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  optionDesc: {
    fontSize: 12,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 20,
    marginBottom: 30,
  },
});
