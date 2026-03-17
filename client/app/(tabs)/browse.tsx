import React from 'react';
import { ScrollView, TouchableOpacity, Image } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { Search, Radio, Music, Heart, Menu, User, Headphones, Globe, Mic2, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

const CategoryCard = ({ title, icon: IconComponent, color }: any) => (
  <TouchableOpacity className="flex-1 min-w-[45%] h-32 mb-4 rounded-3xl overflow-hidden relative">
    <LinearGradient
      colors={[color, color + '40']}
      className="absolute inset-0"
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    />
    <Box className="p-4 justify-between h-full">
      <Box className="w-10 h-10 rounded-2xl bg-white/20 items-center justify-center">
        <IconComponent size={20} color="white" />
      </Box>
      <Heading className="text-white text-lg font-bold">{title}</Heading>
    </Box>
  </TouchableOpacity>
);

const StationItem = ({ name, frequency, genre, listeners }: any) => (
  <TouchableOpacity className="w-full bg-[#1C1C22] p-4 rounded-2xl border border-[#2D2D35] mb-3">
    <HStack className="justify-between items-center">
      <HStack space="md" className="items-center">
        <Box className="w-12 h-12 bg-[#EF4444]/10 rounded-xl items-center justify-center">
          <Radio size={24} color="#EF4444" />
        </Box>
        <VStack>
          <Text className="text-white font-bold text-base">{name}</Text>
          <Text className="text-typography-500 text-xs">{genre} · {frequency}</Text>
        </VStack>
      </HStack>
      <VStack className="items-end">
        <HStack space="xs" className="items-center">
            <Box className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <Text className="text-red-500 text-[10px] font-bold uppercase">Live</Text>
        </HStack>
        <Text className="text-typography-500 text-[10px]">{listeners} listeners</Text>
      </VStack>
    </HStack>
  </TouchableOpacity>
);

export default function BrowseScreen() {
  const { user } = useAuthStore();
  const { openSidebar } = useUIStore();

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
       {/* Header */}
       <HStack className="px-6 pt-12 pb-4 justify-between items-center">
        <TouchableOpacity onPress={openSidebar} className="w-10 h-10 items-center justify-center">
          <Menu size={24} color="white" />
        </TouchableOpacity>
        <Heading className="text-white text-lg font-bold">Browse</Heading>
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
        <VStack className="px-6 pt-6" space="xl">
          
          {/* Search */}
          <Input className="bg-[#1C1C22] border-[#2D2D35] h-14 rounded-2xl">
            <InputSlot className="pl-4">
              <Search size={20} color="#6B7280" />
            </InputSlot>
            <InputField placeholder="Find stations, genres, podcasts..." className="text-white" />
          </Input>

          {/* Categories */}
          <VStack space="md">
            <Heading className="text-white text-xl font-bold ml-1">Categories</Heading>
            <HStack className="flex-wrap justify-between">
              <CategoryCard title="Global" icon={Globe} color="#3B82F6" />
              <CategoryCard title="Music" icon={Music} color="#EF4444" />
              <CategoryCard title="Podcasts" icon={Mic2} color="#8B5CF6" />
              <CategoryCard title="Top Rated" icon={Star} color="#F59E0B" />
            </HStack>
          </VStack>

          {/* Popular Stations */}
          <VStack space="md">
            <HStack className="justify-between items-center px-1">
              <Heading className="text-white text-xl font-bold">Popular Near You</Heading>
              <TouchableOpacity>
                <Text className="text-red-500 text-sm font-bold">See All</Text>
              </TouchableOpacity>
            </HStack>
            <VStack>
              <StationItem name="Jazz Vibes FM" frequency="88.3 FM" genre="Jazz" listeners="12.4K" />
              <StationItem name="Classic Rock" frequency="102.5 FM" genre="Rock" listeners="8.2K" />
              <StationItem name="Techno Beats" frequency="99.1 FM" genre="EDM" listeners="25.1K" />
              <StationItem name="Morning News" frequency="94.5 FM" genre="Talk" listeners="5.6K" />
            </VStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
