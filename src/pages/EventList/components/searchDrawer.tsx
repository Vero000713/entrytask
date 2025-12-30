// components/SimplePaperDrawer.tsx
import React from 'react';
import { Drawer } from 'react-native-paper';

interface SimplePaperDrawerProps {
  selectedDate?: string;
}   

const SearchDrawer: React.FC<SimplePaperDrawerProps> = ({
  selectedDate = 'TODAY'
}) => {
  return (
    <Drawer.Section title="筛选器">
      <Drawer.Item
        icon="calendar"
        label="DATE"
        active={selectedDate === 'TODAY'}
        onPress={() => {}}
      />
      <Drawer.Item
        icon="tag"
        label="CHANNEL"
        active={true}
        onPress={() => {}}
      />
    </Drawer.Section>
  );
};

export default SearchDrawer;

