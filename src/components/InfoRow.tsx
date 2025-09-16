import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface InfoRowProps {
  label: string;
  value: string;
  icon?: string;
  onPress?: () => void;
  isLink?: boolean;
  showNewTag?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  icon,
  onPress,
  isLink = false,
  showNewTag = false,
}) => {
  const RowComponent = onPress ? TouchableOpacity : View;

  return (
    <RowComponent style={styles.container} onPress={onPress}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {showNewTag && (
          <View style={styles.newTag}>
            <Text style={styles.newTagText}>new</Text>
          </View>
        )}
      </View>
      <View style={styles.valueContainer}>
        {icon && (
          <Text style={styles.iconText}>📅</Text>
        )}
        <Text style={[styles.value, isLink && styles.linkValue]}>{value}</Text>
      </View>
    </RowComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    minHeight: 40,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  newTag: {
    backgroundColor: '#10B981',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  newTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
    justifyContent: 'flex-end',
  },
  iconText: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 4,
  },
  value: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
    textAlign: 'right',
  },
  linkValue: {
    color: '#1E3A8A',
  },
});

export default InfoRow;
