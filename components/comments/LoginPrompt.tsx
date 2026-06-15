import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useAuth } from '@/src/contexts/AuthContext';
import { mockCurrentUser } from '@/src/data/mockUsers';

export default function LoginPrompt() {
  const { login } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>登录后参与评论</Text>
      <Pressable style={styles.button} onPress={() => login(mockCurrentUser)}>
        <Text style={styles.buttonText}>立即登录</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginHorizontal: 15,
    marginVertical: 10,
  },
  text: {
    fontSize: 14,
    color: '#999',
  },
  button: {
    backgroundColor: '#0066cc',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
