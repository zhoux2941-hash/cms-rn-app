import { Pressable, StyleSheet, GestureResponderEvent } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { favoritesStore, useIsFavorite, type FavoriteItem } from '@/src/store/favoritesStore';

// 可复用星标按钮：在组件顶层调用 useIsFavorite（hooks 规则要求），供卡片 / 详情 / 收藏列表共用。
export default function FavoriteButton({
  item,
  size = 22,
  color,
}: {
  item: FavoriteItem;
  size?: number;
  color?: string;
}) {
  const favorited = useIsFavorite(item.id);
  const tint = color ?? (favorited ? '#f5a623' : '#bbb');

  const onPress = (e: GestureResponderEvent) => {
    // 阻止冒泡，避免点星标时触发外层卡片的跳转。
    e.stopPropagation?.();
    favoritesStore.toggle(item);
  };

  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={favorited ? '取消收藏' : '收藏'}
      style={styles.button}
    >
      <FontAwesome name={favorited ? 'star' : 'star-o'} size={size} color={tint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
