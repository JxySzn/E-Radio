import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { 
  Heart, 
  MoreVertical, 
  Play, 
  Trash2, 
  Plus,
  Radio,
  Music,
  Waves,
  Pause
} from 'lucide-react-native';

const StatCard = ({ label, value, subLabel }: { label: string, value: string, subLabel: string }) => (
  <Box className="flex-1 bg-[#1C1C22] p-4 rounded-3xl border border-[#2D2D35]">
    <VStack space="xs" className="items-center">
      <Text className="text-white text-xl font-bold">{value}</Text>
      <VStack space="0" className="items-center">
        <Text className="text-typography-500 text-[10px] font-bold uppercase tracking-wider">{label}</Text>
        <Text className="text-typography-600 text-[8px] uppercase">{subLabel}</Text>
      </VStack>
    </VStack>
  </Box>
);

const FavoriteStation = ({ name, genre, lastListened, icon: Icon, isActive }: { name: string, genre: string, lastListened: string, icon: any, isActive?: boolean }) => (
  <Box className={`p-5 rounded-3xl border mb-4 ${isActive ? 'bg-[#EF4444]/5 border-[#EF4444]/20' : 'bg-[#1C1C22] border-[#2D2D35]'}`}>
    <HStack space="md" className="items-center">
      <Box className="w-12 h-12 bg-[#0B0B0F] rounded-2xl items-center justify-center border border-[#2D2D35]">
        {isActive ? (
          <VStack space="2xs" className="items-center">
             <HStack space="xs" className="items-center">
                <Box className="w-1 h-3 bg-red-400 rounded-full" />
                <Box className="w-1 h-5 bg-red-500 rounded-full" />
                <Box className="w-1 h-3 bg-red-400 rounded-full" />
             </HStack>
          </VStack>
        ) : (
          <Icon size={20} color={isActive ? '#EF4444' : '#6B7280'} />
        )}
      </Box>
      <VStack className="flex-1" space="xs">
        <Text className="text-white font-bold text-lg">{name}</Text>
        <Text className="text-typography-500 text-xs font-semibold">{genre} • 88.3 FM</Text>
        <Text className="text-typography-600 text-[10px]">Last listened {lastListened}</Text>
      </VStack>
      <HStack space="sm">
         <TouchableOpacity className="w-8 h-8 rounded-full items-center justify-center">
            <Trash2 size={18} color="#4B5563" />
         </TouchableOpacity>
         <TouchableOpacity className="w-10 h-10 bg-white/5 rounded-full items-center justify-center">
            <Play size={18} color={isActive ? '#EF4444' : 'white'} fill={isActive ? '#EF4444' : 'white'} />
         </TouchableOpacity>
      </HStack>
    </HStack>
  </Box>
);

export default function FavoritesScreen() {
  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Header */}
      <HStack className="px-6 pt-12 pb-4 justify-between items-center">
        <Text className="text-typography-400 font-medium">9:41</Text>
        <Heading className="text-white text-lg font-bold">Favorites</Heading>
        <TouchableOpacity>
          <MoreVertical size={24} color="white" />
        </TouchableOpacity>
      </HStack>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 150 }}
      >
        <HStack className="justify-between items-center mb-6">
          <VStack space="xs">
            <Heading className="text-white text-3xl font-bold">My Stations</Heading>
            <Text className="text-typography-400 text-base">Your personal collection</Text>
          </VStack>
          <TouchableOpacity className="w-12 h-12 bg-[#EF4444] rounded-full items-center justify-center shadow-lg shadow-red-500/40">
             <Plus size={24} color="white" strokeWidth={2.5} />
          </TouchableOpacity>
        </HStack>

        {/* Stats Grid */}
        <HStack space="md" className="mb-8">
           <StatCard label="Stations" value="4" subLabel="Saved" />
           <StatCard label="Hours" value="128" subLabel="Listened" />
           <StatCard label="Jazz" value="Jazz" subLabel="Top Genre" />
        </HStack>

        {/* List */}
        <FavoriteStation 
           name="Jazz Vibes FM" 
           genre="Jazz" 
           lastListened="2 hours ago" 
           icon={Music}
           isActive
        />
        <FavoriteStation 
           name="Chill Beats Radio" 
           genre="Lo-Fi" 
           lastListened="Yesterday" 
           icon={Radio}
        />
        <FavoriteStation 
           name="Classic Rock 101" 
           genre="Rock" 
           lastListened="3 days ago" 
           icon={Radio}
        />
        <FavoriteStation 
           name="Blues Alley" 
           genre="Jazz" 
           lastListened="Last week" 
           icon={Music}
        />

        {/* Floating Mini Player indicator (Mockup) */}
        <Box className="mt-4 bg-[#EF4444]/10 border border-[#EF4444]/30 p-5 rounded-3xl">
           <HStack className="justify-between items-center">
              <HStack space="md" className="items-center">
                 <Box className="w-2 h-2 rounded-full bg-red-500" />
                 <Text className="text-typography-400 text-sm">Now playing: <Text className="text-white font-bold">Jazz Vibes FM</Text></Text>
              </HStack>
              <Pause size={18} color="white" fill="white" />
           </HStack>
        </Box>
      </ScrollView>
    </Box>
  );
}
