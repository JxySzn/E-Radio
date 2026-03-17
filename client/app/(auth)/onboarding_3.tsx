import { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const GenreChip = ({ label, isSelected, onToggle }: { label: string, isSelected: boolean, onToggle: () => void }) => (
  <TouchableOpacity 
    onPress={onToggle}
    className={`px-4 py-2.5 rounded-full border ${isSelected ? 'bg-red-500/10 border-red-500' : 'bg-[#1C1C22] border-[#2D2D35]'}`}
  >
    <HStack space="xs" className="items-center">
      <Text className={`text-sm font-medium ${isSelected ? 'text-red-500' : 'text-typography-400'}`}>{label}</Text>
      {isSelected && <Check size={14} color="#EF4444" />}
    </HStack>
  </TouchableOpacity>
);

const MoodCard = ({ label, icon, isSelected, onSelect }: { label: string, icon: string, isSelected: boolean, onSelect: () => void }) => (
  <TouchableOpacity 
    onPress={onSelect}
    className={`flex-1 aspect-square rounded-3xl border items-center justify-center p-4 ${isSelected ? 'bg-red-500/10 border-red-500' : 'bg-[#1C1C22] border-[#2D2D35]'}`}
  >
    <VStack space="xs" className="items-center">
      <Text className="text-2xl">{icon}</Text>
      <Text className={`text-xs font-semibold ${isSelected ? 'text-red-500' : 'text-typography-400'}`}>{label}</Text>
    </VStack>
  </TouchableOpacity>
);

export default function OnboardingThree() {
  const router = useRouter();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Jazz', 'Lo-Fi']);
  const [selectedMood, setSelectedMood] = useState<string>('Chill');

  const genres = ['Jazz', 'Pop', 'Rock', 'Classical', 'Lo-Fi', 'Hip Hop', 'Electronic', 'R&B', 'Ambient', 'Country', 'Metal', 'Reggae'];
  const moods = [
    { label: 'Energetic', icon: '⚡' },
    { label: 'Chill', icon: '😌' },
    { label: 'Focus', icon: '🎯' },
    { label: 'Party', icon: '🎉' },
    { label: 'Sleep', icon: '😴' },
    { label: 'Workout', icon: '💪' }
  ];

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleFinish = () => {
    router.push('/(auth)/login');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        showsVerticalScrollIndicator={false}
      >
        <VStack className="flex-1 px-8 pt-20 pb-12" space="xl">
          
          <VStack space="xs">
            <Heading className="text-white text-3xl font-bold">Personalize Your Feed</Heading>
            <Text className="text-typography-400 text-base">Pick your favorite genres and mood to get started</Text>
          </VStack>

          {/* Genres Section */}
          <VStack space="md" className="mt-4">
            <Text className="text-typography-300 text-xs font-bold uppercase tracking-widest">Genres ({selectedGenres.length} selected)</Text>
            <HStack className="flex-wrap" space="sm" style={{ gap: 8 }}>
              {genres.map(genre => (
                <GenreChip 
                  key={genre} 
                  label={genre} 
                  isSelected={selectedGenres.includes(genre)} 
                  onToggle={() => toggleGenre(genre)} 
                />
              ))}
            </HStack>
          </VStack>

          {/* Mood Section */}
          <VStack space="md" className="mt-4">
            <Text className="text-typography-300 text-xs font-bold uppercase tracking-widest">Default Mood</Text>
            <VStack space="md">
              <HStack space="md">
                {moods.slice(0, 3).map(mood => (
                  <MoodCard 
                    key={mood.label} 
                    label={mood.label} 
                    icon={mood.icon} 
                    isSelected={selectedMood === mood.label} 
                    onSelect={() => setSelectedMood(mood.label)} 
                  />
                ))}
              </HStack>
              <HStack space="md">
                {moods.slice(3, 6).map(mood => (
                  <MoodCard 
                    key={mood.label} 
                    label={mood.label} 
                    icon={mood.icon} 
                    isSelected={selectedMood === mood.label} 
                    onSelect={() => setSelectedMood(mood.label)} 
                  />
                ))}
              </HStack>
            </VStack>
          </VStack>

          {/* Bottom Area */}
          <VStack className="w-full items-center mt-auto pt-8" space="xl">
            {/* Pagination Dots */}
            <HStack space="xs" className="mb-4">
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
              <Box className="h-2 w-2 bg-[#2D2D35] rounded-full" />
              <Box className="h-2 w-6 bg-red-500 rounded-full" />
            </HStack>

            <HStack space="md" className="w-full items-center">
              <TouchableOpacity 
                className="w-16 h-16 bg-[#1C1C22] border border-[#2D2D35] rounded-2xl items-center justify-center active:bg-gray-800"
                onPress={handleBack}
              >
                <ArrowLeft size={24} color="white" />
              </TouchableOpacity>
              <Button 
                className="flex-1 h-16 bg-[#EF4444] rounded-2xl active:bg-red-600 shadow-xl shadow-red-500/30"
                onPress={handleFinish}
              >
                <HStack space="md" className="items-center justify-center">
                  <ButtonText className="text-white text-lg font-bold">Start Listening</ButtonText>
                  <ArrowRight size={22} color="white" />
                </HStack>
              </Button>
            </HStack>
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
