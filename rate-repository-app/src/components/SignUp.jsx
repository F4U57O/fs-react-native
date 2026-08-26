import Text from './Text';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import useSignUp from '../hooks/useSignUp';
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
        .min(5)
        .max(30)
        .required('Username is required'),
    password: yup
        .string()
        .min(5)
        .max(50)
        .required('Password is required'),
    confirmation: yup
        .string()
        .oneOf([yup.ref('password'), null])
        .required("Password confirmation is required"),
});

export const SignUpContainer = ({onSubmit }) => {  
  const formik = useFormik({
    initialValues: {
        username: '',
        password: '',
        confirmation: '',
        
    },
    validationSchema,
    onSubmit,
  });
  return (
    <View style={styles.container}>
        
        <TextInput
            style={[styles.input, formik.touched.username && formik.errors.username && styles.inputError]}
            placeholder="Username"
            onChangeText={formik.handleChange('username')}
            value={formik.values.username}
            onBlur={formik.handleBlur('username')}
        />
        {formik.touched.username && formik.errors.username && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.username}</Text>
        )}
        
        <TextInput
            style={[styles.input, formik.touched.password && formik.errors.password && styles.inputError]}
            secureTextEntry
            placeholder="Password"
            onChangeText={formik.handleChange('password')}
            value={formik.values.password}
            onBlur={formik.handleBlur('password')}
        />
        {formik.touched.password && formik.errors.password && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.password}</Text>
            )}
        
        <TextInput
            style={[styles.input, formik.touched.confirmation && formik.errors.confirmation && styles.inputError]}
            secureTextEntry
            placeholder="Password confirmation"
            onChangeText={formik.handleChange('confirmation')}
            value={formik.values.confirmation}
            onBlur={formik.handleBlur('confirmation')}
        />
        {formik.touched.confirmation && formik.errors.confirmation && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.confirmation}</Text>
            )}
        <Button title="Sign up" onPress={formik.handleSubmit}/>
    </View>
  )
};
const SignUp = () => {
  const [signUp] = useSignUp();  
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const onSubmit = async (values) => {
        const { username, password } = values;
        try {
            const creds = await signUp({ username, password });
            if (creds?.data?.createUser) {
                await signIn({ username, password });
                navigate('/');
            }
        } catch (e) {
            console.log('Error: ', e)
        }
        console.log(values);
        
    };
    return <SignUpContainer onSubmit={onSubmit} />;
};
export default SignUp;