import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import NewsList from '@/components/news/NewsList';
import { useTheme } from '@/context/ThemeContext';

export default function CategoryScreen() {
  const { id, name } = useLocalSearchParams();
  const { colors } = useTheme();

  return (
    <>
      <Stack.Screen
        options={{
          title: name as string,
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <NewsList categoryId={Number(id)} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});