import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Link } from 'react-router-native';
import Constants from 'expo-constants';
import Text from './Text';
import theme from '../theme';
import { useQuery, useApolloClient } from '@apollo/client/react';
import { GET_ME } from '../graphql/queries';
import useAuthStorage from '../hooks/useAuthStorage';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.barBackground,
    flexDirection: 'row',
  },
  bar: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  barText: {
    color: 'white',
  },
  scroll: {
    flexDirection: 'row'
  }
});

const AppBarTab = ({ children, to, onPress }) => {
    const tabContent = (
      <Text fontWeight="bold" style={styles.barText}>
        {children}
      </Text>
    );
    if (onPress) {
      return (
        <Pressable onPress={onPress} style={styles.bar}>
          {tabContent}
        </Pressable>
      )
    }
    return (
        <Link to={to} style={styles.bar}>
            <Text fontWeight="bold" style={styles.barText}>
                {children}
            </Text>
        </Link>
    )
}

const AppBar = () => {
  const { data, loading } = useQuery(GET_ME);
  const apolloClient = useApolloClient();
  const authStorage = useAuthStorage();
  const authorizedUser = !loading && data?.me ? data.me : null;
  const signOut = async () => {
    await authStorage.removeAccessToken();
    await apolloClient.resetStore();
  };
  return ( 
  <View style={styles.container}>
    <ScrollView horizontal contentContainerStyle={styles.scroll}>
      {authorizedUser ? (
        <AppBarTab onPress={signOut}>Sign Out</AppBarTab>
      ) : (
      <AppBarTab to="/signin">Sign In</AppBarTab>
      )}
      <AppBarTab to="/">Repositories</AppBarTab>
      {authorizedUser? (
        <AppBarTab to="/review">Create a review</AppBarTab>
      ) : ('')}
      {!authorizedUser && <AppBarTab to="/signup">Sign Up</AppBarTab>}
      {authorizedUser? (
      <AppBarTab to="/myreviews">My reviews</AppBarTab>
      ) : ('')}
    </ScrollView> 
  </View>
  );
};

export default AppBar;