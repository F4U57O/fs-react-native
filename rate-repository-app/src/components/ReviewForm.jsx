import Text from './Text';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import useReview from '../hooks/useReview';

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
    ownerName: yup
        .string()
        .required('Repository owner name is required'),
    repoName: yup
        .string()
        .required('Repository name is required'),
    rating: yup
        .number()
        .min(0)
        .max(100)
        .required('Rating is required'),
    review: yup
        .string()
});

export const ReviewContainer = ({onSubmit }) => {  
  const formik = useFormik({
    initialValues: {
        ownerName: '',
        repoName: '',
        rating: '',
        review: '',
        
    },
    validationSchema,
    onSubmit,
  });
  return (
    <View style={styles.container}>
        <TextInput
            style={[styles.input, formik.touched.ownerName && formik.errors.ownerName && styles.inputError]}
            placeholder="Repository owner name"
            onChangeText={formik.handleChange('ownerName')}
            value={formik.values.ownerName}
            onBlur={formik.handleBlur('ownerName')}
        />
        {formik.touched.ownerName && formik.errors.ownerName && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.ownerName}</Text>
        )}
        <Text></Text>
        <TextInput
            style={[styles.input, formik.touched.repoName && formik.errors.repoName && styles.inputError]}
            placeholder="Repository name"
            onChangeText={formik.handleChange('repoName')}
            value={formik.values.repoName}
            onBlur={formik.handleBlur('repoName')}
        />
        {formik.touched.repoName && formik.errors.repoName && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.repoName}</Text>
            )}
        <Text></Text>    
        <TextInput
            style={[styles.input, formik.touched.rating && formik.errors.rating && styles.inputError]}
            placeholder="Rating between 0 and 100"
            onChangeText={formik.handleChange('rating')}
            value={formik.values.rating}
            onBlur={formik.handleBlur('rating')}
        />
        {formik.touched.rating && formik.errors.rating && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.rating}</Text>
            )}
        <Text></Text>
        <TextInput
            style={[styles.input, formik.touched.review && formik.errors.review && styles.inputError]}
            placeholder="Review"
            onChangeText={formik.handleChange('review')}
            value={formik.values.review}
            onBlur={formik.handleBlur('review')}
        />
        {formik.touched.review && formik.errors.review && (
            <Text style={{ color: '#d73a4a'}}>{formik.errors.review}</Text>
            )}
        <Button title="Create a review" onPress={formik.handleSubmit}/>
    </View>
  )
};
const ReviewForm = () => {
  const [reviewForm] = useReview();  
  const navigate = useNavigate();
  const onSubmit = async (values) => {
        const { ownerName, repoName, rating, review } = values;
        try {
            const data = await reviewForm({     
                ownerName, repoName, rating, review});
                
            if (data?.createReview?.repositoryId) {
                navigate(`/repository/${data.createReview.repositoryId}`);
            }
        } catch (e) {
            console.log('Error: ', e)
        }
        console.log(values);
        
    };
    return <ReviewContainer onSubmit={onSubmit} />;
};
export default ReviewForm;