import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import { useNavigate } from 'react-router-native';
import { useState } from 'react';
import { Menu, Button, Searchbar } from 'react-native-paper';
import { useDebounce } from 'use-debounce';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const selection = {
  latest: { label: 'Latest repositories', orderBy: 'CREATED_AT', orderDirection: 'DESC'},
  highest: { label: 'Highest rated repositories', orderBy: 'RATING_AVERAGE', orderDirection: 'DESC'},
  lowest: { label: 'Lowest rated repositories', orderBy: 'RATING_AVERAGE', orderDirection: 'ASC'}
}

const RepositoryHeader = ({
  searchKeyword,
  setSearchKeyword,
  visible,
  setVisible,
  selectedOrder,
  onSelectOrder
}) => {
  return (
        <View>
          <Searchbar
            placeholder="Search"
            onChangeText={setSearchKeyword}
            value={searchKeyword}
            />
          <Menu
            visible={visible}
            onDismiss={() => setVisible(false)}
            anchor={
              <Button onPress={() => setVisible(true)}>
                {selection[selectedOrder].label}
              </Button>
            }>
              {Object.entries(selection).map(([key, {label}]) => (
                <Menu.Item
                  key={key}
                  title={label}
                  onPress={() => {
                    onSelectOrder(key);
                    setVisible(false);
                  }}/>
              ))}
          </Menu>
        </View>
  )}    

export const RepositoryListContainer = ({ repositories, selectedOrder, onSelectOrder, searchKeyword, setSearchKeyword }) => {
    const navigate = useNavigate();
    const [visible, setVisible] = useState(false);
    const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <RepositoryHeader
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
          visible={visible}
          setVisible={setVisible}
          selectedOrder={selectedOrder}
          onSelectOrder={onSelectOrder}
          />
      }

      renderItem={({ item }) => ( 
        <Pressable onPress={() => navigate(`/repository/${item.id}`)}>
          <RepositoryItem item={item} />
          </Pressable>
      )}
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const {orderBy, orderDirection} = selection[selectedOrder];
  const [searchKeyword, setSearchKeyword] = useState(''); 
  const [debounceSearchKeyword] = useDebounce(searchKeyword, 500);
  const { repositories } = useRepositories(orderBy, orderDirection, debounceSearchKeyword);


  return <RepositoryListContainer repositories={repositories} selectedOrder={selectedOrder} onSelectOrder={setSelectedOrder} searchKeyword={searchKeyword} setSearchKeyword={setSearchKeyword}/>
};

export default RepositoryList;