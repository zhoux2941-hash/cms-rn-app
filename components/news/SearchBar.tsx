import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

// Two modes from one component so the home header and the search screen share
// the exact same search affordance:
//   - button mode: a tappable pill that navigates to the search screen
//   - input  mode: a live text field with a cancel action (the search screen)

type ButtonProps = {
  mode?: 'button';
  onPress: () => void;
  placeholder?: string;
};

type InputProps = {
  mode: 'input';
  value: string;
  onChangeText: (text: string) => void;
  onCancel: () => void;
  placeholder?: string;
  autoFocus?: boolean;
};

type Props = ButtonProps | InputProps;

const DEFAULT_PLACEHOLDER = '搜索新闻';

export default function SearchBar(props: Props) {
  if (props.mode === 'input') {
    return (
      <View style={styles.row}>
        <View style={[styles.pill, styles.pillFlex]}>
          <FontAwesome name="search" size={15} color="#999" />
          <TextInput
            style={styles.input}
            value={props.value}
            onChangeText={props.onChangeText}
            placeholder={props.placeholder ?? DEFAULT_PLACEHOLDER}
            placeholderTextColor="#999"
            autoFocus={props.autoFocus}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
        <Pressable onPress={props.onCancel} hitSlop={8}>
          <Text style={styles.cancel}>取消</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable style={styles.pill} onPress={props.onPress}>
      <FontAwesome name="search" size={15} color="#999" />
      <Text style={styles.placeholder}>{props.placeholder ?? DEFAULT_PLACEHOLDER}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 18,
    paddingHorizontal: 12,
    height: 36,
    minWidth: 200,
  },
  pillFlex: {
    flex: 1,
  },
  placeholder: {
    marginLeft: 8,
    fontSize: 14,
    color: '#999',
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#222',
    padding: 0,
  },
  cancel: {
    marginLeft: 12,
    fontSize: 15,
    color: '#0066cc',
  },
});
