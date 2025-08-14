import React from 'react';
import { Image, View, Text } from 'react-native';

export default function PlayerAvatar({ uri, size=48, name }: { uri?: string; size?: number; name?: string; }) {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size/2 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size/2, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' }}>
      <Text>{name?.[0]?.toUpperCase() || '?'}</Text>
    </View>
  );
}
