import React from 'react';
import { ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonIcon } from '@/components/ui/button';
import { 
  Search, 
  MoreVertical, 
  Play, 
  Radio as RadioIcon,
  Mic,
  Music,
  Waves
} from 'lucide-react-native';

const CategoryChip = ({ label, icon: Icon, isSelected }: { label: string, icon: any, isSelected?: boolean }) => (
  <TouchableOpacity 
    className={`px-6 py-2.5 rounded-full border flex-row items-center ${isSelected ? 'bg-[#EF4444] border-[#EF4444]' : 'bg-[#1C1C22] border-[#2D2D35]'}`}
  >
    <Icon size={16} color={isSelected ? 'white' : '#6B7280'} />
    <Text className={`ml-2 font-bold ${isSelected ? 'text-white' : 'text-typography-400'}`}>{label}</Text>
  </TouchableOpacity>
);

const StationCard = ({ name, desc, genre, listeners, icon: Icon, isLive }: { name: string, desc: string, genre: string, listeners: string, icon: any, isLive?: boolean }) => (
  <Box className="bg-[#1C1C22] p-5 rounded-3xl border border-[#2D2D35] mb-4">
    <HStack space="md" className="items-center">
      <Box className="w-14 h-14 bg-[#0B0B0F] rounded-2xl items-center justify-center border border-[#2D2D35]">
        <Icon size={24} color="#EF4444" />
      </Box>
      <VStack className="flex-1" space="xs">
        <HStack space="xs" className="items-center">
          <Text className="text-white font-bold text-lg">{name}</Text>
          {isLive && (
            <Box className="bg-[#EF4444] px-1.5 py-0.5 rounded-md">
              <Text className="text-white text-[8px] font-bold uppercase">Live</Text>
            </Box>
          )}
        </HStack>
        <Text className="text-typography-500 text-sm leading-4">{desc}</Text>
        <HStack space="xs" className="items-center mt-1">
           <Box className="bg-[#10B981]/10 px-2 py-0.5 rounded-md">
             <Text className="text-[#10B981] text-[10px] font-bold uppercase">{genre}</Text>
           </Box>
           <Text className="text-typography-500 text-[10px] font-medium tracking-wider">{listeners} • 94.7 FM</Text>
        </HStack>
      </VStack>
      <TouchableOpacity className="w-10 h-10 bg-white/5 rounded-full items-center justify-center">
         <Play size={18} color="white" fill="white" />
      </TouchableOpacity>
    </HStack>
  </Box>
);

export default function BrowseScreen() {
  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Header */}
      <HStack className="px-6 pt-12 pb-4 justify-between items-center">
        <Text className="text-typography-400 font-medium">9:41</Text>
        <Heading className="text-white text-lg font-bold">Browse Stations</Heading>
        <TouchableOpacity>
          <MoreVertical size={24} color="white" />
        </TouchableOpacity>
      </HStack>

      {/* Search Bar */}
      <Box className="px-6 py-4">
        <Box className="bg-[#1C1C22] h-14 rounded-2xl border border-[#2D2D35] flex-row items-center px-4">
          <Search size={20} color="#6B7280" />
          <TextInput 
            placeholder="Search stations..." 
            placeholderTextColor="#6B7280"
            className="flex-1 ml-3 text-white font-medium"
          />
        </Box>
      </Box>

      {/* Categories Scroll */}
      <Box className="py-2">
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}
        >
          <CategoryChip label="All" icon={Waves} isSelected />
          <CategoryChip label="Jazz" icon={Music} />
          <CategoryChip label="Pop" icon={RadioIcon} />
          <CategoryChip label="Lo-Fi" icon={Mic} />
          <CategoryChip label="Ambient" icon={Waves} />
        </ScrollView>
      </Box>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 100 }}
      >
        <StationCard 
          name="Jazz Vibes FM" 
          desc="Smooth jazz from NYC studios"
          genre="Jazz"
          listeners="12.4K"
          icon={Music}
          isLive
        />
        <StationCard 
          name="Chill Beats Radio" 
          desc="Study & focus beats 24/7"
          genre="Lo-Fi"
          listeners="8.1K"
          icon={Mic}
          isLive
        />
        <StationCard 
          name="Classic Rock 101" 
          desc="Legendary rock anthems"
          genre="Rock"
          listeners="21.3K"
          icon={RadioIcon}
          isLive
        />
        <StationCard 
          name="Midnight Ambient" 
          desc="Atmospheric soundscapes"
          genre="Ambient"
          listeners="4.2K"
          icon={Waves}
          isLive
        />
        <StationCard 
          name="Global Pop Hits" 
          desc="Today's biggest pop bangers"
          genre="Pop"
          listeners="34.7K"
          icon={RadioIcon}
          isLive
        />
        <StationCard 
          name="Deep Space FM" 
          desc="Cosmic electronic sounds"
          genre="Ambient"
          listeners="2.9K"
          icon={Waves}
          isLive
        />
      </ScrollView>
    </Box>
  );
}
