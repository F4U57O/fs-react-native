import Text from './Text';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import useSignIn from '../hooks/useSignIn';

const styles = StyleSheet.create({
    container: {
        padding:15,
        backgroundColor: 'white',
        marginVertical: 5,
        marginHorizontal: 10,
        elevation: 3
    },
    label: {
        marginTop: 10,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        padding: 10,
        borderColor: '#24292e',
        borderRadius: 10,
        marginBottom: 10,
    },
    inputError: {
        borderColor: '#d73a4a',
    },
    errorText: {
        color: '#d73a4a',
        marginBottom: 10,
    }
})

const validationSchema = yup.object().shape({
    username: yup
        .string()
        .required('Username is required'),
    password: yup
        .string()
        .required('Password is required'),
});

export const SignInContainer = ({onSubmit }) => {  
  const formik = useFormik({
    initialValues: {
        username: '',
        password: '',
        
    },
    validationSchema,
    onSubmit,
  });
  return (
    <View style={styles.container}>
        <Text fontWeight="bold" style={styles.label}>Username</Text>
        <TextInput
            style={[styles.input, formik.touched.username && formik.errors.username && styles.inputError]}
            placeholder="username"
            onChangeText={formik.handleChange('username')}
            value={formik.values.username}
            onBlur={formik.handleBlur('username')}
        />
        {formik.touched.username && formik.errors.username && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.username}</Text>
        )}
        <Text fontWeight="bold"style={styles.label}>Password</Text>
        <TextInput
            style={[styles.input, formik.touched.password && formik.errors.password && styles.inputError]}
            secureTextEntry
            placeholder="password"
            onChangeText={formik.handleChange('password')}
            value={formik.values.password}
            onBlur={formik.handleBlur('password')}
        />
        {formik.touched.password && formik.errors.password && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.password}</Text>
            )}
        <Button title="Submit" onPress={formik.handleSubmit}/>
    </View>
  )
};
const SignIn = () => {
  const [signIn] = useSignIn();  
  const navigate = useNavigate();
  const onSubmit = async (values) => {
        const { username, password } = values;
        try {
            const {data } = await signIn({ username, password });
            if (data?.authenticate?.accessToken) {
                navigate('/');
            }
            console.log('Access token:', data.authenticate.accessToken);
        } catch (e) {
            console.log('Error: ', e)
        }
        console.log(values);
        
    };
    return <SignInContainer onSubmit={onSubmit} />;
};
export default SignIn;