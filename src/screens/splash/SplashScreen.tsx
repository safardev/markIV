import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import React, { useEffect } from 'react';
import { useTheme } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootStack';

const { scale } = Dimensions.get('window');

const SplashScreen = () => {
  const theme = useTheme();
  const height = useWindowDimensions().height;
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'LoginScreen' }],
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.dark ? '#0b0b0b' : '#0b0b0b' },
      ]}
    >
      <Text style={[styles.heading, { marginTop: height * 0.3 }]}>MARK IV</Text>
      <Text style={styles.heading}>
        with <Text style={[styles.subt]}>FCM</Text>
      </Text>
      <Text style={styles.copyright}>
        © 2026 @safardev. All rights reserved
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  heading: {
    fontSize: scale * 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subt: {
    fontSize: scale * 28,
    color: 'red',
  },
  copyright: {
    color: '#fafafa',
    fontSize: scale * 5,
  },
});

export default SplashScreen;
