import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type BackHeaderProps = {
  title?: string;
};

export default function BackHeader({ title }: BackHeaderProps) {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text style={styles.arrow}>‹</Text>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {title ? <Text style={styles.title}>{title}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    marginBottom: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingRight: 16,
  },
  arrow: {
    fontSize: 32,
    color: '#2563EB',
    fontWeight: '600',
    marginRight: 5,
    lineHeight: 34,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2563EB',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#172554',
    marginLeft: 8,
  },
});