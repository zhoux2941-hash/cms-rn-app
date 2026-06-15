import { StyleSheet, Pressable } from 'react-native';
import { Stack } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { Text, View } from '@/components/Themed';
import { useThemeColors } from '@/components/Themed';
import { useThemePreference, ThemePreference } from '@/context/ThemeContext';

const options: { label: string; value: ThemePreference; icon: string }[] = [
  { label: '跟随系统', value: 'system', icon: 'mobile' },
  { label: '始终浅色', value: 'light', icon: 'sun-o' },
  { label: '始终深色', value: 'dark', icon: 'moon-o' },
];

export default function SettingsScreen() {
  const { preference, setPreference } = useThemePreference();
  const colors = useThemeColors();

  return (
    <>
      <Stack.Screen options={{ title: '系统设置' }} />
      <View style={[styles.container, { backgroundColor: colors.screenBackground }]}>
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.secondaryText }]}>主题模式</Text>
          {options.map((option, index) => {
            const isSelected = preference === option.value;
            return (
              <Pressable
                key={option.value}
                style={[
                  styles.option,
                  index < options.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
                onPress={() => setPreference(option.value)}
              >
                <View style={styles.optionLeft}>
                  <FontAwesome
                    name={option.icon as any}
                    size={20}
                    color={isSelected ? colors.tint : colors.icon}
                    style={styles.optionIcon}
                  />
                  <Text style={[styles.optionLabel, isSelected && { color: colors.tint }]}>
                    {option.label}
                  </Text>
                </View>
                {isSelected && (
                  <FontAwesome name="check" size={18} color={colors.tint} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 13,
    marginTop: 16,
    marginBottom: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  optionIcon: {
    width: 24,
    textAlign: 'center',
  },
  optionLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
});
