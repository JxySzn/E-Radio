import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Heart, Radio, Menu, User, Play, MoreVertical } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

const FavoriteStation = ({ name, frequency, genre, imageColor }: any) => (
  <TouchableOpacity className="w-full bg-[#1C1C22]/50 p-4 rounded-3xl border border-[#2D2D35] mb-4">
    <HStack className="justify-between items-center">
      <HStack space="md" className="items-center">
        <Box className={`w-14 h-14 rounded-2xl items-center justify-center`} style={{ backgroundColor: imageColor + '20' }}>
          <Radio size={28} color={imageColor} />
        </Box>
        <VStack space="xs">
          <Text className="text-white font-bold text-lg">{name}</Text>
          <Text className="text-typography-500 text-sm">{genre} · {frequency}</Text>
        </VStack>
      </HStack>
      <HStack space="md" className="items-center">
         <TouchableOpacity className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
            <Heart size={20} color="#EF4444" fill="#EF4444" />
         </TouchableOpacity>
         <TouchableOpacity>
            <MoreVertical size={20} color="#6B7280" />
         </TouchableOpacity>
      </HStack>
    </HStack>
  </TouchableOpacity>
);

export default function FavoritesScreen() {
  const { user } = useAuthStore();
  const { openSidebar } = useUIStore();

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
       {/* Background Decoration */}
       <Box className="absolute top-[-100px] right-[-100px] w-64 h-64 bg-red-500/10 rounded-full blur-3xl" />

       {/* Header */}
       <HStack className="px-6 pt-12 pb-4 justify-between items-center">
        <TouchableOpacity onPress={openSidebar} className="w-10 h-10 items-center justify-center">
          <Menu size={24} color="white" />
        </TouchableOpacity>
        <Heading className="text-white text-lg font-bold">Favorites</Heading>
        <TouchableOpacity onPress={openSidebar}>
            <Box className="flex-row items-center bg-[#1C1C22] px-3 py-1.5 rounded-full border border-[#2D2D35]">
            <Text className="text-white font-bold text-sm mr-2">{user?.name ? user.name.split(' ')[0] : 'Guest'}</Text>
            <Box className="w-7 h-7 rounded-full bg-red-500 items-center justify-center">
                <User size={14} color="white" />
            </Box>
            </Box>
        </TouchableOpacity>
      </HStack>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <VStack className="px-6 pt-6" space="2xl">
          
          <VStack className="items-center py-8" space="md">
            <Box className="w-20 h-20 bg-red-500/10 rounded-full items-center justify-center border border-red-500/20">
               <Heart size={40} color="#EF4444" fill="#EF4444" />
            </Box>
            <Heading className="text-white text-2xl font-bold">8 Favorite Stations</Heading>
            <Text className="text-typography-500 text-center px-8">Your carefully curated collection of the best radio waves.</Text>
          </VStack>

          <VStack>
            <FavoriteStation name="Jazz Vibes FM" frequency="88.3 FM" genre="Jazz" imageColor="#EF4444" />
            <FavoriteStation name="K-Pop Hits" frequency="104.2 FM" genre="Pop" imageColor="#3B82F6" />
            <FavoriteStation name="Deep House" frequency="91.5 FM" genre="House" imageColor="#8B5CF6" />
            <FavoriteStation name="Classic FM" frequency="100.1 FM" genre="Classical" imageColor="#F59E0B" />
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
