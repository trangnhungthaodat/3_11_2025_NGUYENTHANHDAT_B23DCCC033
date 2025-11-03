import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Xin chào React Native!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.listContainer}>
        <Link href="/Bai3" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 3</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai4" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 4</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai5" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 5</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai6" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 6</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai7" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 7</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai8" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 8</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai9" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 9</ThemedText>
          </Link.Trigger>
        </Link>

        <Link href="/Bai10" style={styles.link}>
          <Link.Trigger>
            <ThemedText type="subtitle">Bài 10</ThemedText>
          </Link.Trigger>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listContainer: {
    marginTop: 12,
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  link: {
    paddingVertical: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
