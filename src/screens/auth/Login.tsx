import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootStack';

const validationSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const Login = () => {
  const { height } = useWindowDimensions();
  const passwordRef = useRef<TextInput>(null);
  const [loading, setLoading] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleLogin = (values: Object) => {
    setLoading(true);
    console.log(values);

    setTimeout(() => {
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{ name: 'HomeScreen' }],
      });
    }, 5000);
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={[styles.header, { height: height * 0.3 }]}>
          <Text style={styles.headerText1}>
            MARK <Text style={styles.headerText2}> IV</Text>
          </Text>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formHeaderBox}>
            <Text style={styles.formHeader}>Sign in</Text>
            <View style={styles.divider} />
          </View>
          <Formik
            initialValues={{ email: '', password: '' }}
            onSubmit={values => handleLogin(values)}
            validationSchema={validationSchema}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <View>
                <Text style={styles.emailText}>Email</Text>
                <TextInput
                  placeholder="user@email.com"
                  autoCapitalize="none"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  inputMode="email"
                  keyboardType="email-address"
                  style={styles.emailInput}
                  placeholderTextColor={'#736e6e'}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                />
                {errors.email && touched.email && (
                  <Text style={styles.errorText}>{errors.email}</Text>
                )}
                <Text style={[styles.emailText, { marginTop: 24 }]}>
                  Password
                </Text>
                <TextInput
                  ref={passwordRef}
                  placeholder="enter your password"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry={true}
                  style={styles.passwordInput}
                  keyboardType="default"
                  placeholderTextColor={'#736e6e'}
                  returnKeyType="done"
                />
                {errors.password && touched.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
                <TouchableOpacity
                  style={styles.loginButton}
                  onPress={handleSubmit}
                  disabled={loading ? true : false}
                >
                  {loading ? (
                    <ActivityIndicator color="#FAFAFA" size="small" />
                  ) : (
                    <Text style={styles.loginButtonText}>Login</Text>
                  )}
                </TouchableOpacity>
                <View style={styles.bottomText}>
                  <Text>
                    Don't have an account?
                    <Text style={styles.signupText}> Sign Up</Text>
                  </Text>
                </View>
              </View>
            )}
          </Formik>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FF8383',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText1: {
    fontSize: 56,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerText2: {
    color: 'red',
  },
  formContainer: {
    paddingHorizontal: 24,
    marginTop: 16,
  },
  formHeaderBox: {
    marginBottom: 32,
    marginLeft: 12,
  },
  formHeader: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  divider: {
    height: 2,
    width: 80,
    marginTop: 4,
    backgroundColor: '#FF8383',
  },
  emailText: {
    paddingLeft: 16,
    fontSize: 16,
  },
  emailInput: {
    borderBottomWidth: 1,
    borderRadius: 12,
    paddingLeft: 16,
    borderColor: '#FF8383',
  },
  passwordInput: {
    borderBottomWidth: 1,
    borderRadius: 12,
    paddingLeft: 16,
    color: '#000',
    borderColor: '#FF8383',
  },
  errorText: {
    color: 'red',
    paddingLeft: 16,
  },
  loginButton: {
    marginTop: 88,
    borderRadius: 12,
    backgroundColor: '#FF8383',
    padding: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#F8F8FF',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomText: {
    marginTop: 8,
    alignItems: 'center',
  },
  signupText: {
    color: '#FF8383',
  },
});

export default Login;
