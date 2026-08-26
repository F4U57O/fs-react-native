import { StyleSheet, View } from 'react-native';
import { Route, Routes } from 'react-router-native'
import RepositoryList from './RepositoryList';
import Repository from './Repository';
import SignIn from './SignIn';
import AppBar from './AppBar';
import theme from '../theme';
import ReviewForm from './ReviewForm';
import SignUp from './SignUp';
import MyReviews from './MyReviews';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.mainBackground,
    flex: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar />
      <Routes>
        <Route path="/" element={<RepositoryList />} /> 
        <Route path="*" element={<SignIn />} />   
        <Route path="/repository/:id" element={<Repository />} />
        <Route path="/review" element={<ReviewForm />} />
        <Route path="/signup" element={<SignUp />}/>
        <Route path="/myreviews" element={<MyReviews />} />
      </Routes>  
    </View>
  );
};

export default Main;