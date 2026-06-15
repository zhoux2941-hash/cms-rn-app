import { useState, useCallback, useRef } from 'react';
import { StyleSheet, ScrollView, Pressable, View as RNView, LayoutChangeEvent, GestureResponderEvent } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Stack } from 'expo-router';
import { useTypography } from '@/contexts/TypographyContext';
import { TYPOGRAPHY_RANGES } from '@/constants/Typography';

// ---------------------------------------------------------------------------
// Custom slider (no extra dependency needed)
// ---------------------------------------------------------------------------

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function Slider({ value, min, max, step, onChange }: SliderProps) {
  const trackRef = useRef<RNView>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  }, []);

  const ratio = (value - min) / (max - min);

  const clampAndStep = useCallback(
    (raw: number) => {
      const clamped = Math.max(min, Math.min(max, raw));
      const stepped = Math.round(clamped / step) * step;
      const decimals = (step.toString().split('.')[1] || '').length;
      return parseFloat(stepped.toFixed(decimals));
    },
    [min, max, step],
  );

  const handleTouch = useCallback(
    (evt: GestureResponderEvent) => {
      if (trackWidth <= 0) return;
      const x = evt.nativeEvent.locationX;
      const raw = min + (x / trackWidth) * (max - min);
      onChange(clampAndStep(raw));
    },
    [trackWidth, min, max, clampAndStep, onChange],
  );

  return (
    <RNView
      ref={trackRef}
      style={sliderStyles.trackContainer}
      onLayout={onLayout}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleTouch}
      onResponderMove={handleTouch}
    >
      <RNView style={sliderStyles.track}>
        <RNView style={[sliderStyles.fill, { width: `${ratio * 100}%` }]} />
        <RNView style={[sliderStyles.thumb, { left: `${ratio * 100}%` }]} />
      </RNView>
    </RNView>
  );
}

const sliderStyles = StyleSheet.create({
  trackContainer: {
    height: 40,
    justifyContent: 'center',
    paddingVertical: 10,
  },
  track: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    position: 'relative',
  },
  fill: {
    height: 4,
    backgroundColor: '#0066cc',
    borderRadius: 2,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0066cc',
    position: 'absolute',
    top: -10,
    marginLeft: -12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
});

// ---------------------------------------------------------------------------
// Settings row
// ---------------------------------------------------------------------------

interface SettingRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  formatValue?: (v: number) => string;
  onChange: (v: number) => void;
}

function SettingRow({ label, value, min, max, step, formatValue, onChange }: SettingRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.rowHeader}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{formatValue ? formatValue(value) : value}</Text>
      </View>
      <Slider value={value} min={min} max={max} step={step} onChange={onChange} />
      <View style={styles.rangeLabels}>
        <Text style={styles.rangeLabel}>{formatValue ? formatValue(min) : min}</Text>
        <Text style={styles.rangeLabel}>{formatValue ? formatValue(max) : max}</Text>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Settings page
// ---------------------------------------------------------------------------

export default function SettingsScreen() {
  const { settings, styles: typo, updateSettings, resetSettings } = useTypography();

  return (
    <>
      <Stack.Screen options={{ title: '字号与排版' }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>字号设置</Text>

          <SettingRow
            label="标题字号"
            value={settings.titleSize}
            {...TYPOGRAPHY_RANGES.titleSize}
            onChange={(v) => updateSettings({ titleSize: v })}
          />

          <SettingRow
            label="正文字号"
            value={settings.bodySize}
            {...TYPOGRAPHY_RANGES.bodySize}
            onChange={(v) => updateSettings({ bodySize: v })}
          />

          <SettingRow
            label="行高"
            value={settings.lineHeight}
            {...TYPOGRAPHY_RANGES.lineHeight}
            formatValue={(v) => v.toFixed(1)}
            onChange={(v) => updateSettings({ lineHeight: v })}
          />
        </View>

        {/* Live preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>预览效果</Text>
          <View style={styles.preview}>
            <Text style={[typo.articleTitle, styles.previewTitle]}>
              人工智能技术正在深刻改变着我们的生活方式
            </Text>
            <Text style={[typo.meta, styles.previewMeta]}>
              科技日报 · 张记者 · 2024-03-10 14:30
            </Text>
            <Text style={[typo.body, styles.previewBody]}>
              最新研究显示，AI在医疗诊断领域取得重大突破，准确率已达到95%以上。专家表示，这项技术将为偏远地区的医疗资源不足问题提供新的解决方案。
            </Text>
            <Text style={[typo.summary, styles.previewSummary]}>
              通过AI辅助诊断系统，基层医院也能提供高质量的初步诊断服务……
            </Text>
          </View>
        </View>

        {/* Reset button */}
        <Pressable style={styles.resetButton} onPress={resetSettings}>
          <Text style={styles.resetText}>恢复默认设置</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

// ---------------------------------------------------------------------------
// Page styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 40,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
  },
  row: {
    marginBottom: 16,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: 15,
    color: '#333',
  },
  value: {
    fontSize: 15,
    color: '#0066cc',
    fontWeight: '600',
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  rangeLabel: {
    fontSize: 12,
    color: '#999',
  },
  preview: {
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  previewTitle: {
    marginBottom: 8,
    color: '#111',
  },
  previewMeta: {
    marginBottom: 12,
    color: '#999',
  },
  previewBody: {
    marginBottom: 8,
    color: '#333',
  },
  previewSummary: {
    color: '#666',
  },
  resetButton: {
    marginTop: 24,
    marginHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  resetText: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: '500',
  },
});
