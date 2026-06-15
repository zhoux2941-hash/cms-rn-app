import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useFavorites } from '@/src/context/FavoritesContext';

interface FavoriteButtonProps {
  id: number;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export default function FavoriteButton({ id, size = 22, style }: FavoriteButtonProps) {
  const { isFavorited, toggleFavorite } = useFavorites();
  const filled = isFavorited(id);

  return (
    <Pressable
      hitSlop={8}
      onPress={() => toggleFavorite(id)}
      style={[{ padding: 6 }, style]}
    >
      <FontAwesome
        name={filled ? 'star' : 'star-o'}
        size={size}
        color={filled ? '#f5a623' : '#ccc'}
      />
    </Pressable>
  );
}
