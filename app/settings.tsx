import { StyleSheet, ScrollView, Pressable } from 'react-native';
import Slider from '@react-native-community/slider';
import { Text, View } from '@/components/Themed';
import { Stack } from 'expo-router';
import { useTypographySettings } from '@/contexts/TypographyContext';
import { READING_RANGES } from '@/constants/Typography';

export default function SettingsScreen() {
  const {
    settings,
    tokens,
    setTitleFontSize,
    setBodyFontSize,
    setLineHeightMultiplier,
    resetDefaults,
  } = useTypographySettings();

  return (
    <>
      <Stack.Screen options={{ title: '阅读设置' }} />
      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>字体大小</Text>

          <View style={styles.row}>
            <Text style={styles.label}>标题字号</Text>
            <Text style={styles.value}>{settings.titleFontSize}</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={READING_RANGES.titleFontSize.min}
            maximumValue={READING_RANGES.titleFontSize.max}
            step={READING_RANGES.titleFontSize.step}
            value={settings.titleFontSize}
            onValueChange={setTitleFontSize}
            minimumTrackTintColor="#2f95dc"
            maximumTrackTintColor="#ddd"
          />

          <View style={styles.row}>
            <Text style={styles.label}>正文字号</Text>
            <Text style={styles.value}>{settings.bodyFontSize}</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={READING_RANGES.bodyFontSize.min}
            maximumValue={READING_RANGES.bodyFontSize.max}
            step={READING_RANGES.bodyFontSize.step}
            value={settings.bodyFontSize}
            onValueChange={setBodyFontSize}
            minimumTrackTintColor="#2f95dc"
            maximumTrackTintColor="#ddd"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>行间距</Text>
          <View style={styles.row}>
            <Text style={styles.label}>行高倍数</Text>
            <Text style={styles.value}>{settings.lineHeightMultiplier.toFixed(1)}×</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={READING_RANGES.lineHeightMultiplier.min}
            maximumValue={READING_RANGES.lineHeightMultiplier.max}
            step={READING_RANGES.lineHeightMultiplier.step}
            value={settings.lineHeightMultiplier}
            onValueChange={setLineHeightMultiplier}
            minimumTrackTintColor="#2f95dc"
            maximumTrackTintColor="#ddd"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>预览</Text>
          <View style={styles.preview}>
            <Text
              style={[
                styles.previewTitle,
                { fontSize: tokens.titleSize, lineHeight: tokens.titleLineHeight },
              ]}
            >
              这是标题预览文字
            </Text>
            <Text
              style={[
                styles.previewBody,
                { fontSize: tokens.bodySize, lineHeight: tokens.bodyLineHeight },
              ]}
            >
              这是正文预览文字，展示当前的字号和行距效果。人工智能技术正在深刻改变着我们的生活方式，最新研究显示准确率已达到95%以上。
            </Text>
          </View>
        </View>

        <Pressable style={styles.resetButton} onPress={resetDefaults}>
          <Text style={styles.resetText}>恢复默认</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: 15,
    color: '#333',
  },
  value: {
    fontSize: 15,
    color: '#2f95dc',
    fontWeight: '500',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 10,
  },
  preview: {
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  previewTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  previewBody: {
    color: '#333',
  },
  resetButton: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  resetText: {
    fontSize: 16,
    color: '#999',
  },
});
