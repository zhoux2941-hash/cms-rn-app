import { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet, Pressable, Keyboard, ActivityIndicator } from 'react-native';
import { Stack, router } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Text } from '@/components/Themed';
import { useSearch } from '@/src/context/SearchContext';
import NewsCard from '@/components/news/NewsCard';

export default function SearchScreen() {
  const { state, search, loadMore, setQueryText, clearSearch } = useSearch();
  const [inputValue, setInputValue] = useState(state.query);

  const handleSearch = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    Keyboard.dismiss();
    setQueryText(trimmed);
    search(trimmed);
  };

  const handleClear = () => {
    setInputValue('');
    clearSearch();
  };

  const handleChangeText = (text: string) => {
    setInputValue(text);
  };

  const renderFooter = () => {
    if (state.isLoading && state.results.length > 0) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color="#0066cc" />
        </View>
      );
    }
    if (state.results.length > 0 && !state.hasMore) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>没有更多了</Text>
        </View>
      );
    }
    return null;
  };

  const renderEmpty = () => {
    if (state.isLoading) return null;

    if (!state.hasSearched) {
      return (
        <View style={styles.emptyContainer}>
          <FontAwesome name="search" size={48} color="#ccc" />
          <Text style={styles.emptyText}>输入关键词搜索新闻</Text>
        </View>
      );
    }

    if (state.results.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <FontAwesome name="frown-o" size={48} color="#ccc" />
          <Text style={styles.emptyText}>
            未找到与 &ldquo;{state.query}&rdquo; 相关的新闻
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <>
      <Stack.Screen options={{ title: '搜索' }} />
      <View style={styles.container}>
        {/* 搜索栏 */}
        <View style={styles.searchBar}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <FontAwesome name="arrow-left" size={18} color="#333" />
          </Pressable>
          <View style={styles.inputWrapper}>
            <FontAwesome name="search" size={14} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder="搜索新闻..."
              placeholderTextColor="#999"
              value={inputValue}
              onChangeText={handleChangeText}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              autoFocus
              clearButtonMode="while-editing"
            />
          </View>
          {inputValue.length > 0 ? (
            <Pressable onPress={handleClear} style={styles.clearButton}>
              <Text style={styles.clearText}>清除</Text>
            </Pressable>
          ) : (
            <Pressable onPress={handleSearch} style={styles.searchButton}>
              <Text style={styles.searchButtonText}>搜索</Text>
            </Pressable>
          )}
        </View>

        {/* 搜索词回显 */}
        {state.hasSearched && state.query && (
          <View style={styles.queryEcho}>
            <Text style={styles.queryEchoText}>
              搜索: &ldquo;{state.query}&rdquo;
            </Text>
            <Text style={styles.resultCount}>
              共 {state.total} 条结果
            </Text>
          </View>
        )}

        {/* 结果列表 */}
        <FlatList
          data={state.results}
          renderItem={({ item }) => <NewsCard item={item} />}
          keyExtractor={(item) => item.id.toString()}
          onEndReached={state.hasMore && !state.isLoading ? loadMore : undefined}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={state.results.length === 0 ? styles.emptyList : undefined}
          style={styles.list}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
    marginRight: 5,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 36,
    fontSize: 15,
    color: '#333',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 5,
  },
  clearText: {
    fontSize: 14,
    color: '#666',
  },
  searchButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 5,
  },
  searchButtonText: {
    fontSize: 14,
    color: '#0066cc',
    fontWeight: '600',
  },
  queryEcho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  queryEchoText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  resultCount: {
    fontSize: 13,
    color: '#999',
  },
  list: {
    flex: 1,
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  emptyText: {
    fontSize: 15,
    color: '#999',
    marginTop: 16,
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
});
