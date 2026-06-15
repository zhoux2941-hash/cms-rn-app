import { ScrollView, Pressable, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import type { SourceVersion } from '@/src/types/article';

interface SourceSwitcherProps {
  versions: SourceVersion[];
  selectedVersionId: string;
  onSelect: (versionId: string) => void;
}

export default function SourceSwitcher({ versions, selectedVersionId, onSelect }: SourceSwitcherProps) {
  if (versions.length <= 1) return null; // 只有一个来源时不展示切换器

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>来源切换</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {versions.map((sv) => {
          const isActive = sv.versionId === selectedVersionId;
          return (
            <Pressable
              key={sv.versionId}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => onSelect(sv.versionId)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {sv.source.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 13,
    color: '#999',
    marginBottom: 8,
  },
  scrollContent: {
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fafafa',
  },
  chipActive: {
    backgroundColor: '#2f95dc',
    borderColor: '#2f95dc',
  },
  chipText: {
    fontSize: 13,
    color: '#666',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
});
