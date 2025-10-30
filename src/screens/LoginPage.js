import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
  Alert,
} from 'react-native';
import {auth} from '../firebase/firebaseConfig';
import {signInWithEmailAndPassword} from 'firebase/auth';

const LoginPage = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [messageAnim] = useState(new Animated.Value(0));
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('#000');

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const showMessage = (msg, color) => {
    setMessage(msg);
    setMessageColor(color);

    Animated.timing(messageAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        Animated.timing(messageAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start();
      }, 2000);
    });
  };

  const handleHomeScreen = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showMessage('Login berhasil!', '#45B7AF');
      setTimeout(() => {
        navigation.navigate('HomeScreen');
      }, 2000);
    } catch (error) {
      showMessage('Email atau password salah!', '#FF6B6B');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Animated.View style={[styles.logoContainer, {opacity: fadeAnim}]}>
          <Image source={require('../assets/Logo.png')} style={styles.logo} />
        </Animated.View>

        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>Masuk ke akun Anda</Text>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan email Anda"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholderTextColor="#A0A0A0"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#A0A0A0"
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.forgotPassword}
          onPress={() =>
            Alert.alert('Info', 'Fitur reset password akan segera hadir!')
          }>
          <Text style={styles.forgotPasswordText}>Lupa Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleHomeScreen}>
          <Text style={styles.buttonText}>Masuk</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.navigate('RegisterPage')}>
          <Text style={styles.linkText}>
            Belum punya akun? <Text style={styles.linkTextBold}>Daftar</Text>
          </Text>
        </TouchableOpacity>

        <Animated.View
          style={[
            styles.messageContainer,
            {
              opacity: messageAnim,
              backgroundColor: messageColor,
            },
          ]}>
          <Text style={styles.messageText}>{message}</Text>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    gap: 16,
  },
  inputWrapper: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3436',
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#2D3436',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 12,
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#45B7AF',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#45B7AF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: '#718096',
    fontSize: 14,
  },
  linkTextBold: {
    color: '#45B7AF',
    fontWeight: 'bold',
  },
  messageContainer: {
    position: 'absolute',
    bottom: -60,
    left: 24,
    right: 24,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default LoginPage;
