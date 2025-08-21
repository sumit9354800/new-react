import { useContext } from 'react';
import AddList from './Addlist';
import List from './List';
import { CreateContext } from '../store/context-item';

function ContainerList() {

const {currentItems} =  useContext(CreateContext);

  return (
    <>
      <AddList />
      {currentItems.map((data, index) => (
        <List deleteIndex={index}  key={index} items={data.items} date={data.date} />
      ))}
    </>
  );
}

export default ContainerList;
